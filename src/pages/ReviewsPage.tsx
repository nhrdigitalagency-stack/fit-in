import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { ReadySection } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang } from '../routes';
import { Star, Quote, Award, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ReviewsPageProps {
  lang: Lang;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ lang }) => {
  const t = translations[lang];
  const r = t.reviews;
  const seo = t.seo.reviews;
  const [filter, setFilter] = useState<'all' | 'coaching' | 'spa' | 'atmosphere'>('all');

  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredReviews =
    filter === 'all' ? r.items : r.items.filter((rev) => rev.category === filter);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, [filter, lang]);

  return (
    <div ref={pageRef}>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.reviews}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.reviews, path: PAGE_ROUTES.reviews },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={r.eyebrow}
        title={r.title}
        subtitle={r.subtitle}
        breadcrumbLabel={t.nav.reviews}
        variant="reviews"
      />

      {/* Section 2: Google Reputation Metrics */}
      <section className="py-12 md:py-16 bg-[#001B3A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {r.metrics.map((metric, idx) => (
            <SpotlightCard
              key={idx}
              className="bg-[#001328] border border-white/10 rounded-2xl p-6 text-center flex flex-col items-center justify-center"
            >
              <Award className="w-6 h-6 text-[#FFE18D] mb-2" />
              <div className="font-montserrat text-2xl sm:text-3xl font-black gold-shimmer-text mb-1">
                {metric.value}
              </div>
              <div className="font-body text-xs sm:text-sm text-[#B0B0B0]">
                {metric.label}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Section 3: Interactive Testimonials Slider */}
      <section className="py-16 md:py-24 bg-[#001328] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <TestimonialsSlider lang={lang} />
        </div>
      </section>

      {/* Section 4: Filterable Verified Member Cards with Portraits */}
      <section className="py-20 md:py-28 bg-[#001B3A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {[
              { id: 'all', label: r.filterAll },
              { id: 'coaching', label: r.filterCoaching },
              { id: 'spa', label: r.filterSpa },
              { id: 'atmosphere', label: r.filterAtmosphere },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`px-4 py-2.5 rounded-full font-montserrat text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#C9A24B] text-[#0A0A0A] shadow-[0_0_20px_rgba(201,162,75,0.45)]'
                    : 'bg-[#001328] text-[#B0B0B0] border border-white/10 neon-gold-outline'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {filteredReviews.map((rev, idx) => (
              <SpotlightCard
                key={`${rev.name}-${idx}`}
                className="bg-[#001328] border border-white/10 rounded-2xl p-7 sm:p-8 flex flex-col justify-between relative shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-1 text-[#FFE18D]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D] bg-[#C9A24B]/15 px-3 py-1 rounded-full border border-[#C9A24B]/30">
                      {rev.highlight}
                    </span>
                  </div>

                  <Quote className="w-8 h-8 text-[#C9A24B]/20 mb-3" />

                  <p className="font-body text-sm sm:text-base text-white/90 font-light leading-relaxed mb-7 italic">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center gap-4">
                  <img
                    src={rev.photo}
                    alt={rev.name}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-full object-cover object-top border-2 border-[#C9A24B]/60 shrink-0"
                  />
                  <div>
                    <div className="font-montserrat text-white font-bold text-sm uppercase">
                      {rev.name}
                    </div>
                    <div className="font-body text-xs text-[#C9A24B]">
                      {rev.role} • {rev.since}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Score Breakdown & Community Events Bridge */}
      <section className="py-20 md:py-24 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].reviewsExtra.breakdownEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-7">
              {siteSections[lang].reviewsExtra.breakdownTitle}
            </h2>
            <div className="space-y-5">
              {siteSections[lang].reviewsExtra.criteria.map((c, idx) => (
                <div key={idx} className="bg-[#001B3A] border border-white/10 rounded-xl p-4">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-montserrat mb-2">
                    <span className="text-white font-semibold">{c.label}</span>
                    <span className="text-[#FFE18D] font-bold">{c.score}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C9A24B] to-[#FFE18D] shadow-[0_0_12px_rgba(255,225,141,0.7)]"
                      style={{ width: `${c.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard className="bg-gradient-to-br from-[#002650] to-[#001B3A] border border-[#C9A24B]/35 rounded-3xl p-7 sm:p-9">
              <h3 className="font-editorial text-3xl font-bold text-white mb-3">
                {siteSections[lang].reviewsExtra.eventsBridgeTitle}
              </h3>
              <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed mb-7">
                {siteSections[lang].reviewsExtra.eventsBridgeDesc}
              </p>
              <Link
                to={PAGE_ROUTES.events}
                className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
              >
                <span>{siteSections[lang].reviewsExtra.eventsBridgeCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Section 6: Invitation Card */}
      <section className="py-16 md:py-24 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {r.ctaTitle}
          </h2>
          <p className="font-body text-[#B0B0B0] text-base font-light max-w-2xl mx-auto mb-8">
            {r.ctaDesc}
          </p>
          <Link
            to={PAGE_ROUTES.contact}
            className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-full neon-gold-btn"
          >
            <span>{r.ctaButton}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <ReadySection lang={lang} />
    </div>
  );
};
