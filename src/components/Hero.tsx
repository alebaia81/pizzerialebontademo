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

interface HeroProps {
  onOpenFullMenu?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFullMenu }) => {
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
      className="relative overflow-hidden bg-gradient-to-b from-brand-olive-light/45 via-brand-cream to-brand-cream border-b border-brand-crust/20"
    >
      {/* Decorative warm background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-brand-crust/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-brand-olive/10 blur-3xl"
      />

      {/* Upper Hero Area: Images first on mobile/tablet (< lg), 42% Text / 58% Visual Collage on desktop (lg:) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10 sm:pt-8 sm:pb-14 lg:pt-14 lg:pb-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 xl:gap-14 items-center">
          {/* Left Column (Text & CTAs): order-last on mobile/tablet, order-first on desktop (lg:) */}
          <div className="order-last lg:order-first lg:col-span-5 space-y-4 sm:space-y-6">
            {/* Local Pill & Hours */}
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3 sm:px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-brand-surface border border-brand-crust/30 shadow-sm text-xs sm:text-sm font-medium text-brand-olive max-w-full">
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand-tomato">
                <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                Caorso (PC) • Via Roma 10/B
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-brand-crust/40">|</span>
              <span className="inline-flex items-center gap-1 text-brand-charcoal">
                <Clock className="w-3.5 h-3.5 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {BUSINESS_INFO.hours.lunch} e {BUSINESS_INFO.hours.dinner}
              </span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-heading"
              className="font-serif font-bold text-3xl sm:text-5xl xl:text-[3.4rem] text-brand-olive tracking-tight leading-[1.12] sm:leading-[1.1]"
            >
              Pizza sottile e croccante cotta a forno a legna, impasti speciali e Pizza al Metro.
            </h1>

            {/* Subtitle with aligned numeric breakdown */}
            <p className="text-sm sm:text-lg text-brand-charcoal/90 leading-relaxed">
              Nel cuore di <strong>Caorso</strong>, un ambiente familiare, accogliente e senza
              formalità dove gustare{' '}
              <strong>
                54 pizze leggere e ben farcite, pizze al metro, calzoni e 14 sfizi di rosticceria
              </strong>{' '}
              — anche con impasto speciale{' '}
              <strong className="text-brand-olive">integrale, senza lattosio o senza lievito</strong>{' '}
              senza sovrapprezzo.
            </p>

            {/* Primary & Secondary Buttons: w-full on mobile, side-by-side single line on sm+ */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.whatsappLinks.tableReservation}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[48px] px-5 py-3.5 rounded-2xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-sm sm:text-base shadow-warm transition-all"
                aria-label="Prenota un tavolo o ordina da asporto su WhatsApp al numero +39 348 3842953"
              >
                <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Prenota Tavolo su WhatsApp</span>
              </a>

              <a
                href="#/menu"
                onClick={(e) => {
                  if (onOpenFullMenu) {
                    e.preventDefault();
                    onOpenFullMenu();
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[48px] px-5 py-3.5 rounded-2xl bg-brand-surface hover:bg-brand-olive-light text-brand-olive border-2 border-brand-olive font-bold text-sm sm:text-base transition-all"
              >
                <BookOpen className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Sfoglia il Menù (68 Voci)</span>
              </a>
            </div>

            {/* Compact Editorial Promo Callout */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-brand-crust-light/90 border border-brand-crust/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-olive/10 border border-brand-olive/25 text-brand-olive flex items-center justify-center shrink-0 mt-0.5">
                  <Ticket className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="text-xs sm:text-sm text-brand-charcoal leading-snug">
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
                className="text-xs sm:text-sm font-bold text-brand-tomato hover:text-brand-tomato-dark underline underline-offset-4 shrink-0 self-end sm:self-center"
              >
                Asporto →
              </a>
            </div>
          </div>

          {/* Right Column (Visual Block): order-first on mobile/tablet (< lg) with compact h-56 sm:h-72 and zero negative margins; staggered large collage on desktop (lg:) */}
          <div className="order-first lg:order-last lg:col-span-7 w-full">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 h-56 sm:h-72 lg:block lg:h-auto lg:min-h-[580px] xl:min-h-[620px] relative w-full">
              {/* Photo 1 (La Tradizione): Wood-Fired Oven & Counter */}
              <div className="w-full h-full lg:w-[80%] lg:h-[400px] xl:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 sm:border-4 border-brand-surface shadow-warm-lg bg-brand-olive transition-transform duration-500 lg:hover:scale-[1.01]">
                <picture className="w-full h-full block">
                  <source srcSet={`${baseUrl}images/forno-locale.avif`} type="image/avif" />
                  <img
                    src={`${baseUrl}images/forno-locale.avif`}
                    alt="Il forno a legna acceso e il bancone artigianale di Bar Pizzeria Le Bontà a Caorso"
                    width={800}
                    height={520}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>

              {/* Photo 2 (Il Prodotto): Pizza al Metro on Rustic Table (no negative margin on < lg, staggered on lg:) */}
              <div className="w-full h-full lg:w-[76%] lg:ml-auto lg:-mt-28 xl:-mt-32 relative z-10 lg:h-[380px] xl:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden border-2 sm:border-4 lg:border-[6px] border-brand-cream shadow-warm-lg lg:shadow-2xl bg-brand-crust-dark transition-transform duration-500 lg:hover:-translate-y-1">
                <picture className="w-full h-full block">
                  <source srcSet={`${baseUrl}images/pizza_metro.avif`} type="image/avif" />
                  <img
                    src={`${baseUrl}images/pizza_metro.avif`}
                    alt="Pizza al Metro calda e farcita servita su tavolo rustico in legno presso Pizzeria Le Bontà Caorso"
                    width={800}
                    height={520}
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Integrated Full-Width Strengths Band Below Hero: 1 col mobile, 2 col tablet, 5 col desktop */}
      <div className="w-full bg-brand-olive-light/70 border-t border-brand-crust/20 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="sr-only">Punti di forza della pizzeria:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-5">
            {quickBadges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <li
                  key={badge.label}
                  className="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl bg-brand-surface border border-brand-crust/20 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-brand-cream border border-brand-crust/25 text-brand-olive flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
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
