import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Hero } from '../components/Hero';
import { MembershipComparison } from '../components/MembershipComparison';
import { ClinicShowcase } from '../components/ClinicShowcase';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { ReadySection } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang, CLUB_IMAGE_URL } from '../routes';
import { ArrowRight, Building2, Dumbbell, Sparkles, Star, CheckCircle2, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  lang: Lang;
  onBookClick: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onBookClick }) => {
  const t = translations[lang];
  const seo = t.seo.home;
  const pageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const showcaseImgRef = useRef<HTMLImageElement>(null);

  const pillarIcons = [
    <Building2 className="w-6 h-6 text-[#FFE18D]" />,
    <Dumbbell className="w-6 h-6 text-[#FFE18D]" />,
    <Sparkles className="w-6 h-6 text-[#FFE18D]" />,
    <Star className="w-6 h-6 text-[#FFE18D]" />,
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (statsRef.current) {
        const numberEls = statsRef.current.querySelectorAll<HTMLElement>('[data-stat-value]');
        numberEls.forEach((el) => {
          const target = parseFloat(el.dataset.statValue || '0');
          const decimals = parseInt(el.dataset.statDecimals || '0', 10);
          const suffix = el.dataset.statSuffix || '';
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 85%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
            },
          });
        });
      }

      if (pillarsRef.current) {
        gsap.fromTo(
          pillarsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (showcaseImgRef.current) {
        gsap.fromTo(
          showcaseImgRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: showcaseImgRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [lang]);

  return (
    <div ref={pageRef}>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.home}
        lang={lang}
      />

      {/* Section 1: Hero 3D */}
      <Hero lang={lang} onBookClick={onBookClick} />

      {/* Section 2: Key Figures Banner */}
      <section className="py-12 md:py-16 bg-[#001328] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center mb-8">
            <span className="font-montserrat text-[11px] uppercase tracking-[0.35em] text-[#C9A24B]">
              {t.home.statsLabel}
            </span>
          </div>
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
            {t.home.stats.map((stat, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001B3A]/75 border border-white/10 rounded-2xl p-5 sm:p-6 text-center"
              >
                <div
                  className="font-montserrat text-2xl sm:text-3xl md:text-4xl font-black gold-shimmer-text mb-2"
                  data-stat-value={stat.value}
                  data-stat-decimals={'decimals' in stat ? stat.decimals : 0}
                  data-stat-suffix={stat.suffix}
                >
                  {stat.value}
                  {stat.suffix}
                </div>
                <p className="font-body text-xs sm:text-sm text-[#B0B0B0] leading-snug">
                  {stat.label}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Dedicated Pages Directory (No anchor links — real routes) */}
      <section className="py-20 md:py-28 bg-[#001B3A] relative">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-2xl mb-12 md:mb-16">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {t.home.pillarsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              {t.home.pillarsTitle}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base md:text-lg font-light">
              {t.home.pillarsSubtitle}
            </p>
          </div>

          <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.home.pillars.map((pillar, idx) => (
              <SpotlightCard
                key={pillar.routeKey}
                className="group bg-[#001328] border border-white/10 rounded-2xl flex flex-col justify-between"
              >
                <Link
                  to={PAGE_ROUTES[pillar.routeKey]}
                  className="p-7 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center">
                        {pillarIcons[idx]}
                      </div>
                      <span className="font-montserrat text-sm font-bold text-[#C9A24B]/70 tracking-widest">
                        {pillar.num}
                      </span>
                    </div>
                    <h3 className="font-montserrat text-lg sm:text-xl font-bold uppercase text-white mb-3 group-hover:text-[#FFE18D] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] font-semibold">
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Real Architectural Photo Showcase */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <SpotlightCard className="rounded-2xl border border-[#C9A24B]/35 bg-[#001B3A] p-2 shadow-2xl">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/11]">
                <img
                  ref={showcaseImgRef}
                  src={CLUB_IMAGE_URL}
                  alt={t.building.imageCaption}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001328]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
                  <span className="font-montserrat text-xs uppercase tracking-widest text-[#FFE18D] font-semibold">
                    Golf Bastos • Yaoundé
                  </span>
                  <span className="font-body text-xs text-white/90 bg-[#001B3A]/85 backdrop-blur px-3 py-1 rounded-full border border-[#C9A24B]/35">
                    Coffee Hub & Fitness Club
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <div className="lg:col-span-6">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {t.home.showcaseEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
              {t.home.showcaseTitle}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base leading-relaxed font-light mb-7">
              {t.home.showcaseDesc}
            </p>

            <ul className="space-y-3 mb-8">
              {t.building.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm font-body text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-[#FFE18D] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-white">{feat.title} — </strong>
                    <span className="text-[#B0B0B0] font-light">{feat.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              to={PAGE_ROUTES.building}
              className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
            >
              <span>{t.home.showcaseCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Interactive Membership Tiers & Comparison Table */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10 bg-luxury-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {t.memberships.eyebrow}
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              {t.memberships.title}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed">
              {t.memberships.subtitle}
            </p>
          </div>

          <MembershipComparison lang={lang} showTable />
        </div>
      </section>

      {/* Section 6: FIT IN Clinic (-10% Members) */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <ClinicShowcase lang={lang} />
        </div>
      </section>

      {/* Section 7: Interactive Testimonials Slider with Member Photos */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
                {t.home.featuredReviewEyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {t.reviews.title}
              </h2>
            </div>

            <Link
              to={PAGE_ROUTES.reviews}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white font-montserrat text-xs uppercase tracking-widest font-semibold neon-gold-outline self-start md:self-auto"
            >
              <span>{t.home.featuredReviewCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <TestimonialsSlider lang={lang} />
        </div>
      </section>

      {/* Section 8: Events & Community Preview */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
                {siteSections[lang].homeEventsPreview.eyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
                {siteSections[lang].homeEventsPreview.title}
              </h2>
              <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light">
                {siteSections[lang].homeEventsPreview.subtitle}
              </p>
            </div>
            <Link
              to={PAGE_ROUTES.events}
              className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn self-start md:self-auto shrink-0"
            >
              <span>{siteSections[lang].homeEventsPreview.cta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteSections[lang].eventsPage.items.slice(0, 3).map((ev) => (
              <SpotlightCard
                key={ev.id}
                className="bg-[#001B3A] border border-white/10 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D] mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{ev.cadence}</span>
                  </div>
                  <h3 className="font-montserrat text-lg font-bold text-white uppercase mb-2">
                    {ev.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#C9A24B] font-body mb-3">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{ev.location}</span>
                  </div>
                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed mb-5">
                    {ev.desc}
                  </p>
                </div>
                <Link
                  to={PAGE_ROUTES.events}
                  className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] font-semibold"
                >
                  <span>{ev.access}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Ready CTA */}
      <ReadySection lang={lang} />
    </div>
  );
};
