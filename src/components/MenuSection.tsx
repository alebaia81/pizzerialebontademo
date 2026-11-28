import React from 'react';
import {
  Flame,
  Award,
  Ruler,
  MessageCircle,
  Wheat,
  CheckCircle2,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import {
  MENU_ITEMS,
  PROMOTIONS,
  ALLERGENS_MAP,
  BUSINESS_INFO,
  buildItemWhatsAppLink,
} from '../data/menuData';

interface MenuSectionProps {
  onOpenFullMenu: () => void;
}

const FEATURED_ITEM_IDS = [
  'farcite-8-pizza-bonta',
  'metro-1-margherita',
  'metro-2-farcita',
  'farcite-20-piacentina',
  'classiche-2-bufalina',
  'calzoni-1-calzone-farcito',
] as const;

export const MenuSection: React.FC<MenuSectionProps> = ({ onOpenFullMenu }) => {
  const featuredItems = FEATURED_ITEM_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const categoryLabelsMap: Record<string, string> = {
    metro: 'Pizza al Metro',
    classiche: 'Pizza Classica',
    farcite: 'Pizza Farcita',
    mare: 'Sapore di Mare',
    calzoni: 'Calzone al Forno',
    rosticceria: 'Rosticceria',
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="py-16 sm:py-20 lg:py-24 bg-brand-surface border-b border-brand-crust/15 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-olive-light text-brand-olive text-xs font-bold uppercase tracking-widest">
            Le Nostre Specialità in Evidenza
          </span>
          <h2
            id="menu-heading"
            className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-olive tracking-tight"
          >
            Un Assaggio del Nostro Menù a Forno a Legna
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/85">
            Dalla <strong>Pizza Bontà</strong> alla <strong>Pizza al Metro</strong> da condividere:
            scopri le 6 proposte più amate dai nostri clienti oppure esplora la carta completa con
            tutte le <strong>{MENU_ITEMS.length} voci</strong>.
          </p>
        </div>

        {/* ============================================================
            CURATED GRID OF 6 REPRESENTATIVE SPECIALTIES (3 cols desktop)
           ============================================================ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {featuredItems.map((item) => {
            const isMetro = item.category === 'metro';
            const isHouseSpecialty = item.badges?.includes('Specialità');

            return (
              <article
                key={item.id}
                className={`rounded-2xl p-5 sm:p-6 transition-all flex flex-col justify-between ${
                  isMetro
                    ? 'bg-brand-cream border-2 border-brand-crust shadow-warm'
                    : isHouseSpecialty
                    ? 'bg-brand-olive-light/50 border-2 border-brand-olive shadow-warm'
                    : 'bg-brand-cream/80 border border-brand-crust/25 hover:border-brand-crust/50 shadow-sm'
                }`}
              >
                <div>
                  {/* Top row: Category pill + badges */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand-crust-dark">
                      {isMetro && (
                        <Ruler className="w-3.5 h-3.5 text-brand-tomato" strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span>{categoryLabelsMap[item.category]}</span>
                    </span>

                    {item.badges && item.badges.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1">
                        {item.badges.map((badge) => (
                          <span
                            key={badge}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                              badge === 'Offerta' || badge === 'Piccante'
                                ? 'bg-brand-tomato text-white'
                                : badge === 'Più Scelta per Gruppi' || badge === 'Specialità'
                                ? 'bg-brand-olive text-white'
                                : badge === 'Vegetariana'
                                ? 'bg-brand-olive-light text-brand-olive border border-brand-olive/30'
                                : 'bg-brand-crust-light text-brand-crust-dark border border-brand-crust/30'
                            }`}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Item Name & Price */}
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="font-serif font-bold text-2xl text-brand-charcoal leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-serif font-bold text-2xl text-brand-olive shrink-0 whitespace-nowrap">
                      {item.priceFormatted}
                    </span>
                  </div>

                  {/* Ingredients */}
                  <p className="text-xs sm:text-sm text-brand-charcoal/85 italic leading-relaxed">
                    {item.ingredients.join(', ')}
                  </p>

                  {item.description && (
                    <p className="text-xs font-medium text-brand-olive mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                {/* Bottom row: Allergens & Quick WhatsApp order */}
                <div className="mt-5 pt-3 border-t border-brand-crust/15 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1" aria-label="Allergeni presenti">
                    {item.allergens.map((algId) => {
                      const alg = ALLERGENS_MAP[algId];
                      return (
                        <span
                          key={algId}
                          title={`${alg.label}: ${alg.description}`}
                          className="px-1.5 py-0.5 rounded bg-brand-surface border border-brand-crust/25 text-[10px] font-bold text-brand-muted"
                        >
                          {alg.shortCode}
                        </span>
                      );
                    })}
                  </div>

                  <a
                    href={buildItemWhatsAppLink(item.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-olive hover:text-brand-tomato transition-colors"
                    aria-label={`Ordina ${item.name} da asporto su WhatsApp`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Ordina</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* ============================================================
            PRIMARY CENTERED CTA: ESPLORA IL MENÙ COMPLETO (68 VOCI)
           ============================================================ */}
        <div className="text-center mb-14">
          <a
            href="#/menu"
            onClick={(e) => {
              e.preventDefault();
              onOpenFullMenu();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 min-h-[54px] px-8 py-4 rounded-2xl bg-brand-olive hover:bg-brand-olive-dark text-white font-bold text-base sm:text-lg shadow-warm-lg transition-all group"
          >
            <BookOpen className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Esplora il Menù Completo ({MENU_ITEMS.length} Voci)</span>
            <ArrowRight
              className="w-5 h-5 shrink-0 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>
          <p className="text-xs sm:text-sm text-brand-muted mt-2.5">
            Consulta l’indice completo con Pizze al Metro, 29 Classiche, 25 Farcite, Sapore di Mare,
            Calzoni e Rosticceria
          </p>
        </div>

        {/* ============================================================
            EDITORIAL BOX: IMPASTI SPECIALI & TESSERA FEDELTÀ 10 PIZZE
           ============================================================ */}
        <div className="rounded-3xl bg-brand-cream border-2 border-brand-crust shadow-warm p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Impasti Speciali a Prezzo di Listino (7 cols) */}
            <div className="lg:col-span-7 space-y-4 lg:pr-6 lg:border-r border-brand-crust/25">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-brand-olive font-bold text-xs uppercase tracking-wider">
                  <Wheat className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{PROMOTIONS.specialDoughs.title}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-olive text-white font-bold text-xs">
                  Nessun Sovrapprezzo
                </span>
              </div>

              <p className="text-sm sm:text-base text-brand-charcoal/90 leading-relaxed">
                {PROMOTIONS.specialDoughs.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {PROMOTIONS.specialDoughs.options.map((opt) => (
                  <div
                    key={opt.name}
                    className="p-3.5 rounded-2xl bg-brand-surface border border-brand-crust/25 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-sm text-brand-olive">
                      <CheckCircle2
                        className="w-4 h-4 text-brand-tomato shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{opt.name}</span>
                    </div>
                    <p className="text-xs text-brand-muted leading-snug">{opt.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tessera Fedeltà 10 Pizze & CTA Asporto (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
              <div className="p-5 rounded-2xl bg-brand-olive text-brand-cream space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-cream">
                    <Award className="w-4 h-4 text-brand-tomato-light shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{PROMOTIONS.loyaltyCard.title}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-brand-tomato text-white font-bold text-[11px]">
                    10° in Omaggio
                  </span>
                </div>

                <p className="font-serif font-bold text-2xl text-white leading-snug">
                  {PROMOTIONS.loyaltyCard.highlight}
                </p>

                <p className="text-xs text-brand-cream/90 leading-relaxed">
                  {PROMOTIONS.loyaltyCard.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-charcoal">
                  <Flame className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Asporto rapido in Via Roma 10/B, Caorso</span>
                </div>

                <a
                  href={BUSINESS_INFO.whatsappLinks.takeawayOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-xs sm:text-sm shadow-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Prenota Asporto</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
