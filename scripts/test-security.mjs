import {spawn} from 'node:child_process';
import {mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=await mkdtemp(path.join(tmpdir(),'bags-security-'));
const child=spawn(process.execPath,['server.js'],{env:{...process.env,HOST:'127.0.0.1',PORT:'3197',DATA_DIR:dir,NODE_ENV:'production',ADMIN_LOGIN:'fixture:\\owner',ADMIN_PASSWORD:'Security-fixture-password-2026!',ADMIN_PASSWORD_HASH:''},stdio:'pipe'});
const base='http://localhost:3197',origin='https://localhost:3197';
let cookie='';
async function request(url,method='GET',body){return fetch(base+url,{method,headers:{'X-Forwarded-Proto':'https',Origin:origin,'Content-Type':'application/json',Cookie:cookie},body:body===undefined?undefined:JSON.stringify(body)});}
try{
 for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 const html=await request('/admin');assert.match(html.headers.get('strict-transport-security'),/max-age=/);assert.match(html.headers.get('content-security-policy'),/frame-ancestors 'none'/);
 for(const endpoint of ['/api/me','/api/admin/content','/api/admin/backup'])assert.equal((await request(endpoint)).status,401);
 for(const endpoint of ['/data/shop.sqlite','/server/backend.js','/.env'])assert.equal((await request(endpoint)).status,404);
 let r=await request('/api/login','POST',{login:'fixture:\\owner',password:'Security-fixture-password-2026!'});assert.equal(r.status,200);const rawCookie=r.headers.get('set-cookie');for(const flag of ['HttpOnly','Secure','SameSite=Strict'])assert.ok(rawCookie.includes(flag));cookie=rawCookie.split(';')[0];const firstSession=cookie;
 cookie='';r=await request('/api/login','POST',{login:'fixture:\\owner',password:'Security-fixture-password-2026!'});assert.equal(r.status,200);cookie=r.headers.get('set-cookie').split(';')[0];
 r=await request('/api/account','POST',{login:'fixture:\\owner',password:'Security-fixture-replacement-2026!',currentPassword:'Security-fixture-password-2026!'});assert.equal(r.status,200);
 // Changing credentials invalidates other sessions with the older account version.
 cookie=firstSession;assert.equal((await request('/api/me')).status,401);cookie='';
 const failures=[];
 for(let i=0;i<16;i++){r=await request('/api/login','POST',{login:'incorrect',password:'incorrect'});failures.push(r.status);}
 assert.ok(failures.includes(429));assert.ok(failures.every(s=>s===401||s===429));
 console.log('PASS: production HTTPS cookie flags, CSP/HSTS, private routes/files, punctuation in login, credential rotation/session revocation, brute-force throttling.');
}finally{child.kill();}
