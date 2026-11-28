import React from 'react';
import {
  Flame,
  Wheat,
  SunMedium,
  PawPrint,
  MessageCircle,
  BookOpen,
  Clock,
  MapPin,
  Accessibility,
  Ticket,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

export const Hero: React.FC = () => {
  const baseUrl = import.meta.env.BASE_URL;

  const quickBadges = [
    {
      icon: Flame,
      label: 'Forno a Legna',
      detail: 'Pizza sottile, leggera e croccante',
    },
    {
      icon: Wheat,
      label: 'Impasti Speciali',
      detail: 'Integrale, senza lattosio e senza lievito',
    },
    {
      icon: SunMedium,
      label: "Posti all'Aperto",
      detail: 'Dehor esterno nella bella stagione',
    },
    {
      icon: PawPrint,
      label: 'Pet Friendly',
      detail: "Cani ammessi nell'area esterna",
    },
    {
      icon: Accessibility,
      label: 'Senza Barriere',
      detail: 'Accessibile in sedia a rotelle',
    },
  ];

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-brand-olive-light/50 via-brand-cream to-brand-cream pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-brand-crust/15"
    >
      {/* Decorative warm background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-crust/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-brand-olive/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Local Pill & Hours */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-surface border border-brand-crust/30 shadow-sm text-xs sm:text-sm font-medium text-brand-olive">
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand-tomato">
                <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                Caorso (PC) • Via Roma 10/B
              </span>
              <span aria-hidden="true" className="text-brand-crust/40">|</span>
              <span className="inline-flex items-center gap-1 text-brand-charcoal">
                <Clock className="w-3.5 h-3.5 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
                Tutti i giorni: {BUSINESS_INFO.hours.lunch} e {BUSINESS_INFO.hours.dinner}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-olive tracking-tight leading-[1.12]"
            >
              Pizza sottile e croccante cotta a forno a legna, impasti speciali e Pizza al Metro.
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg lg:text-xl text-brand-charcoal/90 leading-relaxed max-w-2xl">
              Nel cuore di <strong>Caorso</strong>, un ambiente familiare, accogliente e senza
              formalità dove gustare 54 pizze leggere e ben farcite — anche con impasto{' '}
              <strong className="text-brand-olive">integrale, senza lattosio o senza lievito</strong>{' '}
              senza sovrapprezzo — insieme a calzoni filanti, Pizza al Metro e sfizi di rosticceria.
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href={BUSINESS_INFO.whatsappLinks.tableReservation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-base sm:text-lg shadow-warm transition-all"
                aria-label="Prenota un tavolo o ordina da asporto su WhatsApp al numero +39 348 3842953"
              >
                <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Prenota Tavolo su WhatsApp</span>
              </a>

              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-brand-surface hover:bg-brand-olive-light text-brand-olive border-2 border-brand-olive font-bold text-base sm:text-lg transition-all"
              >
                <BookOpen className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Sfoglia il Menù (68 Voci)</span>
              </a>
            </div>

            {/* Editorial Promo Callout (Ticket icon with thin stroke) */}
            <div className="p-4 sm:p-5 rounded-2xl bg-brand-crust-light/90 border border-brand-crust/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-brand-olive/10 border border-brand-olive/25 text-brand-olive flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                  <Ticket className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="text-xs sm:text-sm text-brand-charcoal leading-relaxed">
                  <span className="font-bold text-brand-olive">Pizza al Metro</span> (Margherita{' '}
                  <strong>€ 14,00</strong> • Farcita <strong>€ 18,00</strong>) e{' '}
                  <span className="font-bold text-brand-tomato">Tessera Fedeltà</span>: ogni 10
                  pizze, <strong>1 Margherita in omaggio!</strong>
                </div>
              </div>
              <a
                href={BUSINESS_INFO.whatsappLinks.takeawayOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm font-bold text-brand-tomato hover:text-brand-tomato-dark underline underline-offset-4 shrink-0"
              >
                Ordina Asporto →
              </a>
            </div>

            {/* Breathable Editorial Strengths Grid (No truncation, full readability) */}
            <div className="pt-3 border-t border-brand-crust/20">
              <p className="sr-only">Punti di forza della pizzeria:</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                {quickBadges.map((badge) => {
                  const IconComponent = badge.icon;
                  return (
                    <li
                      key={badge.label}
                      className="flex items-start gap-3 py-1"
                    >
                      <div className="w-9 h-9 rounded-xl bg-brand-surface border border-brand-crust/25 text-brand-olive flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                        <IconComponent className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold text-brand-charcoal leading-snug">
                          {badge.label}
                        </p>
                        <p className="text-xs text-brand-muted leading-snug">
                          {badge.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column: Visual Showcase with AVIF */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden border-4 border-brand-surface shadow-warm-lg bg-brand-olive aspect-[4/3]">
                <picture className="w-full h-full block">
                  <source srcSet={`${baseUrl}images/forno-locale.avif`} type="image/avif" />
                  <img
                    src={`${baseUrl}images/forno-locale.avif`}
                    alt="Forno a legna e sala interna di Bar Pizzeria Le Bontà a Caorso"
                    width={640}
                    height={480}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </picture>

                {/* Artistic Overlay Badge inside image */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/85 via-brand-charcoal/20 to-transparent flex flex-col justify-end p-6 text-brand-cream">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-tomato text-white text-xs font-bold w-fit mb-2 shadow-sm">
                    <Flame className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    Cottura a Forno a Legna
                  </span>
                  <p className="font-serif font-bold text-2xl sm:text-3xl leading-tight">
                    Croccantezza autentica, impasti leggeri e farciture generose.
                  </p>
                  <p className="text-xs sm:text-sm text-brand-cream/90 mt-1">
                    Servizio al tavolo, dehor estivo e asporto rapido a Caorso (PC).
                  </p>
                </div>
              </div>

              {/* Floating Info Card: Orari Aggiornati */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-brand-surface rounded-2xl p-4 border border-brand-crust/25 shadow-warm max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-olive text-brand-cream flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-crust-dark">
                      Orari Ufficiali (7 giorni su 7)
                    </p>
                    <p className="text-sm font-bold text-brand-charcoal mt-0.5">
                      Pranzo: {BUSINESS_INFO.hours.lunch}
                    </p>
                    <p className="text-sm font-bold text-brand-charcoal">
                      Cena: {BUSINESS_INFO.hours.dinner}
                    </p>
                    <p className="text-[11px] text-brand-olive font-medium mt-0.5">
                      Aperti anche tutti i giorni festivi
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
