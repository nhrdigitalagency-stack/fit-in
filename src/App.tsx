import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { AmbientEffects } from './components/AmbientEffects';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_EN, WHATSAPP_MESSAGE_FR } from './components/ReadySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';

import { HomePage } from './pages/HomePage';
import { PAGE_ROUTES, Lang } from './routes';

const BuildingPage = lazy(() => import('./pages/BuildingPage').then((module) => ({ default: module.BuildingPage })));
const WellnessPage = lazy(() => import('./pages/WellnessPage').then((module) => ({ default: module.WellnessPage })));
const MembershipsPage = lazy(() => import('./pages/MembershipsPage').then((module) => ({ default: module.MembershipsPage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((module) => ({ default: module.EventsPage })));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage').then((module) => ({ default: module.ExperiencePage })));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then((module) => ({ default: module.ReviewsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));

const LANGUAGE_STORAGE_KEY = 'fit-in-language';

gsap.registerPlugin(ScrollTrigger);

function ScrollManager({ lenisRef }: { lenisRef: React.MutableRefObject<Lenis | null> }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => clearTimeout(timer);
  }, [pathname, lenisRef]);

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(() =>
    window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)').matches,
  );
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // The language switch still works for this visit if storage is unavailable.
    }
  }, [lang]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleBookClick = () => {
    const message = lang === 'fr' ? WHATSAPP_MESSAGE_FR : WHATSAPP_MESSAGE_EN;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#001B3A] text-white selection:bg-[#C9A24B] selection:text-[#0A0A0A] font-body relative">
        <AmbientEffects />
        {loading && <Preloader onComplete={() => setLoading(false)} />}

        <Header lang={lang} setLang={setLang} onBookClick={handleBookClick} />

        <main className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" role="status" aria-label={lang === 'fr' ? 'Chargement de la page' : 'Loading page'} />}>
            <ScrollManager lenisRef={lenisRef} />
            <Routes>
              <Route path={PAGE_ROUTES.home} element={<HomePage lang={lang} onBookClick={handleBookClick} />} />
              <Route path={PAGE_ROUTES.building} element={<BuildingPage lang={lang} />} />
              <Route path={PAGE_ROUTES.wellness} element={<WellnessPage lang={lang} />} />
              <Route path={PAGE_ROUTES.memberships} element={<MembershipsPage lang={lang} />} />
              <Route path={PAGE_ROUTES.events} element={<EventsPage lang={lang} />} />
              <Route path={PAGE_ROUTES.experience} element={<ExperiencePage lang={lang} />} />
              <Route path={PAGE_ROUTES.reviews} element={<ReviewsPage lang={lang} />} />
              <Route path={PAGE_ROUTES.contact} element={<ContactPage lang={lang} />} />
              <Route path="*" element={<Navigate to={PAGE_ROUTES.home} replace />} />
            </Routes>
          </Suspense>
        </main>

        {!loading && <FloatingWhatsApp lang={lang} />}

        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  );
}
