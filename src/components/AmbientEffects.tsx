import React, { useEffect, useRef, useState } from 'react';

export const AmbientEffects: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onPointerMove = (e: PointerEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 180}px, ${e.clientY - 180}px, 0)`;
        glowRef.current.style.opacity = '1';
      }
    };

    const onPointerLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      {/* Top Gold Neon Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C9A24B] via-[#FFE18D] to-[#C9A24B] shadow-[0_0_12px_rgba(255,225,141,0.8)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Subtle Ambient Gold Cursor Aura (Desktop only) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-20 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(201,162,75,0.085) 0%, rgba(201,162,75,0.025) 40%, transparent 70%)',
        }}
      />
    </>
  );
};
