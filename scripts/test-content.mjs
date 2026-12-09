import {chromium} from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdtemp,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=await mkdtemp(path.join(tmpdir(),'bags-languages-'));
const child=spawn(process.execPath,['server.js'],{env:{...process.env,HOST:'127.0.0.1',PORT:'3196',DATA_DIR:dir,NODE_ENV:'test',ADMIN_LOGIN:'test-owner',ADMIN_PASSWORD:'Fixture-initial-pass-2026!',ADMIN_PASSWORD_HASH:''},stdio:'pipe'});
let browser;
try{
 const base='http://localhost:3196';for(let i=0;i<100;i++){try{if((await fetch(base+'/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({channel:'chrome',headless:true});const context=await browser.newContext({viewport:{width:1440,height:1000}});const errors=[];context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
 const headers={Origin:base};let r=await context.request.post(base+'/api/login',{headers,data:{login:'test-owner',password:'Fixture-initial-pass-2026!'}});assert.equal(r.status(),200);
 r=await context.request.post(base+'/api/account',{headers,data:{login:'test-owner',password:'Fixture-changed-password-2026!',currentPassword:'Fixture-initial-pass-2026!'}});assert.equal(r.status(),200);
 const page=await context.newPage();await page.goto(base+'/admin');await page.getByRole('button',{name:'Тексти сторінки',exact:true}).click();
 await page.getByLabel('Знайти текст на сайті').fill('How your bag comes to life');await page.getByRole('button',{name:/English · EN · Як створюється сумка/}).click();await page.getByRole('heading',{name:'Як створюється сумка',exact:true}).waitFor();assert.equal(await page.getByLabel('Заголовок',{exact:true}).first().inputValue(),'How your bag comes to life');
 async function save(){const [response]=await Promise.all([page.waitForResponse(r=>r.url().endsWith('/api/admin/content')&&r.request().method()==='PUT'),page.getByRole('button',{name:'Зберегти зміни',exact:true}).click()]);assert.equal(response.status(),200);}
 const names={en:'English · EN',uk:'Українська · UA',es:'Español · ES',fr:'Français · FR'};
 for(const [lang,name]of Object.entries(names)){
  await page.getByRole('button',{name,exact:true}).click();await page.getByRole('button',{name:/^Назва та опис сторінки/}).click();
  await page.getByRole('group',{name:'Відео колекції',exact:true}).getByLabel('Заголовок',{exact:true}).fill('Video heading '+lang);
  await page.getByRole('group',{name:'Як створюється сумка',exact:true}).getByLabel('Заголовок',{exact:true}).first().fill('Craft heading '+lang);
  await page.getByRole('button',{name:/^Як створюється сумка/}).click();assert.equal(await page.getByLabel('Заголовок',{exact:true}).first().inputValue(),'Craft heading '+lang);await page.getByLabel('Текст',{exact:true}).first().fill('Craft step body '+lang);await save();
  await page.getByRole('button',{name:/^Оформлення замовлення/}).click();await page.getByLabel('Заголовок контактного блоку',{exact:true}).fill('Contact heading '+lang);await save();
  const preview=page.getByRole('link',{name:'Переглянути на сайті ↗'});assert.equal(await preview.getAttribute('href'),'/?lang='+lang+'#contacts');
  const storefront=await context.newPage();
  for(const width of [1440,390]){await storefront.setViewportSize({width,height:1000});await storefront.goto(base+'/?lang='+lang+'#craft');await storefront.getByRole('heading',{name:'Craft heading '+lang,exact:true}).waitFor();await storefront.getByRole('heading',{name:'Video heading '+lang,exact:true}).waitFor();await storefront.getByText('Craft step body '+lang,{exact:true}).waitFor();await storefront.getByRole('heading',{name:'Contact heading '+lang,exact:true}).waitFor();assert.equal(await storefront.locator('html').getAttribute('lang'),lang);assert.ok(await storefront.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  await storefront.reload();await storefront.getByRole('heading',{name:'Craft heading '+lang,exact:true}).waitFor();await storefront.close();
 }
 await page.getByRole('button',{name:/^Назва та опис сторінки/}).click();await page.getByRole('group',{name:'Відео колекції',exact:true}).waitFor();
 await mkdir('test-results',{recursive:true});await page.screenshot({path:'test-results/admin-text-sections.png',fullPage:true});await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.screenshot({path:'test-results/admin-text-sections-mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);console.log('PASS: exact screenshot text found in editor; all 4 languages edited independently; craft steps and contact texts appear on desktop/mobile; language survives reload; preview links and mobile editor work.');
}finally{await browser?.close();child.kill();}
