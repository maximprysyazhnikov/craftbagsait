import React, { useState } from 'react';
import { ProductSummary } from './ProductSummary';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BagProduct, getTelegramOrderUrl } from '../data/bags';
import { Language, TranslationSchema } from '../i18n/translations';

interface BagCardProps {
  bag: BagProduct;
  language: Language;
  t: TranslationSchema;
  onSelect: (bag: BagProduct) => void;
}

export const BagCard: React.FC<BagCardProps> = ({ bag, language, t, onSelect }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  const localized = bag.translations[language];
  const currentSrc = bag.images[activeImageIdx] ?? bag.images[0];
  const currentAlt = localized.imageAlts[activeImageIdx] ?? bag.name;

  return (
    <article className="group flex flex-col bg-white border border-[#E6E1D6] transition-transform duration-200 ease-out hover:-translate-y-0.5">
      {/* Studio Image Container */}
      <div className="relative aspect-[4/5] w-full bg-white overflow-hidden border-b border-[#EFECE4]">
        <button
          type="button"
          onClick={() => onSelect(bag)}
          aria-label={t.collection.viewBagAria(bag.name)}
          className="flex h-full w-full items-center justify-center p-6 sm:p-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#141413]"
        >
          {!imgError ? (
            <img
              src={currentSrc}
              alt={currentAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F3F1EC] p-6 text-center">
              <Sparkles className="h-5 w-5 text-[#9A7B4F]" />
              <span className="font-display text-lg text-[#141413]">{bag.name}</span>
            </div>
          )}
        </button>

        {/* Multi-angle switcher for bags with multiple photos */}
        {bag.images.length > 1 && (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#FAF9F6]/90 px-2.5 py-1.5 border border-[#E6E1D6]"
            aria-label={t.collection.anglesLabel}
          >
            {bag.images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIdx(idx);
                  setImgError(false);
                }}
                aria-label={t.collection.angleAria(idx + 1, bag.images.length)}
                aria-pressed={activeImageIdx === idx}
                className={`h-1.5 transition-all duration-150 ${
                  activeImageIdx === idx
                    ? 'w-5 bg-[#141413]'
                    : 'w-2 bg-[#CFC9BC] hover:bg-[#7A746B]'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card Metadata & Order CTA */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#6E6961]">
            <span className="truncate">{localized.collection}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0 tabular-nums">
              {bag.images.length > 1
                ? t.collection.photosCount(bag.images.length)
                : t.collection.handmadeLabel}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-2xl font-medium text-[#141413] leading-snug">
            <button
              type="button"
              onClick={() => onSelect(bag)}
              className="text-left hover:text-[#6E6961] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
            >
              {bag.name}
            </button>
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852] line-clamp-2">
            {localized.material}
          </p>
        </div>

        <ProductSummary bag={bag} language={language}/>
        <div className="mt-5 pt-4 border-t border-[#EFECE4] flex items-center justify-between gap-3">
          <a
            href={getTelegramOrderUrl(language, bag.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#141413] text-[#FAF9F6] px-4 py-2 text-xs font-medium tracking-wide hover:bg-[#2E2C29] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>{t.collection.orderCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => onSelect(bag)}
            className="text-xs font-medium text-[#5C5852] underline-offset-4 hover:text-[#141413] hover:underline transition-colors whitespace-nowrap shrink-0 py-2"
          >
            {t.collection.detailsCta}
          </button>
        </div>
      </div>
    </article>
  );
};
