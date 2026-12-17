import React, { lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { DeferredScene } from './DeferredScene';
import type { SceneVariant } from './PageThreeScene';
import { PAGE_ROUTES, Lang } from '../routes';

const PageThreeScene = lazy(() => import('./PageThreeScene').then((module) => ({ default: module.PageThreeScene })));

interface PageHeaderBannerProps {
  lang: Lang;
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  variant: SceneVariant;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  lang,
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  variant,
}) => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, containerRef);
    return () => ctx.revert();
  }, [title, lang]);

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-14 md:pt-36 md:pb-20 bg-[#001328] border-b border-white/10 overflow-hidden bg-luxury-grid"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#001B3A]/70 via-[#001328]/80 to-[#001328] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div ref={contentRef} className="lg:col-span-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-montserrat uppercase tracking-widest text-[#B0B0B0] mb-5">
            <Link to={PAGE_ROUTES.home} className="hover:text-[#C9A24B] transition-colors">
              {lang === 'fr' ? 'Accueil' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#C9A24B]" />
            <span className="text-white">{breadcrumbLabel}</span>
          </nav>

          <span className="inline-block font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold mb-3">
            {eyebrow}
          </span>

          <h1 className="font-montserrat text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[1.1] mb-5">
            {title}
          </h1>

          <p className="font-body text-base md:text-lg text-[#B0B0B0] font-light leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="lg:col-span-4 h-[210px] sm:h-[250px] lg:h-[300px] motion-reduce:hidden">
          <DeferredScene><PageThreeScene variant={variant} /></DeferredScene>
        </div>
      </div>
    </section>
  );
};
