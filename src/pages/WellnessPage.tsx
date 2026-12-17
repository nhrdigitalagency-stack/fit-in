import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ClinicShowcase } from '../components/ClinicShowcase';
import { ReadySection } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang, SAUNA_IMAGE_URL, HAMMAM_IMAGE_URL } from '../routes';
import { Dumbbell, Flame, Waves, HeartPulse, Coffee, Users, Clock, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface WellnessPageProps {
  lang: Lang;
}

export const WellnessPage: React.FC<WellnessPageProps> = ({ lang }) => {
  const t = translations[lang];
  const w = t.wellness;
  const seo = t.seo.wellness;
  const [activeCat, setActiveCat] = useState<string>('all');

  const pageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const scheduleGridRef = useRef<HTMLDivElement>(null);

  const icons = [
    <Dumbbell className="w-6 h-6 text-[#FFE18D]" />,
    <Flame className="w-6 h-6 text-[#FFE18D]" />,
    <Waves className="w-6 h-6 text-[#FFE18D]" />,
    <HeartPulse className="w-6 h-6 text-[#FFE18D]" />,
    <Coffee className="w-6 h-6 text-[#FFE18D]" />,
    <Users className="w-6 h-6 text-[#FFE18D]" />,
  ];

  const filteredSessions =
    activeCat === 'all' ? w.sessions : w.sessions.filter((s) => s.cat === activeCat);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [lang]);

  useEffect(() => {
    if (!scheduleGridRef.current) return;
    gsap.fromTo(
      scheduleGridRef.current.children,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeCat, lang]);

  return (
    <div ref={pageRef}>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.wellness}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.wellness, path: PAGE_ROUTES.wellness },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={w.eyebrow}
        title={w.title}
        subtitle={w.subtitle}
        breadcrumbLabel={t.nav.wellness}
        variant="wellness"
      />

      {/* Section 2: 6 Integrated Wellness & Performance Hubs */}
      <section className="py-20 md:py-28 bg-[#001B3A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {w.items.map((item, idx) => (
              <SpotlightCard
                key={idx}
                className="group bg-[#001328] border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      {icons[idx]}
                    </div>
                    <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D] bg-[#C9A24B]/15 border border-[#C9A24B]/30 px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>

                  <h2 className="font-montserrat text-xl font-bold text-white mb-3 uppercase tracking-wide group-hover:text-[#FFE18D] transition-colors">
                    {item.title}
                  </h2>

                  <p className="font-body text-[#B0B0B0] text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-montserrat tracking-widest text-[#C9A24B] uppercase">
                  <span>FIT IN Standard</span>
                  <span>0{idx + 1}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Thermal Spa Sanctuary Visual Feature */}
      <section className="py-16 md:py-24 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {lang === 'fr' ? 'Sanctuaire Thermal Séparé' : 'Separate Thermal Sanctuary'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              {lang === 'fr'
                ? 'Sauna & Hammam d’Exception'
                : 'Exceptional Sauna & Hammam'}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base font-light leading-relaxed mb-6">
              {lang === 'fr'
                ? 'Conçus avec des espaces strictement séparés pour les hommes et les femmes, nos thermes associent chaleur sèche de cèdre et vapeur purifiante pour relâcher chaque tension après l’effort.'
                : 'Designed with strictly separate zones for men and women, our thermal suites combine cedar dry heat and purifying steam to melt tension away after every workout.'}
            </p>
            <Link
              to={PAGE_ROUTES.memberships}
              className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
            >
              <span>{w.coachingCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <SpotlightCard className="rounded-3xl border border-[#C9A24B]/35 bg-[#001B3A] p-2">
              <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
                <img
                  src={SAUNA_IMAGE_URL}
                  alt={lang === 'fr' ? 'Intérieur en bois du sauna FIT IN' : 'Wood-lined interior of the FIT IN sauna'}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
                <img
                  src={HAMMAM_IMAGE_URL}
                  alt={lang === 'fr' ? 'Banquette carrelée du hammam FIT IN' : 'Tiled bench inside the FIT IN steam room'}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 4: FIT IN Clinic (-10% Members) */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <ClinicShowcase lang={lang} />
        </div>
      </section>

      {/* Section 5: Filterable Weekly Disciplines */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
                {w.scheduleEyebrow}
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
                {w.scheduleTitle}
              </h2>
              <p className="font-body text-[#B0B0B0] text-sm sm:text-base font-light">
                {w.scheduleSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {w.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`px-4 py-2.5 rounded-full font-montserrat text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    activeCat === cat.id
                      ? 'bg-[#C9A24B] text-[#0A0A0A] shadow-[0_0_20px_rgba(201,162,75,0.45)]'
                      : 'bg-[#001B3A] text-[#B0B0B0] border border-white/10 neon-gold-outline'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div ref={scheduleGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSessions.map((session, idx) => (
              <SpotlightCard
                key={`${session.name}-${idx}`}
                className="bg-[#001B3A] border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D]">
                      {session.days}
                    </span>
                    <span className="text-[11px] font-body text-white/85 bg-white/5 px-2.5 py-1 rounded-full">
                      {session.level}
                    </span>
                  </div>
                  <h3 className="font-montserrat text-lg font-bold text-white uppercase mb-3">
                    {session.name}
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-body text-[#B0B0B0]">
                  <span className="inline-flex items-center gap-1.5 text-white font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#FFE18D]" />
                    {session.time}
                  </span>
                  <span>{session.coach}</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: 4-Step Performance Journey */}
      <section className="py-20 md:py-24 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].wellnessExtra.journeyEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].wellnessExtra.journeyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {siteSections[lang].wellnessExtra.steps.map((st) => (
              <SpotlightCard
                key={st.num}
                className="bg-[#001328] border border-white/10 rounded-2xl p-6"
              >
                <span className="font-editorial text-4xl font-bold gold-shimmer-text block mb-3">
                  {st.num}
                </span>
                <h3 className="font-montserrat text-base font-bold uppercase text-white mb-2">
                  {st.title}
                </h3>
                <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {st.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>

          {/* Coaching Team Spotlight */}
          <SpotlightCard className="bg-gradient-to-r from-[#002650] to-[#001328] border border-[#C9A24B]/35 rounded-3xl p-7 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="font-montserrat text-xs uppercase tracking-[0.28em] text-[#C9A24B] font-semibold block mb-2">
                  {siteSections[lang].wellnessExtra.coachesEyebrow}
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-3">
                  {siteSections[lang].wellnessExtra.coachesTitle}
                </h3>
                <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed mb-5">
                  {siteSections[lang].wellnessExtra.coachesDesc}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {siteSections[lang].wellnessExtra.coachesPills.map((pill) => (
                    <span
                      key={pill}
                      className="text-xs font-montserrat uppercase tracking-wider text-[#FFE18D] bg-[#C9A24B]/15 border border-[#C9A24B]/30 px-3.5 py-1.5 rounded-full"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                to={PAGE_ROUTES.contact}
                className="shrink-0 inline-flex items-center justify-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
              >
                <span>{lang === 'fr' ? 'Rencontrer un coach' : 'Meet a coach'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </SpotlightCard>
        </div>
      </section>

      <ReadySection lang={lang} />
    </div>
  );
};
