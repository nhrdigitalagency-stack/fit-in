import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Syringe, Pill, Smile, ArrowRight, BadgePercent } from 'lucide-react';
import { translations } from '../i18n';
import { PAGE_ROUTES, Lang, CLINIC_IMAGE_URL } from '../routes';
import { SpotlightCard } from './SpotlightCard';

interface ClinicShowcaseProps {
  lang: Lang;
}

export const ClinicShowcase: React.FC<ClinicShowcaseProps> = ({ lang }) => {
  const m = translations[lang].memberships;
  const icons = [
    <Syringe className="w-5 h-5 text-[#FFE18D]" />,
    <Pill className="w-5 h-5 text-[#FFE18D]" />,
    <Smile className="w-5 h-5 text-[#FFE18D]" />,
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Image with Gold Neon Frame */}
      <div className="lg:col-span-6">
        <SpotlightCard className="rounded-3xl border border-[#C9A24B]/40 bg-[#001328] p-2 shadow-2xl">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/11]">
            <img
              src={CLINIC_IMAGE_URL}
              alt={m.clinicTitle}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#001126] via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 bg-[#C9A24B] text-[#0A0A0A] px-4 py-1.5 rounded-full font-montserrat text-[11px] font-extrabold uppercase tracking-wider shadow-[0_0_24px_rgba(255,225,141,0.65)]">
                <BadgePercent className="w-4 h-4" />
                {m.clinicBadge}
              </span>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Right Content */}
      <div className="lg:col-span-6">
        <span className="inline-flex items-center gap-2 font-montserrat text-xs uppercase tracking-[0.28em] text-[#C9A24B] font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{m.clinicEyebrow}</span>
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
          {m.clinicTitle}
        </h2>
        <p className="font-body text-sm sm:text-base text-[#B0B0B0] font-light leading-relaxed mb-7">
          {m.clinicSubtitle}
        </p>

        <div className="space-y-4 mb-8">
          {m.clinicServices.map((srv, idx) => (
            <SpotlightCard
              key={idx}
              className="bg-[#001328] border border-white/10 rounded-2xl p-4 sm:p-5 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                {icons[idx]}
              </div>
              <div>
                <span className="font-montserrat text-[10px] uppercase tracking-widest text-[#C9A24B] block mb-0.5">
                  {srv.tag}
                </span>
                <h3 className="font-montserrat text-sm sm:text-base font-bold text-white uppercase mb-1">
                  {srv.title}
                </h3>
                <p className="font-body text-xs sm:text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <Link
          to={PAGE_ROUTES.contact}
          className="inline-flex items-center gap-3 bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-7 py-4 rounded-full neon-gold-btn"
        >
          <span>{m.clinicCta}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
