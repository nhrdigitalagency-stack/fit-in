import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { Logo } from './Logo';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.1,
      ease: 'power2.out',
      onUpdate: () => {
        setCount(Math.floor(obj.val));
      },
    }).to(
      counterRef.current,
      {
        opacity: 0,
        scale: 0.94,
        duration: 0.3,
      },
      '-=0.15'
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#001B3A] text-white pointer-events-auto"
    >
      <div className="absolute top-10 sm:top-12 left-1/2 -translate-x-1/2">
        <Logo size="lg" />
      </div>

      <div ref={counterRef} className="flex flex-col items-center">
        <div className="font-montserrat text-6xl sm:text-7xl md:text-9xl font-black text-[#C9A24B] tracking-wider">
          {count}
          <span className="text-2xl sm:text-3xl md:text-5xl ml-1 text-[#B0B0B0]">%</span>
        </div>
        <div className="mt-4 tracking-[0.35em] text-xs md:text-sm text-[#B0B0B0] uppercase font-montserrat text-center px-4">
          Golf Bastos • Yaoundé
        </div>
      </div>

      <div className="absolute bottom-8 text-[11px] tracking-[0.3em] text-[#B0B0B0] uppercase font-montserrat opacity-70">
        GO FOR IT
      </div>
    </div>
  );
};
