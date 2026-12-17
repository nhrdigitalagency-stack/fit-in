import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { Logo } from './Logo';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';
import { translations } from '../i18n';
import { PAGE_ROUTES, Lang } from '../routes';

interface HeaderProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, setLang, onBookClick }) => {
  const t = translations[lang].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const location = useLocation();

  const navItems = [
    { label: t.home, to: PAGE_ROUTES.home, end: true },
    { label: t.building, to: PAGE_ROUTES.building },
    { label: t.wellness, to: PAGE_ROUTES.wellness },
    { label: t.memberships, to: PAGE_ROUTES.memberships },
    { label: t.events, to: PAGE_ROUTES.events },
    { label: t.experience, to: PAGE_ROUTES.experience },
    { label: t.reviews, to: PAGE_ROUTES.reviews },
    { label: t.contact, to: PAGE_ROUTES.contact },
  ];

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      if (headerRef.current && !mobileMenuOpen) {
        if (currentScrollY > lastScrollY.current && currentScrollY > 140) {
          gsap.to(headerRef.current, { y: '-100%', duration: 0.3, ease: 'power2.out' });
        } else {
          gsap.to(headerRef.current, { y: '0%', duration: 0.3, ease: 'power2.out' });
        }
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const toggleLang = () => {
    setLang(lang === 'fr' ? 'en' : 'fr');
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#001B3A]/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-xl'
            : 'bg-gradient-to-b from-[#001B3A]/85 to-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
          <Link
            to={PAGE_ROUTES.home}
            className="focus:outline-none focus:ring-2 focus:ring-[#C9A24B] rounded-lg shrink-0"
            aria-label="FIT IN International — Accueil"
          >
            <Logo size="sm" className="sm:hidden" />
            <Logo size="md" className="hidden sm:flex" />
          </Link>

          {/* Desktop Navigation — Real Page Routes (Zero anchor links) */}
          <nav
            aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
            className="hidden lg:flex items-center gap-4 xl:gap-6 font-body text-xs xl:text-sm tracking-wide"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative py-1.5 font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-[#FFE18D] drop-shadow-[0_0_10px_rgba(255,225,141,0.6)]'
                      : 'text-[#B0B0B0] hover:text-[#FFE18D] hover:drop-shadow-[0_0_8px_rgba(201,162,75,0.45)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#FFE18D] shadow-[0_0_10px_rgba(255,225,141,0.85)] rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center gap-1.5 text-xs font-montserrat tracking-wider uppercase text-white bg-white/5 px-3 py-2 rounded-full border border-white/15 neon-gold-outline cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C9A24B]"
              aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
            >
              <Globe className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
            </button>

            <button
              type="button"
              onClick={onBookClick}
              className="bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-full neon-gold-btn cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
            >
              <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                <PhoneCall className="w-3.5 h-3.5" />
                {t.bookTour}
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle & Lang */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center gap-1 text-xs font-montserrat tracking-wider uppercase text-white bg-white/5 px-3 py-2 rounded-full border border-white/15"
              aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
            >
              <Globe className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="text-white p-2 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#C9A24B]"
              aria-label={lang === 'fr' ? 'Ouvrir le menu' : 'Open menu'}
            >
              <Menu className="w-6 h-6 text-[#C9A24B]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fr' ? 'Menu mobile' : 'Mobile menu'}
          className="fixed inset-0 z-[60] bg-[#001328] flex flex-col justify-between p-6 sm:p-8 animate-fadeIn overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <Link to={PAGE_ROUTES.home} onClick={() => setMobileMenuOpen(false)}>
              <Logo size="md" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2.5 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#C9A24B]"
              aria-label={lang === 'fr' ? 'Fermer le menu' : 'Close menu'}
            >
              <X className="w-6 h-6 text-[#C9A24B]" />
            </button>
          </div>

          <nav
            aria-label={lang === 'fr' ? 'Navigation mobile' : 'Mobile navigation'}
            className="flex flex-col gap-4 sm:gap-5 text-center my-8"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `font-montserrat text-xl sm:text-2xl font-bold tracking-widest uppercase py-2 transition-colors ${
                    isActive ? 'text-[#C9A24B]' : 'text-white hover:text-[#C9A24B]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full bg-[#C9A24B] text-[#0A0A0A] font-montserrat text-sm uppercase tracking-widest font-bold py-4 rounded-full text-center shadow-lg cursor-pointer"
            >
              {t.bookTour}
            </button>
            <div className="text-center text-[11px] tracking-[0.3em] text-[#B0B0B0] uppercase font-montserrat mt-1">
              GO FOR IT • GOLF BASTOS YAOUNDÉ
            </div>
          </div>
        </div>
      )}
    </>
  );
};
