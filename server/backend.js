import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import path from 'node:path';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import session from 'express-session';
import multer from 'multer';
import helmet from 'helmet';
import sharp from 'sharp';
import { rateLimit } from 'express-rate-limit';
import { updateApprovedPhotos } from './photo-update.mjs';
import photoCompletion from './photo-completion.json' with { type: 'json' };

export function backend(app, express) {
 const dir = path.resolve(process.env.DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || 'data');
 if(process.env.RAILWAY_ENVIRONMENT_ID && !process.env.RAILWAY_VOLUME_MOUNT_PATH)throw Error('Attach a persistent Railway volume before starting this backend');
 mkdirSync(dir, {recursive:true}); mkdirSync(path.join(dir,'uploads'),{recursive:true});
 const db = new DatabaseSync(path.join(dir,'shop.sqlite'));
 db.exec('PRAGMA journal_mode=WAL; CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS sessions (sid TEXT PRIMARY KEY, value TEXT NOT NULL, expires INTEGER NOT NULL)');
 db.prepare('DELETE FROM sessions WHERE expires < ?').run(Date.now());
 const get = key => { const row=db.prepare('SELECT value FROM settings WHERE key=?').get(key); return row ? JSON.parse(row.value) : null; };
 const put = (key,value) => db.prepare('INSERT OR REPLACE INTO settings VALUES (?,?)').run(key,JSON.stringify(value));
 const hash = password => {const salt=randomBytes(16).toString('hex'); return salt+':'+scryptSync(password,salt,64).toString('hex');};
 const verify = (password,stored) => {const [salt,hex]=stored.split(':'); return timingSafeEqual(scryptSync(password,salt,64),Buffer.from(hex,'hex'));};
 const defaults=JSON.parse(readFileSync(new URL('./seed.json',import.meta.url),'utf8'));
 if(!get('content')) put('content',defaults);
 else {const c=get('content');c.brand={...defaults.brand,...c.brand};for(const lang of Object.keys(defaults.translations))c.translations[lang]={...defaults.translations[lang],...c.translations[lang]};put('content',c);}
 for(const [migration,updates] of [['approved-photos-v2',undefined],['three-photos-v3',photoCompletion]]) {
 if(!get('migration:'+migration)) {
  const current=get('content');
  const updated=updateApprovedPhotos(current,updates);
  db.exec('BEGIN IMMEDIATE');
  try {
   put('backup:before-'+migration,current);
   put('content',updated);
   put('migration:'+migration,true);
   db.exec('COMMIT');
  } catch(error) {db.exec('ROLLBACK');throw error;}
 }
 }
 if(!get('account')) {
  const login=process.env.ADMIN_LOGIN;
  const passwordHash=process.env.ADMIN_PASSWORD_HASH;
  const password=process.env.ADMIN_PASSWORD;
  if(!login || !/^[\x21-\x7e]{3,64}$/.test(login) || login.toLowerCase()==='admin') throw Error('Set a valid ADMIN_LOGIN before initial startup');
  if(passwordHash && !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(passwordHash)) throw Error('Invalid ADMIN_PASSWORD_HASH');
  if(!passwordHash && (!password || password.length<12 || password.length>256 || password==='ChangeMe2026!')) throw Error('Set a unique ADMIN_PASSWORD (12-256 characters) or ADMIN_PASSWORD_HASH');
  put('account',{login,password:passwordHash||hash(password),mustChange:true,version:1});
 }
 if(!get('secret')) put('secret',randomBytes(48).toString('hex'));
 class Store extends session.Store {
  get(sid,cb){try {const r=db.prepare('SELECT value FROM sessions WHERE sid=? AND expires>?').get(sid,Date.now());cb(null,r?JSON.parse(r.value):null);}catch(e){cb(e);}}
  set(sid,value,cb){try{db.prepare('INSERT OR REPLACE INTO sessions VALUES (?,?,?)').run(sid,JSON.stringify(value),Date.now()+28800000);cb?.();}catch(e){cb?.(e);}}
  destroy(sid,cb){try{db.prepare('DELETE FROM sessions WHERE sid=?').run(sid);cb?.();}catch(e){cb?.(e);}}
 }
 app.set('trust proxy',process.env.NODE_ENV==='production'?1:false);
 app.use(helmet({contentSecurityPolicy:{directives:{defaultSrc:["'self'"],scriptSrc:["'self'"],styleSrc:["'self'","'unsafe-inline'",'https://fonts.googleapis.com'],fontSrc:["'self'",'https://fonts.gstatic.com'],imgSrc:["'self'",'https:','data:','blob:'],mediaSrc:["'self'",'https:'],connectSrc:["'self'"],objectSrc:["'none'"],frameAncestors:["'none'"],baseUri:["'self'"],formAction:["'self'"],upgradeInsecureRequests:process.env.NODE_ENV==='production'?[]:null}},strictTransportSecurity:process.env.NODE_ENV==='production'?undefined:false}));
 app.use(express.json({limit:'2mb'}));
 app.use('/api',(_req,res,next)=>{res.set('Cache-Control','no-store');next();});
 app.use('/api',session({name:'shop.sid',secret:get('secret'),store:new Store(),resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production',maxAge:28800000}}));
 app.use('/api',(req,res,next)=>{
  if(!['GET','HEAD','OPTIONS'].includes(req.method)) {
   const origin=req.get('origin');
   if(origin && origin!==`${req.protocol}://${req.get('host')}`) return res.status(403).json({error:'Запит з іншого сайту заборонений'});
   if(!origin || req.get('sec-fetch-site')==='cross-site') return res.status(403).json({error:'Потрібен запит із цього сайту'});
  } next();
 });
 const auth=(req,res,next)=>{const a=get('account');if(!req.session.admin||req.session.version!==a.version)return res.status(401).json({error:'Увійдіть в адмінку'});next();};
 const changed=(req,res,next)=>get('account').mustChange?res.status(403).json({error:'Спочатку змініть початковий пароль'}):next();
 app.get('/api/content',(_req,res)=>{const c=get('content');res.json({...c,bags:c.bags.filter(b=>b.visible!==false)});});
 app.post('/api/login',rateLimit({windowMs:900000,limit:15,standardHeaders:true,legacyHeaders:false,message:{error:'Забагато спроб. Спробуйте пізніше.'}}), (req,res)=>{
  const a=get('account'); const {login,password}=req.body;
  const validInput=typeof login==='string' && login.length<=64 && typeof password==='string' && password.length<=256;
  const validPassword=validInput ? verify(password,a.password) : false;
  if(!validInput||login!==a.login||!validPassword)return res.status(401).json({error:'Неправильний логін або пароль'});
  req.session.regenerate(err=>{if(err)return res.status(500).json({error:'Помилка входу'});req.session.admin=true;req.session.version=a.version;res.json({login:a.login,mustChange:a.mustChange});});
 });
 app.get('/api/me',auth,(_req,res)=>{const a=get('account');res.json({login:a.login,mustChange:a.mustChange});});
 app.post('/api/logout',auth,(req,res)=>req.session.destroy(()=>{res.clearCookie('shop.sid');res.json({ok:true});}));
 app.post('/api/account',auth,rateLimit({windowMs:900000,limit:10,standardHeaders:true,legacyHeaders:false,message:{error:'Забагато спроб. Спробуйте пізніше.'}}),(req,res)=>{
  const {login,password,currentPassword}=req.body;const a=get('account');
  if(typeof currentPassword!=='string'||currentPassword.length>256||!verify(currentPassword,a.password))return res.status(400).json({error:'Поточний пароль неправильний'});
  if(typeof login!=='string'||! /^[\x21-\x7e]{3,64}$/.test(login)||login.toLowerCase()==='admin'||typeof password!=='string'||password.length<12||password.length>256||verify(password,a.password))return res.status(400).json({error:'Логін: 3–64 латинські літери, цифри або знаки без пробілів; admin не використовується. Новий пароль: 12–256 символів, відмінний від поточного.'});
  put('account',{login,password:hash(password),mustChange:false,version:a.version+1});req.session.version=a.version+1;res.json({login,mustChange:false});
 });
 app.get('/api/admin/content',auth,changed,(_req,res)=>res.json(get('content')));
 function validate(value,shape,trail='') {
  if(typeof shape==='string'){if(typeof value!=='string'||value.length>20000)throw Error('Некоректне поле '+trail);return;}
  if(Array.isArray(shape)){if(!Array.isArray(value)||value.length>100)throw Error('Некоректний список '+trail);value.forEach(v=>validate(v,shape[0],trail));return;}
  if(shape&&typeof shape==='object'){if(!value||typeof value!=='object'||Array.isArray(value)||Object.keys(value).some(k=>!Object.hasOwn(shape,k)))throw Error('Некоректний розділ '+trail);for(const k of Object.keys(shape))validate(value[k],shape[k],trail+'.'+k);}
 }
 const seed=JSON.parse(readFileSync(new URL('./seed.json',import.meta.url),'utf8'));
 const asset=v=>typeof v==='string'&&(/^\/assets\/[\w./-]+$/.test(v)||/^\/uploads\/[\w.-]+$/.test(v)||/^https:\/\//.test(v));
 app.put('/api/admin/content',auth,changed,(req,res)=>{
  try {
   const c=req.body;validate(c.brand,seed.brand,'Контакти');validate(c.translations,seed.translations,'Тексти');
   if(!Array.isArray(c.bags)||c.bags.length>500)throw Error('Некоректний каталог');
   const ids=new Set();for(const b of c.bags){validate(b,seed.bags[0],'Товар');if(!b.id||!b.name.trim()||ids.has(b.id)||!['pearl','crystal','signature'].includes(b.category)||!b.images.length||!b.images.every(asset)||typeof b.visible!=='boolean'||!['available','made-to-order','sold'].includes(b.status)||(b.price!==null&&(!Number.isFinite(b.price)||b.price<0)))throw Error('Перевірте назву, фото, категорію, статус і ціну товару');ids.add(b.id);}
   for(const key of ['telegramUrl','instagramUrl','creditUrl'])if(!/^https:\/\//.test(c.brand[key]))throw Error('Посилання має починатися з https://');
   for(const key of ['videoSrc','video4kSrc','videoPoster','heroBackgroundVideoSrc'])if(!asset(c.brand[key]))throw Error('Неправильне посилання на медіа');
   const backupDir=path.join(dir,'backups');mkdirSync(backupDir,{recursive:true});
   writeFileSync(path.join(backupDir,`content-${Date.now()}.json`),JSON.stringify(get('content'),null,2));
   const backups=readdirSync(backupDir).filter(f=>/^content-\d+\.json$/.test(f)).sort();
   for(const old of backups.slice(0,-30))unlinkSync(path.join(backupDir,old));
   put('content',{bags:c.bags,brand:c.brand,translations:c.translations});res.json({ok:true});
  }catch(e){res.status(400).json({error:e.message});}
 });
 const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024,files:1,fields:0},fileFilter:(_req,file,cb)=>cb(null,['image/jpeg','image/png','image/webp'].includes(file.mimetype))});
 app.post('/api/admin/upload',auth,changed,rateLimit({windowMs:60000,limit:20,standardHeaders:true,legacyHeaders:false,message:{error:'Забагато спроб. Спробуйте пізніше.'}}),upload.single('image'),async(req,res)=>{
  if(!req.file)return res.status(400).json({error:'Оберіть JPG, PNG або WebP до 10 МБ'});
  try{
   const image=sharp(req.file.buffer,{limitInputPixels:24000000,animated:false});
   const meta=await image.metadata();
   if(!['jpeg','png','webp'].includes(meta.format))return res.status(400).json({error:'Файл не є фотографією JPG, PNG або WebP'});
   const filename=randomBytes(20).toString('hex')+'.webp';
   await image.rotate().resize({width:3000,height:3000,fit:'inside',withoutEnlargement:true}).webp({quality:90}).toFile(path.join(dir,'uploads',filename));
   res.json({url:'/uploads/'+filename});
  }catch{res.status(400).json({error:'Зображення пошкоджене або перевищує 24 мегапікселі'});}
 });
 app.get('/api/admin/backup',auth,changed,(_req,res)=>res.attachment('catalog-backup.json').json(get('content')));
 app.use('/uploads',express.static(path.join(dir,'uploads'),{index:false}));
 app.use('/api',(_req,res)=>res.status(404).json({error:'API не знайдено'}));
 app.use((err,_req,res,next)=>{if(!err)return next();res.status(400).json({error:err.code==='LIMIT_FILE_SIZE'?'Фото має бути до 10 МБ':'Не вдалося обробити запит'});});
}
