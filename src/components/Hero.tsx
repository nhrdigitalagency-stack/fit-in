import React, { lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { DeferredScene } from './DeferredScene';
import { translations } from '../i18n';
import { PAGE_ROUTES, Lang } from '../routes';
import { ArrowRight, MapPin } from 'lucide-react';

const HeroScene = lazy(() => import('./HeroScene').then((module) => ({ default: module.HeroScene })));

interface HeroProps {
  lang: Lang;
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onBookClick }) => {
  const t = translations[lang].hero;
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[calc(100vh-2rem)] flex items-center pt-28 pb-14 md:pt-32 md:pb-20 overflow-hidden bg-[#001B3A] bg-luxury-grid"
    >
      {/* Giant GO FOR IT Watermark */}
      <div
        aria-hidden="true"
        className="absolute right-[-5%] top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03] text-[20vw] lg:text-[16vw] font-black font-montserrat tracking-tighter text-white z-0"
      >
        {t.slogan}
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column: Text & CTA */}
        <div ref={textRef} className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-montserrat tracking-widest text-[#C9A24B] uppercase mb-5">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{t.badge}</span>
          </div>

          <h1 className="font-montserrat text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-black uppercase tracking-tight text-white leading-[1.08] mb-5">
            {t.title}
          </h1>

          <p className="font-body text-[#B0B0B0] text-base md:text-lg font-light leading-relaxed max-w-2xl mb-8">
            {t.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={onBookClick}
              className="group bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn cursor-pointer flex items-center justify-center gap-3"
            >
              <span>{t.cta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <Link
              to={PAGE_ROUTES.memberships}
              className="px-7 py-4 rounded-full border border-white/25 text-white font-montserrat text-xs uppercase tracking-widest font-semibold text-center neon-gold-outline"
            >
              {t.explore}
            </Link>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 w-full flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-[#B0B0B0] font-montserrat tracking-widest uppercase">
            <div>
              <span className="text-white font-bold block text-base sm:text-lg">6h00 – 22h00</span>
              {t.hoursWeekLabel}
            </div>
            <div className="w-px h-8 bg-white/15" />
            <div>
              <span className="text-white font-bold block text-base sm:text-lg">7h00 – 18h00</span>
              {t.hoursWeekendLabel}
            </div>
            <div className="w-px h-8 bg-white/15 hidden sm:block" />
            <div>
              <span className="text-[#C9A24B] font-bold block text-base sm:text-lg">Golf Bastos</span>
              {t.locationLabel}
            </div>
          </div>
        </div>

        {/* Right Column: Three.js 3D Scene */}
        <div className="lg:col-span-5 h-[320px] sm:h-[400px] lg:h-[520px] relative flex items-center justify-center motion-reduce:hidden">
          <DeferredScene><HeroScene /></DeferredScene>
        </div>
      </div>
    </section>
  );
};
