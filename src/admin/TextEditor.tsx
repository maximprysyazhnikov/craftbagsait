import React, { useState } from 'react';
import { Fields } from './Fields';
const languages: Record<string,string> = {en:'English · EN',uk:'Українська · UA',es:'Español · ES',fr:'Français · FR'};
const sections = [
 {id:'hero',title:'Перший екран',hint:'Головний заголовок, опис та кнопки поруч із відео.',anchor:'top',key:'hero'},
 {id:'collection',title:'Каталог сумок',hint:'Назва каталогу, категорії та кнопки карток.',anchor:'collection',key:'collection'},
 {id:'video',title:'Відео колекції',hint:'Заголовок, опис, підпис і кнопки розділу з відео.',anchor:'video',key:'video'},
 {id:'craft',title:'Як створюється сумка',hint:'Блок зі скріншота: заголовок і три етапи виготовлення.',anchor:'craft',key:'craft',keys:['kicker','title','steps']},
 {id:'contacts',title:'Оформлення замовлення',hint:'Блок під етапами: пропозиція написати та кнопки Telegram / Instagram.',anchor:'contacts',key:'craft',keys:['contactKicker','contactTitle','contactBody','ctaTelegram','ctaInstagram']},
 {id:'nav',title:'Верхнє меню та навігація',hint:'Назви розділів у меню та підписи стрілок.',anchor:'top',key:'nav'},
 {id:'modal',title:'Вікно з деталями сумки',hint:'Підписи характеристик, кнопок і фотографій. Описи моделей — у вкладці «Сумки».',anchor:'collection',key:'modal'},
 {id:'footer',title:'Нижня частина сайту',hint:'Авторський підпис і текст унизу сторінки.',anchor:'contacts',key:'footer'},
 {id:'commerce',title:'Ціни та наявність',hint:'Підписи статусів та «Ціна за запитом» в усіх картках.',anchor:'collection',key:'commerce'},
 {id:'social',title:'Назви соціальних мереж',hint:'Підписи спільних кнопок Telegram та Instagram.',anchor:'contacts',key:'social'},
 {id:'meta',title:'Назва та опис сторінки',hint:'Назва вкладки браузера, опис сторінки та швидке редагування двох блоків нижче.',anchor:'top',keys:['metaTitle','metaDescription']},
 {id:'telegram',title:'Повідомлення в Telegram',hint:'Текст, який підставляється після натискання кнопки замовлення.',anchor:'contacts',keys:['telegramPrefill','telegramGeneral']},
];
function group(t:any,s:any){if(!s.key)return Object.fromEntries(s.keys.map((k:string)=>[k,t[k]]));const value=t[s.key];return s.keys?Object.fromEntries(s.keys.map((k:string)=>[k,value[k]])):value;}
function leaves(value:any,path:string[]=[]):{path:string[],text:string}[]{return typeof value==='string'?[{path,text:value}]:Object.entries(value).flatMap(([k,v])=>leaves(v,[...path,k]));}
export default function TextEditor({translations,onChange}:any){
 const [lang,setLang]=useState('en'),[selected,setSelected]=useState('hero'),[query,setQuery]=useState('');
 const s=sections.find(s=>s.id===selected)!;
 const q=query.trim().toLocaleLowerCase();
 const results=q?Object.entries(translations).flatMap(([language,t]:any)=>sections.flatMap(section=>leaves(group(t,section)).filter(item=>item.text.toLocaleLowerCase().includes(q)).map(item=>({...item,language,section})))).slice(0,40):[];
 const updateSection=(section:any,v:any)=>{const t=translations[lang];const next=section.key?{...t,[section.key]:section.keys?{...t[section.key],...v}:v}:{...t,...v};onChange({...translations,[lang]:next});};
 const update=(v:any)=>updateSection(s,v);
 return <main><h1>Тексти сторінки</h1><p>Усі чотири мовні версії, на телефоні й комп’ютері, використовують ці дані. Зміни зберігаються тільки для вибраної мови.</p>
 <label className="field">Знайти текст на сайті<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Наприклад: How your bag comes to life"/></label>
 {q&&<div className="text-results" aria-live="polite">{results.length?<><p>Знайдено: {results.length}. Натисніть результат, щоб відкрити відповідний розділ і мову.</p>{results.map((r,i)=><button key={i} onClick={()=>{setLang(r.language);setSelected(r.section.id);setQuery('');}}><strong>{languages[r.language]} · {r.section.title}</strong><span>{r.text}</span></button>)}</>:<p>Текст не знайдено. Пошук перевіряє всі чотири мови; описи окремих моделей знаходяться у вкладці «Сумки».</p>}</div>}
 <div className="languages" aria-label="Мова текстів">{Object.entries(languages).map(([id,name])=><button key={id} aria-pressed={id===lang} className={lang===id?'active':''} onClick={()=>setLang(id)}>{name}</button>)}</div>
 <div className="text-workspace"><aside className="text-sections" aria-label="Розділи текстів">{sections.map(section=>{const value=group(translations[lang],section);const sample=value.title||value.contactTitle||leaves(value)[0]?.text;return <button key={section.id} className={selected===section.id?'active':''} aria-pressed={selected===section.id} onClick={()=>setSelected(section.id)}><span>{section.title}<small>{sample}</small></span></button>;})}</aside>
 <article><div className="heading"><div><h2>{s.title}</h2><p>{s.hint}</p></div><a className="preview-link" href={'/?lang='+lang+'#'+s.anchor} target="_blank" rel="noreferrer">Переглянути на сайті ↗</a></div><p className="editing-language">Редагуємо: <strong>{languages[lang]}</strong></p><Fields value={group(translations[lang],s)} onChange={update}/>{selected==='meta'&&<div className="linked-content-blocks"><p>Тексти блоків зі сторінки можна змінити тут. Це ті самі поля, що й у відповідних розділах ліворуч.</p>{sections.filter(section=>['video','craft'].includes(section.id)).map(section=><fieldset key={section.id}><legend>{section.title}</legend><p>{section.hint}</p><a className="preview-link" href={'/?lang='+lang+'#'+section.anchor} target="_blank" rel="noreferrer">Переглянути цей блок ↗</a><Fields value={group(translations[lang],section)} onChange={(v:any)=>updateSection(section,v)}/></fieldset>)}</div>}</article></div></main>;
}
