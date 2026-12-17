import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ReadySection, WHATSAPP_NUMBER } from '../components/ReadySection';
import { SpotlightCard } from '../components/SpotlightCard';
import { SEOHead } from '../components/SEOHead';
import { translations } from '../i18n';
import { siteSections } from '../data/siteSections';
import { PAGE_ROUTES, Lang } from '../routes';
import { MapPin, Phone, Mail, Clock, Send, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const mapsDestination = 'FIT IN FITNESS CLUB, Mont Fébé, Bastos, Route, Yaoundé, Cameroon';
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsDestination)}`;

interface ContactPageProps {
  lang: Lang;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const t = translations[lang];
  const c = t.contact;
  const seo = t.seo.contact;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<string>(c.interests[0]);
  const [message, setMessage] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInterest(c.interests[0]);
    setPreparedUrl(null);
  }, [lang, c.interests]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed =
      lang === 'fr'
        ? `Bonjour FIT IN International,\nNom : ${name.trim()}\nTéléphone : ${phone.trim()}\nObjet : ${interest}\nMessage : ${message.trim() || 'Je souhaite recevoir des informations à ce sujet.'}`
        : `Hello FIT IN International,\nName: ${name.trim()}\nPhone: ${phone.trim()}\nInterest: ${interest}\nMessage: ${message.trim() || 'I would like to learn more about this.'}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composed)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setPreparedUrl(url);
  };

  return (
    <div ref={pageRef}>
      <SEOHead
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={PAGE_ROUTES.contact}
        lang={lang}
        breadcrumbs={[
          { name: t.nav.home, path: PAGE_ROUTES.home },
          { name: t.nav.contact, path: PAGE_ROUTES.contact },
        ]}
        faqs={[...c.faqs]}
      />

      {/* Section 1: 3D Page Header */}
      <PageHeaderBanner
        lang={lang}
        eyebrow={c.eyebrow}
        title={c.title}
        subtitle={c.subtitle}
        breadcrumbLabel={t.nav.contact}
        variant="contact"
      />

      {/* Section 2: Direct Info + Tour Request Form */}
      <section className="py-20 md:py-28 bg-[#001B3A]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold uppercase text-white mb-6">
              {c.infoTitle}
            </h2>

            <SpotlightCard className="bg-[#001328] border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-[#C9A24B]" />
              </div>
              <div>
                <h3 className="font-montserrat text-xs uppercase tracking-widest text-[#C9A24B] mb-1">
                  {c.addressLabel}
                </h3>
                <p className="font-body text-sm text-white/90 leading-relaxed">
                  {c.addressValue}
                </p>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-semibold text-[#C9A24B] underline underline-offset-4 hover:text-white">
                  {c.directionsLink}
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-[#001328] border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#C9A24B]" />
              </div>
              <div>
                <h3 className="font-montserrat text-xs uppercase tracking-widest text-[#C9A24B] mb-1">
                  {c.phoneLabel}
                </h3>
                <a href="tel:+237682986555" className="font-body text-base font-semibold text-white hover:text-[#C9A24B] transition-colors">
                  +237 682 98 65 55
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-[#001328] border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#C9A24B]" />
              </div>
              <div>
                <h3 className="font-montserrat text-xs uppercase tracking-widest text-[#C9A24B] mb-1">
                  {c.emailLabel}
                </h3>
                <a href="mailto:info@fitininternational.com" className="font-body text-sm sm:text-base text-white hover:text-[#C9A24B] transition-colors break-all">
                  info@fitininternational.com
                </a>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-[#001328] border border-white/10 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#C9A24B]" />
              </div>
              <div>
                <h3 className="font-montserrat text-xs uppercase tracking-widest text-[#C9A24B] mb-1">
                  {c.hoursLabel}
                </h3>
                <p className="font-body text-sm text-white/90">{c.hoursWeek}</p>
                <p className="font-body text-sm text-[#B0B0B0] mt-1">{c.hoursWeekend}</p>
              </div>
            </SpotlightCard>
          </div>

          {/* Interactive Booking Form */}
          <div className="lg:col-span-7 bg-[#001328] border border-white/10 rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl">
            <h2 className="font-montserrat text-2xl sm:text-3xl font-extrabold uppercase text-white mb-2">
              {c.formTitle}
            </h2>
            <p className="font-body text-sm text-[#B0B0B0] font-light mb-7">
              {c.formSubtitle}
            </p>

            <form onSubmit={handleSubmit} onChange={() => setPreparedUrl(null)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fitin-name" className="block font-montserrat text-xs uppercase tracking-wider text-[#B0B0B0] mb-2">
                    {c.fieldName}
                  </label>
                  <input
                    id="fitin-name"
                    type="text"
                    autoComplete="name"
                    pattern={'.*\\S.*'}
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Jean-Marc Mbarga"
                    className="w-full bg-[#001B3A] border border-white/15 focus:border-[#C9A24B] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="fitin-phone" className="block font-montserrat text-xs uppercase tracking-wider text-[#B0B0B0] mb-2">
                    {c.fieldPhone}
                  </label>
                  <input
                    id="fitin-phone"
                    type="tel"
                    autoComplete="tel"
                    pattern={'.*\\S.*'}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XX XX XX"
                    className="w-full bg-[#001B3A] border border-white/15 focus:border-[#C9A24B] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fitin-interest" className="block font-montserrat text-xs uppercase tracking-wider text-[#B0B0B0] mb-2">
                  {c.fieldInterest}
                </label>
                <select
                  id="fitin-interest"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full bg-[#001B3A] border border-white/15 focus:border-[#C9A24B] rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-colors"
                >
                  {c.interests.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#001B3A] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="fitin-message" className="block font-montserrat text-xs uppercase tracking-wider text-[#B0B0B0] mb-2">
                  {c.fieldMessage}
                </label>
                <textarea
                  id="fitin-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={lang === 'fr' ? 'Précisez le jour ou le créneau horaire qui vous convient...' : 'Share your preferred day or time slot...'}
                  className="w-full bg-[#001B3A] border border-white/15 focus:border-[#C9A24B] rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-white/30 outline-none transition-colors resize-y"
                />
              </div>

              <p className="font-body text-xs leading-relaxed text-[#B0B0B0]" id="fitin-whatsapp-privacy">
                {c.whatsappPrivacy}
              </p>

              <button
                type="submit"
                aria-describedby="fitin-whatsapp-privacy"
                className="w-full inline-flex items-center justify-center gap-3 bg-[#C9A24B] hover:bg-[#d8b158] text-[#0A0A0A] font-montserrat text-xs uppercase tracking-widest font-bold px-8 py-4 rounded-full neon-gold-btn cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{c.submitBtn}</span>
              </button>

              {preparedUrl && (
                <div role="status" className="space-y-2 bg-[#25D366]/10 border border-[#25D366]/30 text-white rounded-xl p-4 text-xs sm:text-sm font-body">
                  <p>{c.whatsappNotice}</p>
                  <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold underline underline-offset-4">{c.whatsappRetry}</a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Section 3: SEO FAQ Accordion */}
      <section className="py-20 md:py-24 bg-[#001328] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="font-montserrat text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-white">
              {c.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {c.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-[#001B3A] border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-montserrat text-sm sm:text-base font-bold text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C9A24B] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 font-body text-sm text-[#B0B0B0] font-light leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Golf Bastos Landmarks & Directions */}
      <section className="py-20 md:py-24 bg-[#001B3A] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs uppercase tracking-[0.3em] text-[#C9A24B] font-semibold block mb-3">
              {siteSections[lang].contactExtra.landmarksEyebrow}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              {siteSections[lang].contactExtra.landmarksTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteSections[lang].contactExtra.landmarks.map((lm, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-[#001328] border border-white/10 rounded-2xl p-6 sm:p-7"
              >
                <span className="font-montserrat text-xs font-bold text-[#C9A24B] tracking-widest block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="font-montserrat text-lg font-bold uppercase text-white mb-2">
                  {lm.title}
                </h3>
                <p className="font-body text-sm text-[#B0B0B0] font-light leading-relaxed">
                  {lm.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <ReadySection lang={lang} hideContactLink />
    </div>
  );
};
