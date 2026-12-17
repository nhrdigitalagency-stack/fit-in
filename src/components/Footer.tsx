import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { translations } from '../i18n';
import { PAGE_ROUTES, Lang } from '../routes';
import { MapPin, Phone, Mail, Instagram, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = translations[lang].footer;
  const nav = translations[lang].nav;

  const links = [
    { label: nav.home, to: PAGE_ROUTES.home },
    { label: nav.building, to: PAGE_ROUTES.building },
    { label: nav.wellness, to: PAGE_ROUTES.wellness },
    { label: nav.memberships, to: PAGE_ROUTES.memberships },
    { label: nav.events, to: PAGE_ROUTES.events },
    { label: nav.experience, to: PAGE_ROUTES.experience },
    { label: nav.reviews, to: PAGE_ROUTES.reviews },
    { label: nav.contact, to: PAGE_ROUTES.contact },
  ];

  return (
    <footer className="bg-[#000d1a] text-white pt-16 md:pt-20 pb-10 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-14">
        {/* Col 1: Logo & Slogan */}
        <div className="flex flex-col items-start">
          <Link to={PAGE_ROUTES.home} className="mb-4 focus:outline-none focus:ring-2 focus:ring-[#C9A24B] rounded-lg">
            <Logo size="lg" />
          </Link>
          <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed mb-5">
            {t.tagline}
          </p>
          <div className="font-montserrat text-xs tracking-[0.4em] text-[#C9A24B] uppercase font-bold">
            GO FOR IT
          </div>
        </div>

        {/* Col 2: Navigation Pages */}
        <div>
          <h4 className="font-montserrat text-sm font-bold uppercase tracking-widest text-white mb-5">
            {t.navTitle}
          </h4>
          <ul className="space-y-2.5 font-body text-sm text-[#B0B0B0]">
            {links.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1.5 hover:text-[#C9A24B] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Location & Hours */}
        <div>
          <h4 className="font-montserrat text-sm font-bold uppercase tracking-widest text-white mb-5">
            {lang === 'fr' ? 'Localisation & Horaires' : 'Location & Hours'}
          </h4>
          <div className="flex items-start gap-3 mb-4 font-body text-sm text-[#B0B0B0]">
            <MapPin className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
            <span>{t.address}</span>
          </div>
          <div className="space-y-1.5 font-body text-sm text-[#B0B0B0] mb-4">
            <p>{t.hoursWeek}</p>
            <p>{t.hoursWeekend}</p>
          </div>
          <div className="flex items-center gap-3 font-body text-sm text-[#B0B0B0]">
            <Phone className="w-4 h-4 text-[#C9A24B] shrink-0" />
            <a href="tel:+237682986555" className="hover:text-white transition-colors">
              +237 682 98 65 55
            </a>
          </div>
        </div>

        {/* Col 4: Contact & Social */}
        <div>
          <h4 className="font-montserrat text-sm font-bold uppercase tracking-widest text-white mb-5">
            {lang === 'fr' ? 'Contact & Réseaux' : 'Contact & Social'}
          </h4>
          <div className="flex items-center gap-3 font-body text-sm text-[#B0B0B0] mb-6">
            <Mail className="w-4 h-4 text-[#C9A24B] shrink-0" />
            <a href="mailto:info@fitininternational.com" className="hover:text-white transition-colors break-all">
              info@fitininternational.com
            </a>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <a
              href="https://instagram.com/fitinwellness"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#C9A24B] hover:text-[#0A0A0A] transition-colors"
              aria-label="Instagram FIT IN Wellness"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
          <p className="font-body text-xs text-[#B0B0B0] font-light">
            {t.brandBook}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B0B0B0] font-body text-center sm:text-left">
        <p>{t.rights}</p>
        <div className="flex items-center gap-4 sm:gap-6 font-montserrat tracking-widest uppercase text-[10px]">
          <span>Golf Bastos</span>
          <span>•</span>
          <span>Yaoundé</span>
          <span>•</span>
          <span>Cameroun</span>
        </div>
      </div>
    </footer>
  );
};
