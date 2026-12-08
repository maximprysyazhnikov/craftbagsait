import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { BagProduct, BRAND_INFO, getTelegramOrderUrl } from '../data/bags';
import { Language, TranslationSchema } from '../i18n/translations';
import { ProductSummary } from './ProductSummary';

interface BagModalProps {
  bag: BagProduct | null;
  language: Language;
  t: TranslationSchema;
  onClose: () => void;
}

export const BagModal: React.FC<BagModalProps> = ({ bag, language, t, onClose }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setImgError(false);
  }, [bag]);

  useEffect(() => {
    if (!bag) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && bag.images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % bag.images.length);
      }
      if (e.key === 'ArrowLeft' && bag.images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + bag.images.length) % bag.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bag, onClose]);

  if (!bag) return null;

  const localized = bag.translations[language];
  const hasMultiple = bag.images.length > 1;
  const currentSrc = bag.images[activeIndex] ?? bag.images[0];
  const currentAlt = localized.imageAlts[activeIndex] ?? bag.name;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-bag-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#E6E1D6] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col lg:grid lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.closeAria}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-white/90 text-[#141413] border border-[#E6E1D6] hover:bg-[#141413] hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Studio Gallery */}
        <div className="lg:col-span-7 bg-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E6E1D6]">
          <div className="relative flex-1 flex items-center justify-center p-6 sm:p-10 min-h-[280px] sm:min-h-[380px]">
            {!imgError ? (
              <img
                src={currentSrc}
                alt={currentAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="max-h-[340px] sm:max-h-[420px] w-auto object-contain transition-opacity duration-200"
              />
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 text-center p-8 bg-[#F3F1EC] w-full h-full">
                <Sparkles className="h-6 w-6 text-[#9A7B4F]" />
                <p className="font-display text-xl text-[#141413]">{bag.name}</p>
              </div>
            )}

            {hasMultiple && (
              <>
                <button
                  type="button"
                  aria-label={t.modal.prevAngleAria}
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + bag.images.length) % bag.images.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#FAF9F6]/90 border border-[#E6E1D6] text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={t.modal.nextAngleAria}
                  onClick={() => setActiveIndex((prev) => (prev + 1) % bag.images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#FAF9F6]/90 border border-[#E6E1D6] text-[#141413] hover:bg-[#141413] hover:text-white transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="flex items-center justify-center gap-3 px-6 py-4 border-t border-[#EFECE4] bg-[#FAF9F6]">
              {bag.images.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setImgError(false);
                  }}
                  aria-label={t.collection.angleAria(idx + 1, bag.images.length)}
                  className={`h-14 w-14 bg-white p-1.5 border transition-colors ${
                    activeIndex === idx
                      ? 'border-[#141413]'
                      : 'border-[#E6E1D6] opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={src}
                    alt={t.modal.thumbAlt(bag.name, idx + 1)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Contiguous Order Module */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6E6961] tracking-wide">
              <span>{localized.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{t.modal.handmadeLabel}</span>
            </div>

            <h2
              id="modal-bag-title"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#141413] leading-tight"
            >
              {bag.name}
            </h2>
            <ProductSummary bag={bag} language={language}/>

            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4A4741]">
              {localized.description}
            </p>

            <dl className="mt-6 border-t border-[#E6E1D6] divide-y divide-[#EFECE4] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6961] shrink-0">{t.modal.materialLabel}</dt>
                <dd className="text-right text-[#141413]">{localized.material}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6961] shrink-0">{t.modal.hardwareLabel}</dt>
                <dd className="text-right text-[#141413]">{localized.hardware}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6961] shrink-0">{t.modal.dimensionsLabel}</dt>
                <dd className="text-right text-[#141413] tabular-nums">{localized.dimensions}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#6E6961] shrink-0">{t.modal.craftLabel}</dt>
                <dd className="text-right text-[#141413] tabular-nums">{localized.craftHours}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E6E1D6] flex flex-col gap-3">
            <a
              href={getTelegramOrderUrl(language, bag.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#141413] text-[#FAF9F6] px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-[#2C2A27] transition-colors duration-150 whitespace-nowrap"
            >
              <span>{t.modal.orderTelegram(BRAND_INFO.telegramHandle)}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-transparent text-[#141413] border border-[#CFC9BC] px-6 py-3 text-sm font-medium hover:border-[#141413] transition-colors duration-150 whitespace-nowrap"
            >
              <span>{t.modal.brandInstagram(BRAND_INFO.instagramHandle)}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
