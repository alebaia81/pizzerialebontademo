import React from 'react';
import {
  Flame,
  Wheat,
  Accessibility,
  PawPrint,
  SunMedium,
  Users,
  Info,
  CheckCircle2,
  MessageCircle,
  Ruler,
} from 'lucide-react';
import { SERVICE_HIGHLIGHTS, ServiceHighlight } from '../data/reviewsData';
import { BUSINESS_INFO } from '../data/menuData';

interface AboutSectionProps {
  onOpenFullMenu?: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenFullMenu }) => {
  const baseUrl = import.meta.env.BASE_URL;

  const renderIcon = (iconName: ServiceHighlight['iconName']) => {
    switch (iconName) {
      case 'flame':
        return <Flame className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
      case 'wheat':
        return <Wheat className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
      case 'accessibility':
        return <Accessibility className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
      case 'paw':
        return <PawPrint className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
      case 'sun':
        return <SunMedium className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
      case 'users':
        return <Users className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  return (
    <section
      id="chi-siamo"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-24 bg-brand-cream border-b border-brand-crust/15 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-olive-light text-brand-olive text-xs font-bold uppercase tracking-widest">
            La Nostra Pizzeria &amp; Cosa Aspettarsi
          </span>
          <h2
            id="about-heading"
            className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-olive tracking-tight"
          >
            La passione per la pizza sottile e croccante cotta nel forno a legna
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/85 leading-relaxed">
            Da <strong>Bar Pizzeria Le Bontà</strong> a Caorso trovi l’ospitalità sincera di una
            gestione cordiale, prezzi onesti e un listino completo di pizze classiche, farcite,
            Pizza al Metro, calzoni e sfizi di rosticceria a pranzo e a cena.
          </p>
        </div>

        {/* Two Symmetrical Visual Feature Cards: Pizza Classica & Pizza al Metro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-14">
          {/* Card 1 (Left): Pizza Classica Tonda Sottile & Impasti Speciali */}
          <article className="h-full rounded-3xl bg-brand-surface border border-brand-crust/25 shadow-warm overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 bg-brand-olive overflow-hidden shrink-0">
              <picture className="w-full h-full block">
                <source srcSet={`${baseUrl}images/pizza-classica.avif`} type="image/avif" />
                <img
                  src={`${baseUrl}images/pizza-classica.avif`}
                  alt="Pizza tonda sottile appena sfornata al piatto sul tavolo rustico con forno a legna acceso sullo sfondo"
                  width={640}
                  height={420}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </picture>
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-olive/95 backdrop-blur-sm border border-brand-cream/25 text-white text-xs font-bold shadow-md">
                  <Flame className="w-3.5 h-3.5 text-brand-tomato-light shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Forno a Legna &amp; Impasti</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-brand-olive leading-snug">
                  Pizza sottile, croccante e altamente digeribile
                </h3>
                <p className="text-brand-charcoal/90 text-sm sm:text-base leading-relaxed">
                  Cotta rigorosamente nel <strong>forno a legna</strong>, la nostra pizza conquista
                  per la sfoglia sottile, il bordo fragrante e la farcitura generosa. Oltre
                  all’impasto classico, prepariamo su richiesta{' '}
                  <strong>senza alcun sovrapprezzo</strong>:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {['Pizza Integrale', 'Senza Lattosio', 'Senza Lievito'].map((dough) => (
                    <li
                      key={dough}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-brand-olive-light/75 border border-brand-olive/20 text-brand-olive font-semibold text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{dough}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-brand-crust/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-medium text-brand-muted">
                  54 pizze tra Classiche, Farcite e Sapore di Mare
                </span>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    if (onOpenFullMenu) {
                      e.preventDefault();
                      onOpenFullMenu();
                    }
                  }}
                  className="font-bold text-brand-olive hover:text-brand-tomato transition-colors"
                >
                  Scopri tutte le pizze →
                </a>
              </div>
            </div>
          </article>

          {/* Card 2 (Right): Pizza al Metro, Calzoni filanti e Rosticceria */}
          <article className="h-full rounded-3xl bg-brand-surface border border-brand-crust/25 shadow-warm overflow-hidden flex flex-col">
            <div className="relative h-64 sm:h-72 bg-brand-crust-dark overflow-hidden shrink-0">
              <picture className="w-full h-full block">
                <source srcSet={`${baseUrl}images/pizza_metro.avif`} type="image/avif" />
                <img
                  src={`${baseUrl}images/pizza_metro.avif`}
                  alt="Pizza al Metro calda e farcita servita su tavolo rustico in legno presso Bar Pizzeria Le Bontà Caorso"
                  width={640}
                  height={420}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </picture>
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-olive/95 backdrop-blur-sm border border-brand-cream/25 text-white text-xs font-bold shadow-md">
                  <Ruler className="w-3.5 h-3.5 text-brand-tomato-light shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Pizza al Metro &amp; Sfizi</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-brand-olive leading-snug">
                  Pizza al Metro, Calzoni filanti e Rosticceria
                </h3>
                <p className="text-brand-charcoal/90 text-sm sm:text-base leading-relaxed">
                  Per le cene in famiglia o tra amici proponiamo la nostra{' '}
                  <strong>Pizza al Metro</strong> (Margherita € 14,00 • Farcita € 18,00), i calzoni
                  farciti cotti al forno e tanti fritti dorati di rosticceria per accompagnare la
                  serata:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  {[
                    'Pizza al Metro',
                    'Calzoni al Forno',
                    'Fritti & Rosticceria',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-brand-olive-light/75 border border-brand-olive/20 text-brand-olive font-semibold text-xs sm:text-sm"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-brand-crust/15 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-medium text-brand-muted">
                  Aperti a pranzo (11:30–14:00) e cena (17:30–23:00)
                </span>
                <a
                  href={BUSINESS_INFO.whatsappLinks.pizzaAlMetro}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-tomato hover:text-brand-tomato-dark transition-colors"
                >
                  Prenota Pizza al Metro →
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* 6 Service & Accessibility Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {SERVICE_HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-brand-surface border border-brand-crust/20 shadow-sm hover:border-brand-olive/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-olive-light text-brand-olive flex items-center justify-center">
                    {renderIcon(item.iconName)}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-brand-crust-light text-brand-crust-dark text-xs font-bold">
                    {item.badgeText}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-olive mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-charcoal/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Smart Tip Box: Affluenza & Prenotazione */}
        <div className="rounded-3xl bg-brand-olive text-brand-cream p-6 sm:p-8 shadow-warm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-12 h-12 rounded-2xl bg-brand-cream/15 text-brand-cream flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-brand-tomato text-white text-xs font-bold uppercase tracking-wider">
                  Consiglio Smart per i Clienti
                </span>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-white">
                  Quando visitarci &amp; Affluenza della pizzeria
                </h3>
              </div>
              <p className="text-sm sm:text-base text-brand-cream/90 leading-relaxed">
                L’ambiente è <strong>raccolto, tranquillo e rilassato nei giorni feriali e a pranzo</strong>{' '}
                (ideale anche per una pausa pizza veloce tra Caorso, Monticelli d’Ongina, Castelvetro
                Piacentino, Cortemaggiore e Piacenza Est). Diventa invece{' '}
                <strong>più vivace nel fine settimana e la domenica sera</strong>: per assicurarti
                il tuo tavolo o prenotare l’asporto all’orario desiderato, ti consigliamo un
                messaggio veloce su WhatsApp!
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.whatsappLinks.tableReservation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-sm sm:text-base shadow-sm shrink-0 w-full lg:w-auto transition-colors"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            <span>Prenota Ora su WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
