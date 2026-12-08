import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Menu, X } from 'lucide-react';
import { BRAND_INFO, getTelegramOrderUrl } from '../data/bags';
import { Language, TranslationSchema } from '../i18n/translations';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  t: TranslationSchema;
}

const BURGER_LANGUAGES: {
  code: Extract<Language, 'es' | 'fr'>;
  label: string;
  short: string;
}[] = [
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  language,
  onChange,
  t,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const isBurgerLangActive = language === 'es' || language === 'fr';

  return (
    <div ref={containerRef} className="relative flex items-center gap-0.5 sm:gap-1 shrink-0">
      {/* Base: EN, then UA */}
      <button
        type="button"
        onClick={() => {
          onChange('en');
          setOpen(false);
        }}
        aria-pressed={language === 'en'}
        className={`min-h-[36px] min-w-[32px] px-2 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
          language === 'en'
            ? 'bg-[#141413] text-[#FAF9F6]'
            : 'text-[#5C5852] hover:text-[#141413]'
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => {
          onChange('uk');
          setOpen(false);
        }}
        aria-pressed={language === 'uk'}
        className={`min-h-[36px] min-w-[32px] px-2 py-1.5 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 ${
          language === 'uk'
            ? 'bg-[#141413] text-[#FAF9F6]'
            : 'text-[#5C5852] hover:text-[#141413]'
        }`}
      >
        UA
      </button>

      {/* Burger trigger for ES & FR (and mobile/tablet nav links) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.nav.languageMenuAria}
        className={`min-h-[36px] min-w-[36px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium tracking-wide border transition-colors whitespace-nowrap shrink-0 ${
          isBurgerLangActive || open
            ? 'border-[#141413] bg-[#141413] text-[#FAF9F6]'
            : 'border-[#E6E1D6] bg-white text-[#141413] hover:border-[#141413]'
        }`}
      >
        {isBurgerLangActive && <span className="uppercase">{language}</span>}
        {open ? <X className="h-3.5 w-3.5 shrink-0" /> : <Menu className="h-3.5 w-3.5 shrink-0" />}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 w-56 bg-[#FAF9F6] border border-[#E6E1D6] shadow-xl z-50 py-1.5"
        >
          <p className="px-4 py-1.5 text-[11px] text-[#6E6961] tracking-wide">
            {t.nav.moreLanguagesLabel}
          </p>

          {BURGER_LANGUAGES.map((item) => {
            const active = language === item.code;
            return (
              <button
                key={item.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  onChange(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-2.5 text-xs text-left transition-colors ${
                  active
                    ? 'bg-[#F1EEE7] text-[#141413] font-medium'
                    : 'text-[#4A4741] hover:bg-[#F3F1EC] hover:text-[#141413]'
                }`}
              >
                <span>
                  {item.label} ({item.short})
                </span>
                {active && <Check className="h-3.5 w-3.5 text-[#141413] shrink-0" />}
              </button>
            );
          })}

          {/* Mobile & tablet navigation anchors (hidden on lg+ where inline top nav is visible) */}
          <div className="lg:hidden mt-1.5 pt-1.5 border-t border-[#E6E1D6]">
            <a
              href="#collection"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-xs text-[#4A4741] hover:bg-[#F3F1EC] hover:text-[#141413]"
            >
              {t.nav.collection}
            </a>
            <a
              href="#video"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-xs text-[#4A4741] hover:bg-[#F3F1EC] hover:text-[#141413]"
            >
              {t.nav.video}
            </a>
            <a
              href="#craft"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-xs text-[#4A4741] hover:bg-[#F3F1EC] hover:text-[#141413]"
            >
              {t.nav.craft}
            </a>
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-xs text-[#4A4741] hover:bg-[#F3F1EC] hover:text-[#141413]"
            >
              {t.nav.contacts}
            </a>
          </div>

          {/* Mobile-only Order CTA inside burger dropdown (< sm where top bar Order button hides to keep 320px clean) */}
          <div className="sm:hidden mt-1.5 px-3 pt-2 pb-1.5 border-t border-[#E6E1D6]">
            <a
              href={getTelegramOrderUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-1.5 bg-[#141413] text-[#FAF9F6] px-4 py-2.5 text-xs font-medium tracking-wide hover:bg-[#2E2C29] transition-colors"
            >
              <span>
                {t.nav.order} ({BRAND_INFO.telegramHandle})
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
