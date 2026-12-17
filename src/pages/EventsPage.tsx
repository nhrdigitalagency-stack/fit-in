import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ReadySection, WHATSAPP_NUMBER } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang, CLUB_IMAGE_URL, SPA_IMAGE_URL } from '../routes';
import { Calendar, MapPin, Sparkles, ArrowRight, CheckCircle2, Users, MessageCircle } from 'lucide-react';

interface EventsPageProps {
  lang: Lang;
}

export const EventsPage: React.FC<EventsPageProps> = ({ lang }) => {
  const t = translations[lang];
  const ev = siteSections[lang].eventsPage;
  const seo = t.seo.events;
  const [activeCat, setActiveCat] = useState<string>('all');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredEvents =
    activeCat === 'all' ? ev.items : ev.items.filter((item) => item.category === activeCat);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [activeCat, lang]);

  const handleRsvp = (eventTitle: string) => {
    const msg =
      lang === 'fr'
        ? `Bonjour FIT IN International, je souhaite réserver ma place pour l'événement : ${eventTitle}.`
        : `Hello FIT IN International, I would like to RSVP for the event: ${eventTitle}.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.events}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: ev.breadcrumb, path: PAGE_ROUTES.events },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={ev.eyebrow}
        title={ev.title}
        subtitle={ev.subtitle}
        breadcrumbLabel={ev.breadcrumb}
        variant="events"
      />

      {/* Section 2: Featured Event Spotlight */}
      <section className="py-16 md:py-24 bg-[#001B3A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <SpotlightCard className="bg-gradient-to-br from-[#002650] via-[#001936] to-[#001126] border border-[#C9A24B]/45 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#C9A24B]/35">
                  <img
                    src={CLUB_IMAGE_URL}
                    alt={ev.featuredTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001126] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-[#C9A24B] text-[#0A0A0A] px-3.5 py-1.5 rounded-full font-montserrat text-[11px] font-extrabold uppercase tracking-wider shadow-[0_0_20px_rgba(255,225,141,0.6)]">
                      <Sparkles className="w-3.5 h-3.5" />
                      {ev.featuredBadge}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-4 text-xs font-montserrat uppercase tracking-widest text-[#FFE18D] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {ev.featuredDate}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                  {ev.featuredTitle}
                </h2>

                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-body text-[#C9A24B] mb-5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>{ev.featuredLocation}</span>
                </div>

                <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed mb-6">
                  {ev.featuredDesc}
                </p>

                <div className="inline-flex items-center gap-2 bg-[#C9A24B]/15 border border-[#C9A24B]/35 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-body text-[#FFE18D] mb-7">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{ev.featuredPerk}</span>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => handleRsvp(ev.featuredTitle)}
                    className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{ev.featuredCta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Section 3: Interactive Filterable Events Grid */}
      <section className="py-20 md:py-28 bg-[#001328]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {ev.filterTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {ev.categories.map((cat) => (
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

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredEvents.map((item) => (
              <SpotlightCard
                key={item.id}
                className="bg-[#001B3A] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D]">
                      {item.cadence}
                    </span>
                    <span className="text-[10px] font-montserrat uppercase tracking-wider text-[#C9A24B] bg-[#C9A24B]/15 border border-[#C9A24B]/30 px-2.5 py-1 rounded-full">
                      {item.access}
                    </span>
                  </div>

                  <h3 className="font-montserrat text-xl font-bold text-white uppercase mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-[#C9A24B] font-body mb-4">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{item.location}</span>
                  </div>

                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleRsvp(item.title)}
                    className="w-full py-3 px-5 rounded-full border border-white/20 text-white font-montserrat text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 neon-gold-outline cursor-pointer"
                  >
                    <span>{ev.rsvpBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Corporate & Embassies Privatization */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {ev.corporateEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
              {ev.corporateTitle}
            </h2>
            <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed mb-7">
              {ev.corporateDesc}
            </p>
            <ul className="space-y-3.5 mb-8">
              {ev.corporateHighlights.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base font-body text-white/90">
                  <CheckCircle2 className="w-5 h-5 text-[#FFE18D] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              to={PAGE_ROUTES.contact}
              className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
            >
              <span>{ev.corporateCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <SpotlightCard className="rounded-3xl border border-[#C9A24B]/35 bg-[#001328] p-2">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
                <img
                  src={SPA_IMAGE_URL}
                  alt={ev.corporateTitle}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001126]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <span className="font-montserrat text-xs uppercase tracking-widest text-[#FFE18D]">
                    FIT IN Corporate & Diplomatic Retreats
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 5: Ready CTA */}
      <ReadySection lang={lang} />
    </div>
  );
};
