import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Flame,
  Award,
  Ruler,
  Utensils,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Leaf,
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

type QuickBadgeFilter = 'all' | 'Vegetariana' | 'Piccante' | 'Pizza Bianca' | 'Specialità';

export const MenuSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('tutte');
  const [searchQuery, setSearchQuery] = useState('');
  const [badgeFilter, setBadgeFilter] = useState<QuickBadgeFilter>('all');
  const [showAllergenLegend, setShowAllergenLegend] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'trattoria') {
      return [];
    }

    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'tutte' || item.category === selectedCategory;

      const matchesBadge =
        badgeFilter === 'all' || (item.badges && item.badges.includes(badgeFilter));

      const matchesSearch =
        normalizedQuery === '' ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(normalizedQuery)) ||
        (item.description && item.description.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesBadge && matchesSearch;
    });
  }, [selectedCategory, badgeFilter, normalizedQuery]);

  const categoryLabelsMap: Record<string, string> = {
    classiche: 'Pizza Classica',
    farcite: 'Pizza Farcita',
    mare: 'Sapore di Mare',
    calzoni: 'Calzone',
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
            Listino Ufficiale Pizzeria &amp; Trattoria
          </span>
          <h2
            id="menu-heading"
            className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-olive tracking-tight"
          >
            Il Nostro Menù Digitale
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/85">
            Tutte le nostre pizze sono cotte nel <strong>forno a legna</strong>. Cerca per nome o
            ingrediente, filtra per categoria e prenota comodamente il tuo tavolo o l’asporto su
            WhatsApp.
          </p>
        </div>

        {/* ============================================================
            3 PROMOTIONAL BANNERS FROM OFFICIAL FLYER (MENU_DATA.md)
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12">
          {/* Banner 1: Impasti Speciali senza sovrapprezzo */}
          <div className="rounded-2xl bg-brand-olive-light/80 border border-brand-olive/25 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-brand-olive font-bold text-xs uppercase tracking-wider mb-2">
                <Leaf className="w-4 h-4 text-brand-tomato shrink-0" aria-hidden="true" />
                <span>Nessun Sovrapprezzo</span>
              </div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-olive mb-1.5">
                {PROMOTIONS.specialDoughs.title}
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal/85 mb-3">
                {PROMOTIONS.specialDoughs.subtitle}
              </p>
              <ul className="space-y-2">
                {PROMOTIONS.specialDoughs.options.map((opt) => (
                  <li
                    key={opt.name}
                    className="p-2.5 rounded-xl bg-brand-surface border border-brand-olive/15 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-xs sm:text-sm text-brand-charcoal">{opt.name}</p>
                      <p className="text-[11px] text-brand-muted">{opt.description}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-brand-olive text-white text-[11px] font-bold shrink-0">
                      Prezzo listino
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Banner 2: Pizza al Metro */}
          <div className="rounded-2xl bg-brand-crust-light border border-brand-crust/30 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-brand-crust-dark font-bold text-xs uppercase tracking-wider mb-2">
                <Ruler className="w-4 h-4 text-brand-tomato shrink-0" aria-hidden="true" />
                <span>Ideale per Famiglie e Compagnie</span>
              </div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-olive mb-1.5">
                {PROMOTIONS.pizzaAlMetro.title}
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal/85 mb-3">
                {PROMOTIONS.pizzaAlMetro.subtitle}
              </p>

              <div className="space-y-2.5 mb-4">
                {PROMOTIONS.pizzaAlMetro.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-brand-surface border border-brand-crust/25 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-sm text-brand-charcoal">{item.name}</p>
                      <p className="text-xs text-brand-muted">{item.description}</p>
                    </div>
                    <span className="font-serif font-bold text-xl text-brand-tomato shrink-0">
                      {item.priceFormatted}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={BUSINESS_INFO.whatsappLinks.pizzaAlMetro}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-brand-olive hover:bg-brand-olive-dark text-white font-semibold text-xs sm:text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Prenota la Pizza al Metro su WhatsApp</span>
            </a>
          </div>

          {/* Banner 3: Tessera Fedeltà 10 Pizze */}
          <div className="rounded-2xl bg-brand-tomato-light border border-brand-tomato/30 p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-brand-tomato font-bold text-xs uppercase tracking-wider mb-2">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Promozione Fedeltà Asporto</span>
              </div>
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-olive mb-1.5">
                {PROMOTIONS.loyaltyCard.title}
              </h3>
              <div className="my-3 p-3.5 rounded-xl bg-brand-tomato text-white shadow-sm">
                <p className="font-serif font-bold text-xl sm:text-2xl leading-snug">
                  {PROMOTIONS.loyaltyCard.highlight}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-brand-charcoal/90 leading-relaxed">
                {PROMOTIONS.loyaltyCard.description}
              </p>

              {/* Visual 10-stamp card representation */}
              <div
                aria-hidden="true"
                className="grid grid-cols-5 gap-1.5 mt-4 p-2.5 rounded-xl bg-brand-surface border border-brand-tomato/20"
              >
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-7 rounded-lg bg-brand-olive-light border border-brand-olive/25 flex items-center justify-center text-[11px] font-bold text-brand-olive"
                  >
                    #{idx + 1}
                  </div>
                ))}
                <div className="h-7 rounded-lg bg-brand-tomato text-white flex items-center justify-center text-[10px] font-bold">
                  OMAGGIO
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            SEARCH BAR & CATEGORY FILTER CONTROLS
           ============================================================ */}
        <div className="bg-brand-cream rounded-3xl p-4 sm:p-6 border border-brand-crust/25 shadow-sm mb-8 space-y-5">
          {/* Search Input + Allergen Toggle */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="menu-search-input" className="sr-only">
                Cerca pizza, calzone, rosticceria o ingrediente
              </label>
              <Search
                className="w-5 h-5 text-brand-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca per nome o ingrediente (es. porcini, bufala, gorgonzola, piccante, calamari...)"
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-brand-surface border border-brand-crust/35 text-brand-charcoal placeholder:text-brand-muted/80 text-sm sm:text-base focus:border-brand-olive"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-brand-muted hover:text-brand-charcoal hover:bg-brand-crust-light"
                  aria-label="Cancella testo di ricerca"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowAllergenLegend((prev) => !prev)}
              aria-expanded={showAllergenLegend}
              aria-controls="allergen-legend-panel"
              className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl border border-brand-crust/35 bg-brand-surface hover:bg-brand-olive-light text-brand-charcoal font-semibold text-xs sm:text-sm shrink-0 transition-colors"
            >
              <ShieldAlert className="w-4 h-4 text-brand-tomato" aria-hidden="true" />
              <span>{showAllergenLegend ? 'Nascondi Allergeni' : 'Legenda Allergeni & Impasti'}</span>
            </button>
          </div>

          {/* Collapsible Allergen Legend */}
          {showAllergenLegend && (
            <div
              id="allergen-legend-panel"
              className="p-4 sm:p-5 rounded-2xl bg-brand-surface border border-brand-crust/25 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-serif font-bold text-lg text-brand-olive">
                  Informazioni sugli Allergeni (Reg. UE 1169/2011)
                </h4>
                <button
                  type="button"
                  onClick={() => setShowAllergenLegend(false)}
                  className="text-xs font-semibold text-brand-muted hover:text-brand-charcoal"
                >
                  Chiudi ✕
                </button>
              </div>
              <p className="text-xs text-brand-muted">
                Prima di ordinare, segnala sempre al nostro personale eventuali allergie o
                intolleranze alimentari. Ricordiamo che sono disponibili{' '}
                <strong className="text-brand-olive">
                  impasto integrale, mozzarella senza lattosio e impasto senza lievito
                </strong>{' '}
                senza sovrapprezzo.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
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

          {/* Category Filter Tabs */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-2">
              Filtra per Categoria:
            </p>
            <div
              role="group"
              aria-label="Filtra il menù per categoria"
              className="flex flex-wrap gap-2"
            >
              {MENU_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all ${
                      isActive
                        ? 'bg-brand-olive text-white shadow-sm'
                        : 'bg-brand-surface text-brand-charcoal border border-brand-crust/25 hover:border-brand-olive hover:bg-brand-olive-light/50'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dietary / Characteristic Sub-filters */}
          {selectedCategory !== 'trattoria' && (
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-brand-crust/15">
              <span className="text-xs font-semibold text-brand-muted mr-1">Filtri rapidi:</span>
              {(
                [
                  { id: 'all', label: 'Tutte le caratteristiche' },
                  { id: 'Specialità', label: '★ Specialità della Casa' },
                  { id: 'Vegetariana', label: '🌿 Vegetariane' },
                  { id: 'Piccante', label: '🌶️ Piccanti' },
                  { id: 'Pizza Bianca', label: '🧀 Pizze Bianche' },
                ] as const
              ).map((pill) => {
                const active = badgeFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setBadgeFilter(pill.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-brand-crust text-white'
                        : 'bg-brand-surface text-brand-charcoal border border-brand-crust/20 hover:bg-brand-crust-light'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Live Status Count for Accessibility */}
        <div
          aria-live="polite"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 px-1"
        >
          <p className="text-sm font-medium text-brand-muted">
            {selectedCategory === 'trattoria' ? (
              <span>Visualizzazione specialità giornaliere dalla nostra Trattoria.</span>
            ) : (
              <>
                Trovate <strong className="text-brand-olive">{filteredItems.length}</strong> voci
                nel listino
                {selectedCategory !== 'tutte' && (
                  <>
                    {' '}
                    nella categoria{' '}
                    <strong className="text-brand-charcoal">
                      {MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
                    </strong>
                  </>
                )}
                {searchQuery && (
                  <>
                    {' '}
                    per la ricerca <strong className="text-brand-tomato">“{searchQuery}”</strong>
                  </>
                )}
              </>
            )}
          </p>

          {(selectedCategory !== 'tutte' || searchQuery !== '' || badgeFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('tutte');
                setSearchQuery('');
                setBadgeFilter('all');
              }}
              className="text-xs font-bold text-brand-tomato hover:text-brand-tomato-dark underline underline-offset-4 w-fit"
            >
              Mostra tutto il listino (66 voci)
            </button>
          )}
        </div>

        {/* ============================================================
            MENU ITEMS GRID
           ============================================================ */}
        {selectedCategory !== 'trattoria' && (
          <>
            {filteredItems.length === 0 ? (
              <div className="rounded-3xl bg-brand-cream border border-brand-crust/25 p-10 text-center max-w-xl mx-auto my-6 space-y-4">
                <p className="font-serif font-bold text-2xl text-brand-olive">
                  Nessuna voce trovata con questi filtri
                </p>
                <p className="text-sm text-brand-muted">
                  Prova a cercare un altro ingrediente (es. <em>mozzarella di bufala</em>,{' '}
                  <em>porcini</em>, <em>salsiccia</em>) oppure azzera i filtri attivi.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('tutte');
                    setSearchQuery('');
                    setBadgeFilter('all');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-olive text-white font-semibold text-sm"
                >
                  Azzera filtri e mostra tutto
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12">
                {filteredItems.map((item) => {
                  const isHouseSpecialty = item.badges?.includes('Specialità');
                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl p-5 transition-all flex flex-col justify-between ${
                        isHouseSpecialty
                          ? 'bg-brand-olive-light/50 border-2 border-brand-olive shadow-warm'
                          : 'bg-brand-cream/70 border border-brand-crust/20 hover:border-brand-crust/50 hover:bg-brand-cream shadow-sm'
                      }`}
                    >
                      <div>
                        {/* Top row: Category pill + badges */}
                        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-crust-dark">
                            {categoryLabelsMap[item.category]}
                          </span>

                          {item.badges && item.badges.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1">
                              {item.badges.map((badge) => (
                                <span
                                  key={badge}
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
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
                          )}
                        </div>

                        {/* Item Name & Price */}
                        <div className="flex items-baseline justify-between gap-3 mb-2">
                          <h3 className="font-serif font-bold text-xl sm:text-2xl text-brand-charcoal leading-snug">
                            {item.name}
                          </h3>
                          <span className="font-serif font-bold text-xl sm:text-2xl text-brand-olive shrink-0">
                            {item.priceFormatted}
                          </span>
                        </div>

                        {/* Ingredients */}
                        <p className="text-xs sm:text-sm text-brand-charcoal/85 italic leading-relaxed">
                          {item.ingredients.join(', ')}
                        </p>

                        {item.description && (
                          <p className="text-xs font-medium text-brand-olive mt-1.5">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Bottom row: Allergens & Quick WhatsApp order */}
                      <div className="mt-4 pt-3 border-t border-brand-crust/15 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1" aria-label="Allergeni presenti">
                          {item.allergens.length > 0 ? (
                            item.allergens.map((algId) => {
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
                            })
                          ) : (
                            <span className="text-[11px] text-brand-muted">Senza glutine/lattosio nativo</span>
                          )}
                        </div>

                        <a
                          href={buildItemWhatsAppLink(item.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-olive hover:text-brand-tomato transition-colors"
                          aria-label={`Ordina ${item.name} da asporto su WhatsApp`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Ordina</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* ============================================================
            CATEGORIA F: DALLA NOSTRA TRATTORIA (PRANZO E CENA)
           ============================================================ */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-olive to-brand-olive-dark text-brand-cream p-6 sm:p-10 shadow-warm-lg mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/15 text-brand-cream text-xs font-bold uppercase tracking-wider">
                <Utensils className="w-3.5 h-3.5 text-brand-tomato-light" aria-hidden="true" />
                <span>Cucina Casereccia • Pranzo e Cena</span>
              </div>

              <h3 className="font-serif font-bold text-3xl sm:text-4xl text-white">
                {PROMOTIONS.trattoriaBox.title}
              </h3>

              <p className="text-base sm:text-lg text-brand-cream/95 leading-relaxed">
                {PROMOTIONS.trattoriaBox.description}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={BUSINESS_INFO.whatsappLinks.trattoriaToday}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Chiedi i Piatti di Oggi su WhatsApp</span>
                </a>

                <a
                  href={BUSINESS_INFO.contacts.landlineHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-brand-cream/10 hover:bg-brand-cream/20 border border-brand-cream/30 text-white font-semibold text-sm sm:text-base transition-colors"
                >
                  <span>Oppure chiama {BUSINESS_INFO.contacts.landlineDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              {PROMOTIONS.trattoriaBox.highlights.map((dish) => (
                <div
                  key={dish.name}
                  className="p-4 rounded-2xl bg-brand-surface/10 backdrop-blur-sm border border-brand-cream/20"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-tomato-light shrink-0" aria-hidden="true" />
                    <h4 className="font-serif font-bold text-xl text-white">{dish.name}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-cream/85 mt-1">{dish.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Takeaway Quick CTA Banner */}
        <div className="rounded-2xl bg-brand-crust-light border border-brand-crust/30 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-brand-tomato text-white items-center justify-center shrink-0">
              <Flame className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-xl sm:text-2xl text-brand-olive">
                Vuoi gustare le nostre pizze a casa tua?
              </h4>
              <p className="text-xs sm:text-sm text-brand-charcoal/85">
                Prenota l’asporto su WhatsApp indicando le pizze scelte e l’orario di ritiro in Via
                Roma 10/B a Caorso. Ricorda di chiedere la <strong>Tessera 10 Pizze</strong>!
              </p>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.whatsappLinks.takeawayOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-sm sm:text-base shadow-sm shrink-0 w-full md:w-auto transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Prenota Asporto su WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
