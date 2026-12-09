export type Language = 'en' | 'uk' | 'es' | 'fr';

export interface TranslationSchema {
  metaTitle: string;
  metaDescription: string;
  social: {telegram: string; instagram: string};
  nav: {
    collection: string;
    video: string;
    craft: string;
    contacts: string;
    order: string;
    ariaNav: string;
    languageMenuAria: string;
    moreLanguagesLabel: string;
    backToTop: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaTelegram: string;
    telegramLabel: string;
    instagramLabel: string;
    pauseVideoAria: string;
    playVideoAria: string;
    muteVideoAria: string;
    unmuteVideoAria: string;
  };
  collection: {
    kicker: (count: number) => string;
    title: string;
    filterAria: string;
    tabs: {
      all: string;
      signature: string;
      crystal: string;
      pearl: string;
    };
    handmadeLabel: string;
    photosCount: (count: number) => string;
    orderCta: string;
    detailsCta: string;
    viewBagAria: (name: string) => string;
    anglesLabel: string;
    angleAria: (idx: number, total: number) => string;
  };
  modal: {
    closeAria: string;
    prevAngleAria: string;
    nextAngleAria: string;
    thumbAlt: (name: string, idx: number) => string;
    handmadeLabel: string;
    materialLabel: string;
    hardwareLabel: string;
    dimensionsLabel: string;
    craftLabel: string;
    orderTelegram: (handle: string) => string;
    brandInstagram: (handle: string) => string;
  };
  video: {
    kicker: string;
    title: string;
    description: string;
    ctaOrder: string;
    ctaInstagram: string;
    featuredBagName: string;
    videoAria: string;
    pauseAria: string;
    playAria: string;
    muteAria: string;
    unmuteAria: string;
    caption: string;
  };
  craft: {
    kicker: string;
    title: string;
    steps: {
      title: string;
      body: string;
    }[];
    contactKicker: string;
    contactTitle: string;
    contactBody: string;
    ctaTelegram: string;
    ctaInstagram: string;
  };
  footer: {
    tagline: string;
    creditLabel: string;
  };
  telegramPrefill: (bagName?: string) => string;
}

export const TRANSLATIONS = {} as Record<Language, TranslationSchema>;
const specs: Record<string, string[]> = {
  "collection.kicker": [
    "count"
  ],
  "collection.photosCount": [
    "count"
  ],
  "collection.viewBagAria": [
    "name"
  ],
  "collection.angleAria": [
    "idx",
    "total"
  ],
  "modal.thumbAlt": [
    "name",
    "idx"
  ],
  "modal.orderTelegram": [
    "handle"
  ],
  "modal.brandInstagram": [
    "handle"
  ],
  "telegramPrefill": [
    "bagName"
  ]
};
export function applyTranslations(data: any) {
 Object.assign(TRANSLATIONS, structuredClone(data));
 for (const lang of Object.keys(data)) for (const [path, names] of Object.entries(specs)) {
  const keys=path.split('.'); let target:any=TRANSLATIONS[lang as Language], original=data[lang];
  for(const key of keys.slice(0,-1)){target=target[key];original=original[key];}
  const key=keys[keys.length-1], template=original[key];
  target[key]=(...values: any[])=> {
   const text=key==='telegramPrefill'&&!values[0]?data[lang].telegramGeneral:template;
   return text.replace(/\{(\w+)\}/g,(match:string,name:string)=>{const i=names.indexOf(name);return i<0?match:String(values[i]??'');});
  };
 }
}
