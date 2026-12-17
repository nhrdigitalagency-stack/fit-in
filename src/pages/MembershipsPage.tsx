import React from 'react';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { MembershipComparison } from '../components/MembershipComparison';
import { ClinicShowcase } from '../components/ClinicShowcase';
import { ReadySection } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang } from '../routes';

interface MembershipsPageProps {
  lang: Lang;
}

export const MembershipsPage: React.FC<MembershipsPageProps> = ({ lang }) => {
  const t = translations[lang];
  const m = t.memberships;
  const seo = t.seo.memberships;

  return (
    <div>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.memberships}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.memberships, path: PAGE_ROUTES.memberships },
        ]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={m.eyebrow}
        title={m.title}
        subtitle={m.subtitle}
        breadcrumbLabel={t.nav.memberships}
        variant="experience"
      />

      {/* Section 2: Interactive Tiers, Duration Switcher & Comparison Matrix */}
      <section className="py-20 md:py-28 bg-[#001B3A] bg-luxury-grid">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <MembershipComparison lang={lang} showTable />
        </div>
      </section>

      {/* Section 3: FIT IN Clinic & -10% Member Benefits */}
      <section className="py-20 md:py-28 bg-[#001328] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <ClinicShowcase lang={lang} />
        </div>
      </section>

      {/* Section 4: All-Inclusive Savings Breakdown & Practical FAQ */}
      <section className="py-20 md:py-28 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].membershipsExtra.savingsEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].membershipsExtra.savingsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {siteSections[lang].membershipsExtra.savingsCards.map((card, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001328] border border-white/10 rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-montserrat uppercase tracking-widest text-[#FFE18D] bg-[#C9A24B]/15 border border-[#C9A24B]/30 px-3 py-1 rounded-full inline-block mb-4">
                    {card.saving}
                  </span>
                  <h3 className="font-montserrat text-lg font-bold uppercase text-white mb-2">
                    {card.plan}
                  </h3>
                  <div className="font-editorial text-3xl font-bold gold-shimmer-text mb-3">
                    {card.price}
                  </div>
                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                    {card.detail}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white text-center mb-8">
              {siteSections[lang].membershipsExtra.faqTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {siteSections[lang].membershipsExtra.faqs.map((faq, idx) => (
                <SpotlightCard
                  key={idx}
                  className="bg-[#001328] border border-white/10 rounded-2xl p-6"
                >
                  <h4 className="font-montserrat text-sm font-bold text-white mb-2">
                    {faq.q}
                  </h4>
                  <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                    {faq.a}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Ready CTA */}
      <ReadySection lang={lang} />
    </div>
  );
};
