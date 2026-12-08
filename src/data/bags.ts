import { Language, TRANSLATIONS } from '../i18n/translations';

export type BagCategory = 'all' | 'pearl' | 'crystal' | 'signature';

export interface LocalizedBagText {
  collection: string;
  material: string;
  dimensions: string;
  hardware: string;
  craftHours: string;
  description: string;
  imageAlts: string[];
}

export interface BagProduct {
  visible: boolean;
  status: 'available' | 'made-to-order' | 'sold';
  price: number | null;
  id: string;
  name: string;
  category: Exclude<BagCategory, 'all'>;
  images: string[];
  translations: Record<Language, LocalizedBagText>;
}

export const BRAND_INFO: Record<string, string> = {};
export const BAGS: BagProduct[] = [];
export function getTelegramOrderUrl(lang: Language, bagName?: string): string {
 return BRAND_INFO.telegramUrl + '?text=' + encodeURIComponent(TRANSLATIONS[lang].telegramPrefill(bagName));
}
