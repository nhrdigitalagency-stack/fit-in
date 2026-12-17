import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Check, Sparkles, ArrowRight, Snowflake, Percent, Users, ShieldCheck } from 'lucide-react';
import { translations } from '../i18n';
import { Lang } from '../routes';
import { WHATSAPP_NUMBER } from './ReadySection';
import { SpotlightCard } from './SpotlightCard';

interface MembershipComparisonProps {
  lang: Lang;
  showTable?: boolean;
}

export const MembershipComparison: React.FC<MembershipComparisonProps> = ({
  lang,
  showTable = true,
}) => {
  const m = translations[lang].memberships;
  const [selectedDuration, setSelectedDuration] = useState<'monthly' | 'biannual' | 'annual'>('monthly');
  const priceRef = useRef<HTMLDivElement>(null);

  const activeDurationObj =
    m.durations.find((d) => d.id === selectedDuration) ?? m.durations[0];

  useEffect(() => {
    if (!priceRef.current) return;
    gsap.fromTo(
      priceRef.current,
      { scale: 0.94, opacity: 0.5 },
      { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
  }, [selectedDuration, lang]);

  const handlePlanSelect = (tierName: string, priceLabel: string) => {
    const msg =
      lang === 'fr'
        ? `Bonjour FIT IN International, je souhaite activer ou visiter la formule ${tierName} (${priceLabel}).`
        : `Hello FIT IN International, I would like to book a tour or activate the ${tierName} plan (${priceLabel}).`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const perkIcons = [
    <Snowflake className="w-5 h-5 text-[#FFE18D]" />,
    <Percent className="w-5 h-5 text-[#FFE18D]" />,
    <Users className="w-5 h-5 text-[#FFE18D]" />,
    <ShieldCheck className="w-5 h-5 text-[#FFE18D]" />,
  ];

  return (
    <div className="space-y-14">
      {/* Included Ecosystem Pill Bar */}
      <div className="bg-[#001328]/80 border border-[#C9A24B]/25 rounded-2xl p-5 sm:p-6">
        <div className="text-center font-montserrat text-xs uppercase tracking-[0.25em] text-[#C9A24B] mb-4 font-semibold">
          {m.pillarsIncludedTitle}
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {m.pillarsIncluded.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center gap-2.5 bg-[#001B3A] border border-white/10 hover:border-[#FFE18D]/60 rounded-xl px-4 py-3 text-xs sm:text-sm font-body text-white transition-all hover:shadow-[0_0_20px_rgba(201,162,75,0.22)]"
            >
              <span className="w-5 h-5 rounded-full bg-[#C9A24B]/20 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5 text-[#FFE18D]" />
              </span>
              <span className="font-medium text-center">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Duration Selector for All-Inclusive Premium */}
      <div className="flex flex-col items-center text-center gap-4">
        <span className="font-montserrat text-xs uppercase tracking-[0.2em] text-[#B0B0B0]">
          {m.durationLabel}
        </span>
        <div className="inline-flex flex-wrap justify-center gap-2.5 p-2 rounded-2xl sm:rounded-full bg-[#001328] border border-white/15">
          {m.durations.map((dur) => {
            const active = dur.id === selectedDuration;
            return (
              <button
                key={dur.id}
                type="button"
                onClick={() => setSelectedDuration(dur.id as typeof selectedDuration)}
                className={`px-5 py-2.5 rounded-full font-montserrat text-xs uppercase tracking-wider font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-[#C9A24B] text-[#0A0A0A] shadow-[0_0_24px_rgba(201,162,75,0.55)]'
                    : 'text-[#B0B0B0] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{dur.label}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    active ? 'bg-[#001B3A] text-[#FFE18D]' : 'bg-[#C9A24B]/15 text-[#C9A24B]'
                  }`}
                >
                  {dur.badge}
                </span>
              </button>
            );
          })}
        </div>
        <p className="font-body text-xs text-[#C9A24B] tracking-wide">
          {m.registrationNote}
        </p>
      </div>

      {/* 3-Tier Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
        {m.tiers.map((tier) => {
          const isPremium = tier.featured;
          const displayPrice = isPremium ? activeDurationObj.price : tier.price;
          const displayPeriod = isPremium ? activeDurationObj.period : tier.period;

          return (
            <SpotlightCard
              key={tier.id}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between ${
                isPremium
                  ? 'bg-gradient-to-b from-[#002855] via-[#001B3A] to-[#001126] border-2 border-[#C9A24B] shadow-[0_0_45px_rgba(201,162,75,0.22)] lg:-translate-y-2'
                  : 'bg-[#001328] border border-white/15'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-montserrat uppercase tracking-widest font-bold px-3.5 py-1 rounded-full ${
                      isPremium
                        ? 'bg-[#C9A24B] text-[#0A0A0A] shadow-[0_0_15px_rgba(255,225,141,0.5)]'
                        : 'bg-white/5 text-[#C9A24B] border border-white/10'
                    }`}
                  >
                    {isPremium && <Sparkles className="w-3 h-3" />}
                    {tier.badge}
                  </span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-4">
                  {tier.name}
                </h3>

                <div ref={isPremium ? priceRef : undefined} className="mb-2">
                  <div className="font-editorial text-4xl sm:text-5xl font-bold gold-shimmer-text leading-none">
                    {displayPrice}
                  </div>
                  <div className="font-montserrat text-[11px] tracking-[0.22em] text-[#B0B0B0] uppercase mt-2">
                    {displayPeriod}
                  </div>
                </div>

                <p className="font-body text-xs text-[#C9A24B] mb-6 pb-5 border-b border-white/10">
                  {tier.registration}
                </p>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-sm font-body text-white/90">
                      <Check className="w-4 h-4 text-[#FFE18D] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handlePlanSelect(tier.name, `${displayPrice} ${displayPeriod}`)}
                className={`w-full py-4 px-6 rounded-full font-montserrat text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer ${
                  isPremium
                    ? 'bg-[#C9A24B] text-[#0A0A0A] neon-gold-btn'
                    : 'bg-white/5 text-white border border-white/20 neon-gold-outline'
                }`}
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </SpotlightCard>
          );
        })}
      </div>

      {/* 4 Luxury Perks Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {m.perksBar.map((perk, idx) => (
          <SpotlightCard
            key={idx}
            className="bg-[#001328] border border-white/10 rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
              {perkIcons[idx]}
            </div>
            <div>
              <h4 className="font-montserrat text-xs font-bold uppercase tracking-wider text-white mb-1">
                {perk.title}
              </h4>
              <p className="font-body text-xs text-[#B0B0B0] leading-relaxed">
                {perk.desc}
              </p>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* Interactive Comparison Matrix Table */}
      {showTable && (
        <div className="pt-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-white mb-2">
              {m.tableTitle}
            </h3>
            <p className="font-body text-sm text-[#B0B0B0] font-light">
              {m.tableSubtitle}
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#C9A24B]/30 bg-[#001328]/90 shadow-2xl">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 bg-[#001B3A]">
                  {m.tableHeaders.map((header, idx) => (
                    <th
                      key={idx}
                      className={`py-4 px-5 font-montserrat text-xs uppercase tracking-wider ${
                        idx === 2
                          ? 'text-[#FFE18D] bg-[#C9A24B]/10 border-x border-[#C9A24B]/25'
                          : 'text-white'
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-body text-sm">
                {m.tableRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="transition-colors duration-200 hover:bg-[#C9A24B]/10 group"
                  >
                    <td className="py-4 px-5 font-medium text-white/90 group-hover:text-[#FFE18D] transition-colors">
                      {row.label}
                    </td>
                    <td className="py-4 px-5 text-[#B0B0B0]">{row.classes}</td>
                    <td className="py-4 px-5 font-semibold text-[#FFE18D] bg-[#C9A24B]/5 border-x border-[#C9A24B]/20">
                      {row.premium}
                    </td>
                    <td className="py-4 px-5 text-[#B0B0B0]">{row.wellness}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
