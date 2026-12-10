import {chromium} from '@playwright/test';
import fs from 'node:fs/promises';
const photo=await fs.readFile('public/assets/products-v2/ivory-front.png');
const browser=await chromium.launch({channel:'chrome',headless:true});
try {const page=await browser.newPage({viewport:{width:1200,height:630},deviceScaleFactor:1});
await page.setContent(`<!doctype html><html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#f4f1ea;color:#292b24;overflow:hidden}.brand{position:absolute;left:64px;top:66px;font:30px Georgia,serif;letter-spacing:3px}.line{position:absolute;left:66px;top:144px;width:64px;border-top:1px solid #aaa390}.title{position:absolute;left:62px;top:210px;font:62px/1.12 Georgia,serif;letter-spacing:-1px}.sub{position:absolute;left:66px;top:382px;font:19px/1.6 Arial,sans-serif;color:#6d6c60}.foot{position:absolute;left:66px;bottom:56px;font:12px Arial,sans-serif;letter-spacing:3px;color:#7b796e}img{position:absolute;left:580px;top:-135px;width:670px;height:auto;mix-blend-mode:multiply}</style><div class="brand">PRYSIAZHNIKOVA</div><div class="line"></div><div class="title">Handmade<br>beaded bags</div><div class="sub">Pearls. Crystals.<br>Handcrafted for you.</div><div class="foot">HANDMADE BEADED BAGS</div><img src="data:image/png;base64,${photo.toString('base64')}"></html>`);
await page.locator('img').evaluate(i=>i.decode());await page.evaluate(()=>document.fonts.ready);
await fs.mkdir('public/assets/social',{recursive:true});await page.screenshot({path:'public/assets/social/share-card-v1.png'});
}finally{await browser.close();}
