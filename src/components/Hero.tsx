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
  Ruler,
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
        {/* Main 2-Column Hero Area with generous desktop gap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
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

            {/* Subtitle with aligned numeric breakdown */}
            <p className="text-base sm:text-lg lg:text-xl text-brand-charcoal/90 leading-relaxed max-w-2xl">
              Nel cuore di <strong>Caorso</strong>, un ambiente familiare, accogliente e senza
              formalità dove gustare{' '}
              <strong>
                54 pizze leggere e ben farcite, pizze al metro, calzoni e 14 sfizi di rosticceria
              </strong>{' '}
              — anche con impasto speciale{' '}
              <strong className="text-brand-olive">integrale, senza lattosio o senza lievito</strong>{' '}
              senza sovrapprezzo.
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
          </div>

          {/* Right Column: Clean Dual-Image Editorial Showcase (No overlapping badges/cards) */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-lg lg:max-w-none space-y-4">
              {/* Image 1: Clean Wood-Fired Oven Photo */}
              <figure className="rounded-3xl overflow-hidden bg-brand-surface border-2 border-brand-crust/25 shadow-warm-lg">
                <div className="aspect-[16/10] w-full overflow-hidden bg-brand-olive">
                  <picture className="w-full h-full block">
                    <source srcSet={`${baseUrl}images/forno-locale.avif`} type="image/avif" />
                    <img
                      src={`${baseUrl}images/forno-locale.avif`}
                      alt="Il forno a legna tradizionale di Bar Pizzeria Le Bontà a Caorso"
                      width={640}
                      height={400}
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>
                <figcaption className="px-4 py-3 bg-brand-surface flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-brand-olive">
                    <Flame className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    Il nostro Forno a Legna
                  </span>
                  <span className="text-brand-muted font-medium">Sfoglia sottile e croccante</span>
                </figcaption>
              </figure>

              {/* Image 2: Spectacular Pizza al Metro Photo on Rustic Table */}
              <figure className="rounded-3xl overflow-hidden bg-brand-surface border-2 border-brand-crust/25 shadow-warm-lg">
                <div className="aspect-[16/10] w-full overflow-hidden bg-brand-crust-dark">
                  <picture className="w-full h-full block">
                    <source srcSet={`${baseUrl}images/pizza_metro.avif`} type="image/avif" />
                    <img
                      src={`${baseUrl}images/pizza_metro.avif`}
                      alt="Pizza al Metro servita su tagliere in legno presso Pizzeria Le Bontà Caorso"
                      width={640}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>
                <figcaption className="px-4 py-3 bg-brand-surface flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-brand-olive">
                    <Ruler className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    Specialità Pizza al Metro
                  </span>
                  <span className="font-bold text-brand-tomato">
                    Margherita € 14 • Farcita € 18
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Balanced 5-Column Strengths Grid */}
        <div className="mt-12 sm:mt-14 lg:mt-16 pt-8 border-t border-brand-crust/20">
          <p className="sr-only">Punti di forza della pizzeria:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {quickBadges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <li
                  key={badge.label}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-brand-surface/90 border border-brand-crust/20 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-olive-light/80 border border-brand-olive/20 text-brand-olive flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm sm:text-base font-bold text-brand-olive leading-snug">
                      {badge.label}
                    </p>
                    <p className="text-xs sm:text-sm text-brand-charcoal/85 leading-snug">
                      {badge.detail}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
