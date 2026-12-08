import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BRAND_INFO, getTelegramOrderUrl } from '../data/bags';
import { Language, TranslationSchema } from '../i18n/translations';
import { SectionArrow } from './SectionArrow';

interface CampaignVideoProps {
  language: Language;
  t: TranslationSchema;
}

export const CampaignVideo: React.FC<CampaignVideoProps> = ({ language, t }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (video.duration > 0) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="video"
      className="bg-[#141413] text-[#FAF9F6] py-20 sm:py-28 border-y border-[#272623]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Campaign Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-wide text-[#B9B2A6]">
                {t.video.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-normal tracking-tight text-[#FAF9F6] leading-[1.1] text-balance">
                {t.video.title}
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#C8C2B8]">
                {t.video.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#2E2C28] flex flex-wrap items-center gap-4">
              <a
                href={getTelegramOrderUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#FAF9F6] text-[#141413] px-5 py-3 text-sm font-medium hover:bg-[#E8E2D7] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.video.ctaOrder}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#D6D0C6] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
              >
                <span>{t.video.ctaInstagram}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Preserve the source aspect ratio and avoid upscaling the video. */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full mx-auto overflow-hidden bg-[#0D0D0C] border border-[#2C2A26]">
              <video
                ref={videoRef}
                poster={BRAND_INFO.videoPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                width={3840}
                height={2160}
                className="h-full w-full object-contain"
                aria-label={t.video.videoAria}
              >
                <source src={BRAND_INFO.video4kSrc} type={'video/mp4; codecs="hvc1"'} media="(min-width: 1024px)" />
                <source src={BRAND_INFO.videoSrc} type="video/mp4" />
              </video>

              {/* Measured Scrim for Controls */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              {/* Bottom Interactive Controls */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col gap-3">
                <div className="h-0.5 w-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-[#FAF9F6] transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? t.video.pauseAria : t.video.playAria}
                      className="flex h-10 w-10 items-center justify-center bg-black/55 text-white border border-white/20 hover:bg-white hover:text-[#141413] transition-colors"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? t.video.unmuteAria : t.video.muteAria}
                      className="flex h-10 w-10 items-center justify-center bg-black/55 text-white border border-white/20 hover:bg-white hover:text-[#141413] transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <span className="text-xs tracking-wide text-white/85">
                    {t.video.caption}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <SectionArrow href="#craft" label={t.nav.craft} dark />
      </div>
    </section>
  );
};
