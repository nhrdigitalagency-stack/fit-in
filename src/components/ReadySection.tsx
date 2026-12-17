import React from 'react';
import { Link } from 'react-router-dom';
import { translations } from '../i18n';
import { PAGE_ROUTES, Lang } from '../routes';
import { MessageCircle, ArrowRight } from 'lucide-react';

interface ReadySectionProps {
  lang: Lang;
  hideContactLink?: boolean;
}

export const WHATSAPP_NUMBER = '237682986555';
export const WHATSAPP_MESSAGE_EN = "Hello FIT IN, I'd like to book a free tour of the club.";
export const WHATSAPP_MESSAGE_FR = "Bonjour FIT IN, j'aimerais réserver une visite gratuite du club.";

export const ReadySection: React.FC<ReadySectionProps> = ({ lang, hideContactLink = false }) => {
  const t = translations[lang].ready;
  const message = lang === 'fr' ? WHATSAPP_MESSAGE_FR : WHATSAPP_MESSAGE_EN;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <section className="py-20 md:py-32 bg-[#001328] border-t border-white/10 relative overflow-hidden text-center">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.025] text-[18vw] font-black font-montserrat tracking-tighter text-[#C9A24B]">
        GO FOR IT
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A24B]/10 border border-[#C9A24B]/25 text-xs font-montserrat tracking-widest text-[#C9A24B] uppercase mb-6">
          <span>Golf Bastos • Yaoundé</span>
        </div>

        <h2 className="font-montserrat text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight mb-5">
          {t.title}
        </h2>

        <p className="font-body text-[#B0B0B0] text-base md:text-lg font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white font-montserrat text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-full shadow-[0_0_25px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>{t.ctaWhatsapp}</span>
          </a>

          {!hideContactLink && (
            <Link
              to={PAGE_ROUTES.memberships}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/5 text-white border border-white/20 font-montserrat text-xs uppercase tracking-widest font-semibold px-8 py-4 rounded-full neon-gold-outline"
            >
              <span>{t.ctaContactPage}</span>
              <ArrowRight className="w-4 h-4 text-[#FFE18D]" />
            </Link>
          )}
        </div>

        <p className="font-body text-xs text-[#B0B0B0] mt-7 tracking-wider">
          {t.directContact}
        </p>
      </div>
    </section>
  );
};
