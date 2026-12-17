import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ReadySection } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang, LOUNGE_IMAGE_URL, MEETING_ROOM_IMAGE_URL } from '../routes';
import { Sparkles, ShieldCheck, Coffee, CheckCircle2, Calendar, ArrowRight, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExperiencePageProps {
  lang: Lang;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ lang }) => {
  const t = translations[lang];
  const e = t.experience;
  const seo = t.seo.experience;
  const pageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const icons = [
    <ShieldCheck className="w-6 h-6 text-[#FFE18D]" />,
    <Sparkles className="w-6 h-6 text-[#FFE18D]" />,
    <Coffee className="w-6 h-6 text-[#FFE18D]" />,
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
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

      if (timelineRef.current) {
        gsap.fromTo(
          timelineRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 84%',
              once: true,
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
        path={PAGE_ROUTES.experience}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.experience, path: PAGE_ROUTES.experience },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={e.eyebrow}
        title={e.title}
        subtitle={e.subtitle}
        breadcrumbLabel={t.nav.experience}
        variant="experience"
      />

      {/* Section 2: Signature Standards */}
      <section className="py-20 md:py-28 bg-[#001B3A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {e.standards.map((item, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-gradient-to-br from-[#002855] to-[#001328] border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-montserrat tracking-widest text-[#FFE18D] uppercase font-semibold">
                      {item.tag}
                    </span>
                    <div className="w-11 h-11 rounded-full bg-[#C9A24B]/15 flex items-center justify-center">
                      {icons[idx]}
                    </div>
                  </div>
                  <h2 className="font-montserrat text-xl sm:text-2xl font-bold text-white uppercase mb-4">
                    {item.title}
                  </h2>
                </div>
                <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {item.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Daily Executive Lifestyle & Coffee Hub */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {e.lifestyleEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              {e.lifestyleTitle}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base font-light leading-relaxed mb-7">
              {e.lifestyleDesc}
            </p>
            <ul className="space-y-3.5 mb-8">
              {e.lifestylePoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base font-body text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-[#FFE18D] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              to={PAGE_ROUTES.memberships}
              className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
            >
              <span>{e.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <SpotlightCard className="rounded-3xl border border-[#C9A24B]/35 bg-[#001B3A] p-2 shadow-2xl">
              <div className="grid grid-cols-2 gap-2 overflow-hidden rounded-2xl">
                <img
                  src={LOUNGE_IMAGE_URL}
                  alt={lang === 'fr' ? 'Fauteuils autour des tables du salon FIT IN' : 'Armchairs around the tables in the FIT IN lounge'}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
                <img
                  src={MEETING_ROOM_IMAGE_URL}
                  alt={lang === 'fr' ? 'Grande table de la salle de réunion FIT IN' : 'Large table in the FIT IN meeting room'}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 4: A Day in the Life at FIT IN */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].experienceExtra.timelineEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].experienceExtra.timelineTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteSections[lang].experienceExtra.daySteps.map((step, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001328] border border-white/10 rounded-2xl p-6"
              >
                <div className="inline-flex items-center gap-2 text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] mb-3">
                  <Clock className="w-4 h-4" />
                  <span>{step.time}</span>
                </div>
                <h3 className="font-montserrat text-base font-bold text-white uppercase mb-2">
                  {step.title}
                </h3>
                <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {step.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Club Highlights & VIP Events */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {e.timelineEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {e.timelineTitle}
            </h2>
          </div>

          <div ref={timelineRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {e.events.map((ev, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001328] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{ev.quarter}</span>
                  </div>
                  <h3 className="font-montserrat text-xl font-bold text-white uppercase mb-3">
                    {ev.title}
                  </h3>
                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                    {ev.desc}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <ReadySection lang={lang} />
    </div>
  );
};
