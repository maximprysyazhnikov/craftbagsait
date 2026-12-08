import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  BAGS,
  BagCategory,
  BagProduct,
  BRAND_INFO,
  getTelegramOrderUrl,
} from './data/bags';
import { Language, TRANSLATIONS } from './i18n/translations';
import { BagCard } from './components/BagCard';
import { BagModal } from './components/BagModal';
import { CampaignVideo } from './components/CampaignVideo';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { SectionArrow } from './components/SectionArrow';

export default function App() {
  // Base language is English ('en'), followed by Ukrainian ('uk'), and ES/FR in the burger menu
  const [language, setLanguage] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<BagCategory>('all');
  const [activeBag, setActiveBag] = useState<BagProduct | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [heroVideoPlaying, setHeroVideoPlaying] = useState(true);
  const [heroVideoMuted, setHeroVideoMuted] = useState(true);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
  }, [language, t.metaTitle]);

  const categoryTabs: { id: BagCategory; label: string }[] = useMemo(
    () => [
      { id: 'all', label: t.collection.tabs.all },
      { id: 'signature', label: t.collection.tabs.signature },
      { id: 'crystal', label: t.collection.tabs.crystal },
      { id: 'pearl', label: t.collection.tabs.pearl },
    ],
    [t.collection.tabs]
  );

  const filteredBags = useMemo(() => {
    if (selectedCategory === 'all') return BAGS;
    return BAGS.filter((bag) => bag.category === selectedCategory);
  }, [selectedCategory]);

  const toggleHeroPlay = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setHeroVideoPlaying(true);
    } else {
      video.pause();
      setHeroVideoPlaying(false);
    }
  };

  const toggleHeroMute = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setHeroVideoMuted(video.muted);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413] overflow-x-clip">
      {/* Top Bar Contract: Responsive across mobile, tablet, and desktop */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E1D6]">
        <div className="mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="font-display text-[15px] min-[390px]:text-lg lg:text-2xl font-medium tracking-[0.04em] lg:tracking-[0.06em] text-[#141413] whitespace-nowrap shrink-0"
          >
            {BRAND_INFO.name}
          </a>

          {/* Zone 2: 4 Single-line Nav Links (Desktop lg+) */}
          <nav
            aria-label={t.nav.ariaNav}
            className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm text-[#4A4741]"
          >
            <a
              href="#collection"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.collection}
            </a>
            <a
              href="#video"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.video}
            </a>
            <a
              href="#craft"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.craft}
            </a>
            <a
              href="#contacts"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contacts}
            </a>
          </nav>

          {/* Zone 3: Language Switcher (EN, UA, Burger for ES/FR) + Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <LanguageSwitcher
              language={language}
              onChange={setLanguage}
              t={t}
            />

            <a
              href={getTelegramOrderUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#141413] text-[#FAF9F6] px-4 py-2 text-xs sm:text-sm font-medium tracking-wide hover:bg-[#2E2C29] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>{t.nav.order}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Text and film have separate space so the source stays sharp and uncropped. */}
        <section id="top" className="bg-[#11100E] text-[#FAF9F6] pb-7 sm:pb-9">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-9 px-5 pt-10 pb-2 sm:gap-12 sm:px-8 sm:pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:px-12 lg:pt-20">
            <div className="min-w-0 max-w-xl">
              <p className="text-xs sm:text-sm text-[#D6CFC3] tracking-wide">
                {t.hero.kicker}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.2vw,4rem)] font-normal leading-[1.06] tracking-[-0.01em] text-[#FAF9F6] text-balance">
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-[#CFC8BC]">
                {t.hero.subtitle}
              </p>

              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#collection"
                  className="inline-flex items-center justify-center bg-[#FAF9F6] text-[#141413] px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-[#E8E2D7] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {t.hero.ctaPrimary}
                </a>

                <a
                  href={getTelegramOrderUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/35 px-5 py-3.5 text-sm font-medium text-[#FAF9F6] hover:border-white hover:bg-white/5 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.ctaTelegram}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>

              {/* Quiet Contact Strip */}
              <div className="mt-8 pt-5 border-t border-white/15 grid grid-cols-1 min-[390px]:grid-cols-2 gap-4 max-w-lg">
                <div>
                  <p className="text-xs text-[#CFC8BC]">{t.hero.telegramLabel}</p>
                  <a
                    href={BRAND_INFO.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#FAF9F6] hover:underline underline-offset-4"
                  >
                    <span>{BRAND_INFO.telegramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
                <div>
                  <p className="text-xs text-[#CFC8BC]">{t.hero.instagramLabel}</p>
                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#FAF9F6] hover:underline underline-offset-4"
                  >
                    <span>{BRAND_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
            <div className="relative isolate w-full min-w-0 max-w-[864px] justify-self-center overflow-hidden border border-white/15 bg-[#1C1B18] shadow-2xl">
              <video
                ref={heroVideoRef}
                src={BRAND_INFO.heroBackgroundVideoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                width={864}
                height={480}
                aria-label={t.video.videoAria}
                className="block aspect-[9/5] h-auto w-full object-contain"
                onPlay={() => setHeroVideoPlaying(true)}
                onPause={() => setHeroVideoPlaying(false)}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 sm:bottom-4 sm:right-4">
            <button
              type="button"
              onClick={toggleHeroPlay}
              aria-label={heroVideoPlaying ? t.hero.pauseVideoAria : t.hero.playVideoAria}
              className="flex h-10 w-10 items-center justify-center bg-black/50 text-[#FAF9F6] border border-white/25 hover:bg-[#FAF9F6] hover:text-[#141413] transition-colors"
            >
              {heroVideoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleHeroMute}
              aria-label={heroVideoMuted ? t.hero.unmuteVideoAria : t.hero.muteVideoAria}
              className="flex h-10 w-10 items-center justify-center bg-black/50 text-[#FAF9F6] border border-white/25 hover:bg-[#FAF9F6] hover:text-[#141413] transition-colors"
            >
              {heroVideoMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </div>
            </div>
          </div>
          <SectionArrow href="#collection" label={t.nav.collection} dark />
        </section>

        {/* Section 2: Featured Collection Grid */}
        <section
          id="collection"
          className="border-t border-[#E6E1D6] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs tracking-wide text-[#6E6961] tabular-nums">
                  {t.collection.kicker(filteredBags.length)}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-normal text-[#141413]">
                  {t.collection.title}
                </h2>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label={t.collection.filterAria}
                className="flex flex-wrap items-center gap-1.5 bg-[#F1EEE7] p-1 border border-[#E6E1D6]"
              >
                {categoryTabs.map((tab) => {
                  const active = selectedCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(tab.id)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#141413] text-[#FAF9F6]'
                          : 'text-[#4A4741] hover:text-[#141413]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredBags.map((bag) => (
                <BagCard
                  key={bag.id}
                  bag={bag}
                  language={language}
                  t={t}
                  onSelect={setActiveBag}
                />
              ))}
            </div>
            <SectionArrow href="#video" label={t.nav.video} />
          </div>
        </section>

        {/* Section 3: Campaign Video Showcase */}
        <CampaignVideo language={language} t={t} />

        {/* Section 4: Craftsmanship & Direct Ordering */}
        <section id="craft" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-wide text-[#6E6961]">
                {t.craft.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-normal text-[#141413] text-balance">
                {t.craft.title}
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E6E1D6] pt-10">
              {t.craft.steps.map((step) => (
                <div key={step.title}>
                  <h3 className="font-display text-2xl font-medium text-[#141413]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4741]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Contact / Order Block */}
            <SectionArrow href="#contacts" label={t.nav.contacts} />
            <div
              id="contacts"
              className="mt-8 bg-[#F3F1EC] border border-[#E6E1D6] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
            >
              <div className="max-w-xl">
                <p className="text-xs tracking-wide text-[#6E6961]">
                  {t.craft.contactKicker}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-normal text-[#141413] text-balance">
                  {t.craft.contactTitle}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4A4741] leading-relaxed">
                  {t.craft.contactBody}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={getTelegramOrderUrl(language)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#141413] text-[#FAF9F6] px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-[#2E2C29] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.craft.ctaTelegram(BRAND_INFO.telegramHandle)}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#141413] border border-[#CFC9BC] px-6 py-3.5 text-sm font-medium hover:border-[#141413] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.craft.ctaInstagram(BRAND_INFO.instagramHandle)}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>
            <SectionArrow href="#top" label={t.nav.backToTop} up />
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E6E1D6] bg-[#FAF9F6] py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
            <span className="font-display text-xl font-medium tracking-[0.06em] text-[#141413]">
              {BRAND_INFO.name}
            </span>
            <span className="text-xs text-[#6E6961]">
              {t.footer.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4741]">
            <a
              href={BRAND_INFO.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#141413] transition-colors whitespace-nowrap"
            >
              <span>Telegram {BRAND_INFO.telegramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#141413] transition-colors whitespace-nowrap"
            >
              <span>Instagram {BRAND_INFO.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-[#E6E1D6] pt-5 text-xs leading-relaxed text-[#6E6961]">
            <span>{t.footer.creditLabel}</span>
            <a
              href="https://maksymprysiazhnikov.business/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#4A4741] underline underline-offset-4 hover:text-[#141413] transition-colors"
            >
              <span>{language === 'uk' ? 'Максим Присяжніков' : 'Maksym Prysiazhnikov'}</span>
              <ArrowUpRight className="h-3 w-3 shrink-0" />
            </a>
          </div>
        </div>
      </footer>

      {/* Product Detail & Multi-Angle Modal */}
      <BagModal
        bag={activeBag}
        language={language}
        t={t}
        onClose={() => setActiveBag(null)}
      />
    </div>
  );
}
