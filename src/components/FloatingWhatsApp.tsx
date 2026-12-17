import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_EN, WHATSAPP_MESSAGE_FR } from './ReadySection';

interface FloatingWhatsAppProps {
  lang: 'en' | 'fr';
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ lang }) => {
  const [hovered, setHovered] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const tooltip = lang === 'fr' ? "Discuter sur WhatsApp" : "Chat on WhatsApp";
  const message = lang === 'fr' ? WHATSAPP_MESSAGE_FR : WHATSAPP_MESSAGE_EN;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    if (!ringRef.current) return;
    const anim = gsap.to(ringRef.current, {
      scale: 1.4,
      opacity: 0,
      duration: 1.8,
      repeat: -1,
      ease: 'power1.out',
    });
    return () => {
      anim.kill();
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 flex items-center gap-3">
      {/* Tooltip */}
      <div
        className={`bg-[#001B3A] text-white text-xs font-inter px-3.5 py-2 rounded-xl shadow-xl border border-white/10 transition-all duration-300 pointer-events-none ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        {tooltip}
      </div>

      {/* Button with pulsing ring */}
      <div className="relative flex items-center justify-center">
        <div
          ref={ringRef}
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 pointer-events-none"
        />
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative z-10 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_4px_25px_rgba(37,211,102,0.5)] transition-transform duration-300 hover:scale-110 cursor-pointer focus:outline-none focus:ring-4 focus:ring-white"
          aria-label="Chat with Fit In Wellness on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 md:w-8 md:h-8 fill-current" />
        </a>
      </div>
    </div>
  );
};
