import sharp from 'sharp';
import {spawn} from 'node:child_process';
import {mkdtemp,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=await mkdtemp(path.join(tmpdir(),'bags-test-'));
let child,cookie='';
async function start(){child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'3199',DATA_DIR:dir,ADMIN_LOGIN:'test-owner',ADMIN_PASSWORD:'Fixture-initial-pass-2026!',NODE_ENV:'test'},stdio:'pipe'});for(let i=0;i<100;i++){try{if((await fetch('http://localhost:3199/health')).ok)return;}catch{}await new Promise(r=>setTimeout(r,100));}throw Error('Test server failed to start');}
async function stop(){child.kill();await new Promise(r=>child.once('exit',r));}
async function req(url,method='GET',body,expected=200){const r=await fetch('http://localhost:3199/api/'+url,{method,headers:{'Content-Type':'application/json',Origin:'http://localhost:3199',Cookie:cookie},body:body===undefined?undefined:JSON.stringify(body)});if(r.headers.get('set-cookie'))cookie=r.headers.get('set-cookie').split(';')[0];const json=await r.json();assert.equal(r.status,expected,JSON.stringify(json));return json;}
try {
 await start();
 await req('admin/content','GET',undefined,401);
 const noOrigin=await fetch('http://localhost:3199/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});assert.equal(noOrigin.status,403);
 const index=await fetch('http://localhost:3199/admin');assert.ok(index.headers.get('content-security-policy').includes("script-src 'self'"));assert.equal(index.headers.get('x-content-type-options'),'nosniff');
 const initial=await req('content');assert.ok(initial.bags.length>0);assert.equal(Object.keys(initial.translations).length,4);
 await req('login','POST',{login:'test-owner',password:'wrong'},401);
 await req('login','POST',{login:'test-owner',password:'Fixture-initial-pass-2026!'});
 assert.match(cookie,/shop.sid=/);
 const meResponse=await fetch('http://localhost:3199/api/me',{headers:{Cookie:cookie}});assert.equal(meResponse.status,200);
 await req('admin/content','GET',undefined,403);
 await req('account','POST',{login:'owner',password:'Test-owner-pass-2026!',currentPassword:'Fixture-initial-pass-2026!'});
 const originalSession=cookie;
 const c=await req('admin/content');c.bags[0].visible=false;c.bags[1].price=1234;c.translations.uk.hero.title='Тестовий заголовок';
 await req('admin/content','PUT',c);
 const changed=await req('content');assert.equal(changed.bags.length,initial.bags.length-1);assert.equal(changed.bags[0].price,1234);assert.equal(changed.translations.uk.hero.title,'Тестовий заголовок');
 const unknown=structuredClone(c);unknown.brand.unexpected='x';await req('admin/content','PUT',unknown,400);
 const invalid=structuredClone(c);invalid.bags[0].category='bad';await req('admin/content','PUT',invalid,400);
 const attack=await fetch('http://localhost:3199/api/admin/content',{method:'PUT',headers:{'Content-Type':'application/json',Origin:'https://evil.example',Cookie:cookie},body:JSON.stringify(c)});assert.equal(attack.status,403);
 const form=new FormData();form.append('image',new Blob([await sharp({create:{width:2,height:2,channels:3,background:'#ffffff'}}).png().toBuffer()],{type:'image/png'}),'test.png');
 const uploaded=await fetch('http://localhost:3199/api/admin/upload',{method:'POST',headers:{Origin:'http://localhost:3199',Cookie:cookie},body:form});assert.equal(uploaded.status,200);const {url}=await uploaded.json();assert.equal((await fetch('http://localhost:3199'+url)).status,200);
 const forged=new FormData();forged.append('image',new Blob(['<script>alert(1)</script>'],{type:'image/png'}),'fake.png');
 assert.equal((await fetch('http://localhost:3199/api/admin/upload',{method:'POST',headers:{Origin:'http://localhost:3199',Cookie:cookie},body:forged})).status,400);
 assert.equal((await req('admin/backup')).bags.length,initial.bags.length);
 await stop();await start();assert.equal((await req('me')).login,'owner');assert.equal((await req('content')).translations.uk.hero.title,'Тестовий заголовок');
 await req('logout','POST',{});await req('admin/content','GET',undefined,401);await req('login','POST',{login:'test-owner',password:'Fixture-initial-pass-2026!'},401);await req('login','POST',{login:'owner',password:'Test-owner-pass-2026!'});
 console.log('PASS: migration, login, mandatory credential change, catalog persistence, visibility, prices, validation, CSRF, upload, backup, session persistence, logout.');
}finally{if(child?.exitCode===null)await stop();}
