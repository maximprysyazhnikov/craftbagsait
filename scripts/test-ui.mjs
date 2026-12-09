import { chromium } from '@playwright/test';
import {spawn} from 'node:child_process';
import {mkdtemp,mkdir} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
const dir=await mkdtemp(path.join(tmpdir(),'bags-ui-'));
const child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'3198',DATA_DIR:dir,NODE_ENV:'test',ADMIN_LOGIN:'test-owner',ADMIN_PASSWORD:'Fixture-initial-pass-2026!'},stdio:'pipe'});
let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://localhost:3198/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({channel:'chrome',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await mkdir('test-results',{recursive:true});
 await page.goto('http://localhost:3198');await page.getByRole('heading',{name:'Riviera Navy & Gold',exact:true}).waitFor();
 await page.screenshot({path:'test-results/storefront.png'});
 await page.goto('http://localhost:3198/admin');assert.equal(await page.getByLabel('Логін',{exact:true}).inputValue(),'');await page.getByLabel('Логін',{exact:true}).fill('test-owner');await page.getByLabel('Пароль',{exact:true}).fill('Fixture-initial-pass-2026!');await page.getByRole('button',{name:'Увійти',exact:true}).click();
 await page.getByRole('heading',{name:'Створіть власний доступ'}).waitFor();
 await page.getByLabel('Новий логін',{exact:true}).fill('owner');await page.getByLabel('Поточний пароль').fill('Fixture-initial-pass-2026!');await page.getByLabel('Новий пароль',{exact:true}).fill('Local-test-owner-2026!');await page.getByRole('button',{name:'Зберегти дані входу'}).click();
 await page.getByRole('heading',{name:'Сумки',exact:true}).waitFor();await page.getByLabel('Назва сумки',{exact:true}).fill('Riviera Test');await page.getByRole('button',{name:'Зберегти зміни',exact:true}).click();await page.getByText('Збережено. Оновіть вкладку сайту').waitFor();
 await page.screenshot({path:'test-results/admin-catalog.png'});
 await page.getByRole('button',{name:'Тексти сторінки',exact:true}).click();await page.getByRole('button',{name:'Українська · UA',exact:true}).click();await page.getByLabel('Заголовок',{exact:true}).fill('Перевірений заголовок');await page.getByRole('button',{name:'Зберегти зміни',exact:true}).click();await page.getByText('Збережено. Оновіть вкладку сайту').waitFor();await page.screenshot({path:'test-results/admin-texts.png'});
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));await page.screenshot({path:'test-results/admin-mobile.png'});
 await page.goto('http://localhost:3198');await page.getByRole('heading',{name:'Riviera Test',exact:true}).waitFor();await page.screenshot({path:'test-results/storefront-mobile.png'});
 assert.deepEqual(errors,[]);console.log('PASS: storefront render, first login, credential change, catalog edit, text edit, public refresh, mobile layout; no browser exceptions.');
}finally{await browser?.close();child.kill();}
