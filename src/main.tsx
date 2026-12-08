import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BAGS, BRAND_INFO } from './data/bags';
import { applyTranslations } from './i18n/translations';
import Admin from './admin/Admin';

const root = createRoot(document.getElementById('root')!);
if (location.pathname.startsWith('/admin')) {
  root.render(<Admin />);
} else {
  fetch('/api/content').then(r => {if(!r.ok) throw Error(); return r.json();}).then(data => {
    BAGS.splice(0, BAGS.length, ...data.bags);
    Object.assign(BRAND_INFO, data.brand);
    applyTranslations(data.translations);
    root.render(<App />);
  }).catch(() => root.render(<main style={{padding:40}}>Не вдалося завантажити каталог. <button onClick={()=>location.reload()}>Спробувати ще раз</button></main>));
}
