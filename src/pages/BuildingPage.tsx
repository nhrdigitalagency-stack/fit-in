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
import { PAGE_ROUTES, Lang, CLUB_IMAGE_URL } from '../routes';
import { Building2, ShieldCheck, Sparkles, Layers, MapPin, ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BuildingPageProps {
  lang: Lang;
}

export const BuildingPage: React.FC<BuildingPageProps> = ({ lang }) => {
  const t = translations[lang];
  const b = t.building;
  const seo = t.seo.building;
  const pageRef = useRef<HTMLDivElement>(null);
  const floorsRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  const featureIcons = [
    <Building2 className="w-5 h-5 text-[#FFE18D]" />,
    <Sparkles className="w-5 h-5 text-[#FFE18D]" />,
    <ShieldCheck className="w-5 h-5 text-[#FFE18D]" />,
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (floorsRef.current) {
        gsap.fromTo(
          floorsRef.current.children,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: floorsRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: photoRef.current,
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
        path={PAGE_ROUTES.building}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.building, path: PAGE_ROUTES.building },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={b.eyebrow}
        title={b.title}
        subtitle={b.subtitle}
        breadcrumbLabel={t.nav.building}
        variant="building"
      />

      {/* Section 2: Architecture & Real Facade Photo */}
      <section className="py-20 md:py-28 bg-[#001B3A] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              {b.subtitle}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base leading-relaxed font-light mb-8">
              {b.description}
            </p>

            <div className="space-y-4 border-t border-white/10 pt-6">
              {b.features.map((feat, idx) => (
                <SpotlightCard
                  key={idx}
                  className="flex items-start gap-4 bg-[#001328]/80 border border-white/10 rounded-xl p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                    {featureIcons[idx]}
                  </div>
                  <div>
                    <h3 className="font-montserrat text-sm font-bold uppercase text-white mb-1">
                      {feat.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#B0B0B0] font-light">
                      {feat.desc}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <SpotlightCard className="rounded-3xl border border-[#C9A24B]/40 bg-[#001328] p-2 shadow-2xl">
              <figure className="relative rounded-2xl overflow-hidden aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/4.6]">
                <img
                  ref={photoRef}
                  src={CLUB_IMAGE_URL}
                  alt={b.imageCaption}
                  className="w-full h-[112%] -mt-[6%] object-cover object-center"
                />
                <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#000d1a] via-[#000d1a]/80 to-transparent p-5 sm:p-6">
                  <span className="font-montserrat text-xs uppercase tracking-widest text-[#FFE18D] block mb-1">
                    FIT IN International
                  </span>
                  <span className="font-body text-xs sm:text-sm text-white/90">
                    {b.imageCaption}
                  </span>
                </figcaption>
              </figure>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 3: Floor-by-Floor Guide */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-2xl mb-14">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {b.floorsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              {b.floorsTitle}
            </h2>
            <p className="font-body text-[#B0B0B0] text-base font-light">
              {b.floorsSubtitle}
            </p>
          </div>

          <div ref={floorsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {b.floors.map((floor, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001B3A] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] font-semibold mb-4">
                    <Layers className="w-4 h-4 shrink-0" />
                    <span>{floor.level}</span>
                  </div>
                  <h3 className="font-montserrat text-xl font-bold text-white uppercase mb-3 leading-snug">
                    {floor.name}
                  </h3>
                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed mb-6">
                    {floor.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-white/10 pt-5">
                  {floor.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-center gap-2.5 text-xs sm:text-sm font-body text-white/90">
                      <Check className="w-4 h-4 text-[#FFE18D] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Architectural Engineering Specs */}
      <section className="py-20 md:py-24 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].buildingExtra.specsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].buildingExtra.specsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteSections[lang].buildingExtra.specs.map((spec, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001328] border border-white/10 rounded-2xl p-6"
              >
                <span className="font-montserrat text-xs font-bold text-[#C9A24B] tracking-widest block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="font-montserrat text-base font-bold uppercase text-white mb-2">
                  {spec.title}
                </h3>
                <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {spec.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Club Gallery */}
      <section className="py-20 md:py-24 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="max-w-2xl mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].buildingExtra.galleryEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].buildingExtra.galleryTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {siteSections[lang].buildingExtra.gallery.map((gal, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001B3A] border border-white/10 rounded-2xl overflow-hidden group"
              >
                <Link to={PAGE_ROUTES[gal.route]} className="block">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={gal.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001126] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-6 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-montserrat text-[11px] uppercase tracking-widest text-[#C9A24B] block mb-1">
                        {gal.subtitle}
                      </span>
                      <h3 className="font-montserrat text-lg font-bold text-white uppercase group-hover:text-[#FFE18D] transition-colors">
                        {gal.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-[#FFE18D] shrink-0 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Strategic Golf Bastos Location */}
      <section className="py-16 md:py-24 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-12">
          <SpotlightCard className="bg-gradient-to-br from-[#002855] to-[#001328] border border-[#C9A24B]/35 rounded-3xl p-7 sm:p-10 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] mb-3">
                <MapPin className="w-4 h-4" />
                <span>{b.locationEyebrow}</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-3">
                {b.locationTitle}
              </h2>
              <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed">
                {b.locationDesc}
              </p>
            </div>

            <Link
              to={PAGE_ROUTES.contact}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
            >
              <span>{b.locationCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </SpotlightCard>
        </div>
      </section>

      <ReadySection lang={lang} />
    </div>
  );
};
