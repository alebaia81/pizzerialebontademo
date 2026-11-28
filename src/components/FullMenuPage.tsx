import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Flame,
  Ruler,
  Wheat,
  Award,
  MessageCircle,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  PROMOTIONS,
  ALLERGENS_MAP,
  BUSINESS_INFO,
  MenuCategoryId,
  buildItemWhatsAppLink,
} from '../data/menuData';

interface FullMenuPageProps {
  onBackToHome: () => void;
}

type SectionCategoryId = Exclude<MenuCategoryId, 'tutte'>;

export const FullMenuPage: React.FC<FullMenuPageProps> = ({ onBackToHome }) => {
  const sections = MENU_CATEGORIES.filter(
    (c): c is typeof c & { id: SectionCategoryId } => c.id !== 'tutte'
  );

  const [activeSection, setActiveSection] = useState<SectionCategoryId>('metro');
  const [showAllergenLegend, setShowAllergenLegend] = useState(false);

  // Porta sempre la finestra in alto all'apertura della pagina Menù Completo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Osserva lo scroll per evidenziare automaticamente la sezione attiva nell'indice laterale e mobile
  useEffect(() => {
    const handleScroll = () => {
      const offset = 180;
      let current: SectionCategoryId = 'metro';

      for (const sec of sections) {
        const el = document.getElementById(`menu-cat-${sec.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToCategory = (catId: SectionCategoryId) => {
    setActiveSection(catId);
    const el = document.getElementById(`menu-cat-${catId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream pb-16">
      {/* Top Editorial Banner della Pagina Menù Completo */}
      <div className="bg-gradient-to-b from-brand-olive-light/65 to-brand-cream border-b border-brand-crust/20 pt-6 pb-8 sm:pt-10 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <button
              type="button"
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-brand-surface hover:bg-brand-olive hover:text-white text-brand-olive border border-brand-crust/35 font-bold text-xs sm:text-sm shadow-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>← Torna alla Home</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAllergenLegend((prev) => !prev)}
              aria-expanded={showAllergenLegend}
              aria-controls="full-menu-allergen-panel"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-brand-surface hover:bg-brand-olive-light text-brand-charcoal border border-brand-crust/35 font-semibold text-xs sm:text-sm shadow-sm transition-colors"
            >
              <ShieldAlert className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{showAllergenLegend ? 'Nascondi Allergeni' : 'Legenda Allergeni'}</span>
            </button>
          </div>

          <div className="max-w-3xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-olive text-white text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-brand-tomato-light" strokeWidth={1.75} aria-hidden="true" />
              <span>Carta Completa • {MENU_ITEMS.length} Voci Ufficiali</span>
            </span>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-brand-olive tracking-tight">
              Il Menù Completo di Pizzeria Le Bontà
            </h1>
            <p className="text-sm sm:text-base text-brand-charcoal/85 leading-relaxed">
              Tutte le nostre pizze sono cotte su pietra nel <strong>forno a legna</strong> e sono
              disponibili anche con impasto <strong>Integrale, Senza Lattosio o Senza Lievito</strong>{' '}
              senza alcun sovrapprezzo.
            </p>
          </div>

          {/* Legenda Allergeni Espandibile */}
          {showAllergenLegend && (
            <div
              id="full-menu-allergen-panel"
              className="mt-6 p-4 sm:p-5 rounded-2xl bg-brand-surface border border-brand-crust/30 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif font-bold text-lg sm:text-xl text-brand-olive">
                  Informazioni sugli Allergeni (Reg. UE 1169/2011)
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAllergenLegend(false)}
                  className="text-xs font-semibold text-brand-muted hover:text-brand-charcoal"
                >
                  Chiudi ✕
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {Object.values(ALLERGENS_MAP).map((alg) => (
                  <div
                    key={alg.id}
                    className="p-2.5 rounded-xl bg-brand-cream border border-brand-crust/15 flex items-start gap-2.5"
                  >
                    <span className="px-2 py-0.5 rounded bg-brand-olive text-white font-bold text-[11px] shrink-0 mt-0.5">
                      {alg.shortCode}
                    </span>
                    <div>
                      <p className="font-bold text-xs text-brand-charcoal">{alg.label}</p>
                      <p className="text-[11px] text-brand-muted leading-snug">{alg.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigazione Mobile (< lg): Striscia orizzontale fissa subito sotto la Navbar (sticky top-16 z-30) */}
      <div className="sticky top-16 z-30 lg:hidden bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/90 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 py-2 flex items-center overflow-x-auto no-scrollbar whitespace-nowrap gap-2">
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            const count = MENU_ITEMS.filter((i) => i.category === sec.id).length;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToCategory(sec.id)}
                className={`shrink-0 whitespace-nowrap min-h-[40px] px-3.5 py-1.5 rounded-xl font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-brand-olive text-white shadow-sm'
                    : 'bg-brand-surface text-brand-charcoal border border-brand-crust/25 hover:bg-brand-olive-light'
                }`}
              >
                {sec.id === 'metro' && (
                  <Ruler
                    className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-brand-tomato'}`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
                <span>{sec.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-md ${
                    isActive ? 'bg-white/20 text-white' : 'bg-brand-crust-light text-brand-crust-dark'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: 2 Colonne su Desktop (lg:grid-cols-4: 1 col indice laterale + 3 col listino) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
          {/* Colonna Sinistra (Desktop lg:col-span-1, sticky top-24): Indice Sezioni + Box Impasti */}
          <aside
            aria-label="Indice categorie del menù"
            className="hidden lg:block lg:col-span-1 sticky top-24 space-y-5"
          >
            {/* Card Indice Categorie */}
            <div className="rounded-3xl bg-brand-surface border border-brand-crust/25 shadow-warm p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-crust-dark mb-3 px-2">
                Categorie del Menù
              </p>
              <nav className="space-y-1.5">
                {sections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  const count = MENU_ITEMS.filter((i) => i.category === sec.id).length;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToCategory(sec.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-brand-olive text-white shadow-sm'
                          : 'text-brand-charcoal hover:bg-brand-olive-light/70 hover:text-brand-olive'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        {sec.id === 'metro' && (
                          <Ruler
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-white' : 'text-brand-tomato'
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{sec.label}</span>
                      </span>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-lg shrink-0 ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-brand-cream text-brand-crust-dark'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Riepilogo Compatto Impasti Speciali & Tessera Fedeltà */}
            <div className="rounded-3xl bg-brand-surface border-2 border-brand-crust/35 p-5 space-y-4 shadow-sm">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-olive">
                  <Wheat className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Impasti Senza Sovrapprezzo</span>
                </div>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Disponibili allo stesso prezzo di listino su ogni pizza:
                </p>
                <ul className="space-y-1.5 pt-0.5">
                  {PROMOTIONS.specialDoughs.options.map((opt) => (
                    <li
                      key={opt.name}
                      className="flex items-center gap-2 text-xs font-semibold text-brand-charcoal"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-brand-tomato shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{opt.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-brand-crust/20 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-tomato">
                  <Award className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Tessera Fedeltà 10 Pizze</span>
                </div>
                <p className="text-xs font-bold text-brand-charcoal">
                  {PROMOTIONS.loyaltyCard.highlight}
                </p>
              </div>

              <a
                href={BUSINESS_INFO.whatsappLinks.takeawayOrder}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-xs shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Ordina Asporto su WhatsApp</span>
              </a>
            </div>
          </aside>

          {/* Colonna Destra (lg:col-span-3): Tutte le 68 voci raggruppate per sezione stile carta pizzeria */}
          <div className="lg:col-span-3 space-y-12">
            {sections.map((section) => {
              const sectionItems = MENU_ITEMS.filter((item) => item.category === section.id);
              const isMetroSection = section.id === 'metro';

              return (
                <section
                  key={section.id}
                  id={`menu-cat-${section.id}`}
                  aria-labelledby={`heading-cat-${section.id}`}
                  className={`scroll-mt-32 lg:scroll-mt-24 rounded-3xl p-5 sm:p-8 ${
                    isMetroSection
                      ? 'bg-brand-surface border-2 border-brand-crust shadow-warm'
                      : 'bg-brand-surface border border-brand-crust/20 shadow-sm'
                  }`}
                >
                  {/* Intestazione Editoriale Sezione */}
                  <div className="pb-4 mb-6 border-b-2 border-brand-crust/20 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2.5">
                        {isMetroSection && (
                          <Ruler
                            className="w-5 h-5 text-brand-tomato shrink-0"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                        <h2
                          id={`heading-cat-${section.id}`}
                          className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-brand-olive"
                        >
                          {section.label}
                        </h2>
                      </div>
                      <p className="text-xs sm:text-sm text-brand-muted mt-1">
                        {section.description}
                      </p>
                    </div>

                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-brand-cream border border-brand-crust/25 text-xs font-bold text-brand-crust-dark w-fit shrink-0">
                      {sectionItems.length} {sectionItems.length === 1 ? 'voce' : 'voci'}
                    </span>
                  </div>

                  {/* Elenco Voci della Sezione (Stile Carta Pizzeria) */}
                  <div
                    className={
                      isMetroSection
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                        : 'divide-y divide-stone-200/80'
                    }
                  >
                    {sectionItems.map((item) => {
                      const isHouseSpecialty = item.badges?.includes('Specialità');

                      if (isMetroSection) {
                        return (
                          <article
                            key={item.id}
                            className="p-5 rounded-2xl bg-brand-cream border border-brand-crust/35 flex flex-col justify-between gap-4"
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-3">
                                <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal leading-snug">
                                  {item.name}
                                </h3>
                                <span className="font-serif font-bold text-2xl text-brand-tomato shrink-0 whitespace-nowrap">
                                  {item.priceFormatted}
                                </span>
                              </div>

                              {item.badges && item.badges.length > 0 && (
                                <div className="flex flex-wrap gap-1.5">
                                  {item.badges.map((badge) => (
                                    <span
                                      key={badge}
                                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                                        badge === 'Offerta'
                                          ? 'bg-brand-tomato text-white'
                                          : badge === 'Più Scelta per Gruppi'
                                          ? 'bg-brand-olive text-white'
                                          : 'bg-brand-olive-light text-brand-olive border border-brand-olive/30'
                                      }`}
                                    >
                                      {badge}
                                    </span>
                                  ))}
                                </div>
                              )}

                              {item.description && (
                                <p className="text-xs sm:text-sm text-brand-charcoal/90 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>

                            <div className="pt-3 border-t border-brand-crust/20 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1">
                                {item.allergens.map((algId) => (
                                  <span
                                    key={algId}
                                    title={ALLERGENS_MAP[algId].label}
                                    className="px-1.5 py-0.5 rounded bg-brand-surface border border-brand-crust/25 text-[10px] font-bold text-brand-muted"
                                  >
                                    {ALLERGENS_MAP[algId].shortCode}
                                  </span>
                                ))}
                              </div>

                              <a
                                href={buildItemWhatsAppLink(item.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-xs transition-colors"
                              >
                                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                                <span>Ordina su WhatsApp</span>
                              </a>
                            </div>
                          </article>
                        );
                      }

                      return (
                        <article
                          key={item.id}
                          className={`py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 ${
                            isHouseSpecialty
                              ? 'bg-brand-olive-light/40 -mx-3 px-3 rounded-2xl my-1 border border-brand-olive/25'
                              : ''
                          }`}
                        >
                          {/* Sinistra: Nome, Badge essenziali, Ingredienti */}
                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal leading-snug">
                                {item.name}
                              </h3>

                              {item.badges &&
                                item.badges.map((badge) => (
                                  <span
                                    key={badge}
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                                      badge === 'Specialità'
                                        ? 'bg-brand-olive text-white'
                                        : badge === 'Piccante'
                                        ? 'bg-brand-tomato text-white'
                                        : badge === 'Vegetariana'
                                        ? 'bg-brand-olive-light text-brand-olive border border-brand-olive/30'
                                        : 'bg-brand-crust-light text-brand-crust-dark border border-brand-crust/30'
                                    }`}
                                  >
                                    {badge}
                                  </span>
                                ))}
                            </div>

                            <p className="text-xs sm:text-sm text-brand-charcoal/85 italic leading-relaxed">
                              {item.ingredients.join(', ')}
                            </p>

                            {item.description && (
                              <p className="text-xs font-medium text-brand-olive">
                                {item.description}
                              </p>
                            )}
                          </div>

                          {/* Destra: Allergeni, Prezzo allineato a destra e link rapido Ordina */}
                          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-1 sm:pt-0">
                            <div className="flex items-center gap-1" aria-label="Allergeni">
                              {item.allergens.map((algId) => (
                                <span
                                  key={algId}
                                  title={ALLERGENS_MAP[algId].label}
                                  className="px-1.5 py-0.5 rounded bg-brand-cream border border-brand-crust/20 text-[10px] font-bold text-brand-muted"
                                >
                                  {ALLERGENS_MAP[algId].shortCode}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-3">
                              <span className="font-serif font-bold text-xl sm:text-2xl text-brand-olive whitespace-nowrap">
                                {item.priceFormatted}
                              </span>

                              <a
                                href={buildItemWhatsAppLink(item.name)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-brand-crust/30 bg-brand-cream hover:bg-brand-olive hover:text-white text-brand-olive font-bold text-xs transition-colors"
                                aria-label={`Ordina ${item.name} su WhatsApp`}
                              >
                                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                                <span>Ordina</span>
                              </a>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* Banner Finale Asporto & Torna alla Home */}
            <div className="rounded-3xl bg-brand-crust-light border-2 border-brand-crust/35 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="font-serif font-bold text-2xl text-brand-olive">
                  Hai scelto le tue pizze preferite?
                </h3>
                <p className="text-xs sm:text-sm text-brand-charcoal/85">
                  Prenota ora il tuo tavolo o l’ordine d’asporto su WhatsApp. Ricorda che ogni 10
                  pizze d’asporto, <strong>1 Margherita è in omaggio!</strong>
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
                <a
                  href={BUSINESS_INFO.whatsappLinks.takeawayOrder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-sm shadow-sm transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Ordina Asporto su WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onBackToHome}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-brand-surface hover:bg-brand-olive-light text-brand-olive border border-brand-crust/35 font-bold text-sm transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Torna alla Home</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
