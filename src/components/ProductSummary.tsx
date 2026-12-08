import { BagProduct } from '../data/bags';
import { Language, TRANSLATIONS } from '../i18n/translations';
export function ProductSummary({bag,language}:{bag:BagProduct,language:Language}) {
 const t=TRANSLATIONS[language] as any;
 return <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#6E6961]"><span>{t.commerce[bag.status]}</span><span>{bag.price===null?t.commerce.priceOnRequest:new Intl.NumberFormat(language,{style:'currency',currency:'UAH',maximumFractionDigits:2}).format(bag.price)}</span></div>;
}
