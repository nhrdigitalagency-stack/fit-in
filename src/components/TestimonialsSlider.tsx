import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Star, Quote, ChevronLeft, ChevronRight, BadgeCheck } from 'lucide-react';
import { translations } from '../i18n';
import { Lang } from '../routes';
import { SpotlightCard } from './SpotlightCard';

interface TestimonialsSliderProps {
  lang: Lang;
}

export const TestimonialsSlider: React.FC<TestimonialsSliderProps> = ({ lang }) => {
  const r = translations[lang].reviews;
  const items = r.items;
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const slideContentRef = useRef<HTMLDivElement>(null);

  const current = items[activeIdx];

  const goTo = (index: number) => {
    const next = (index + items.length) % items.length;
    setActiveIdx(next);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % items.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, items.length]);

  useEffect(() => {
    if (!slideContentRef.current) return;
    gsap.fromTo(
      slideContentRef.current,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [activeIdx, lang]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
      aria-roledescription="carousel"
      aria-label={r.title}
    >
      <SpotlightCard className="bg-gradient-to-br from-[#002147] via-[#001733] to-[#001024] border border-[#C9A24B]/30 rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
        <div ref={slideContentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Member Portrait Photo */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[340px] aspect-[4/4.4] rounded-2xl overflow-hidden border-2 border-[#C9A24B]/45 shadow-[0_0_35px_rgba(201,162,75,0.2)] group">
              <img
                src={current.photo}
                alt={`${current.name} — ${current.role}`}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001126] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-[#001B3A]/90 backdrop-blur-md border border-[#C9A24B]/40 px-3 py-1.5 rounded-full text-[11px] font-montserrat uppercase tracking-wider text-[#FFE18D]">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#C9A24B]" />
                  {current.since}
                </span>
              </div>
            </div>
          </div>

          {/* Quote & Star Rating */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-1.5 text-[#FFE18D]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(201,162,75,0.5)]" />
                  ))}
                  <span className="ml-2 font-montserrat text-xs font-bold tracking-widest text-[#C9A24B]">
                    5.0 / 5
                  </span>
                </div>
                <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D] bg-[#C9A24B]/15 border border-[#C9A24B]/35 px-3.5 py-1.5 rounded-full">
                  {current.highlight}
                </span>
              </div>

              <Quote className="w-10 h-10 text-[#C9A24B]/30 mb-4" />

              <blockquote className="font-editorial italic text-2xl sm:text-3xl md:text-[2rem] text-white leading-snug mb-8">
                "{current.text}"
              </blockquote>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="font-montserrat text-base sm:text-lg font-extrabold uppercase tracking-wider text-white">
                  {current.name}
                </div>
                <div className="font-body text-xs sm:text-sm text-[#C9A24B]">
                  {current.role}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => goTo(activeIdx - 1)}
                  aria-label={lang === 'fr' ? 'Avis précédent' : 'Previous testimonial'}
                  className="w-11 h-11 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white neon-gold-outline cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIdx + 1)}
                  aria-label={lang === 'fr' ? 'Avis suivant' : 'Next testimonial'}
                  className="w-11 h-11 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white neon-gold-outline cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Member Thumbnails Strip */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {items.map((member, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={member.name}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`flex items-center gap-2.5 pr-4 pl-1.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C9A24B]/20 border-[#FFE18D] shadow-[0_0_20px_rgba(201,162,75,0.35)] text-white'
                      : 'bg-white/5 border-white/10 text-[#B0B0B0] hover:border-[#C9A24B]/50 hover:text-white'
                  }`}
                >
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-8 h-8 rounded-full object-cover object-top border border-[#C9A24B]/50"
                  />
                  <span className="font-montserrat text-[11px] font-bold uppercase tracking-wider">
                    {member.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => goTo(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx ? 'w-8 bg-[#FFE18D] shadow-[0_0_10px_rgba(255,225,141,0.8)]' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
};
