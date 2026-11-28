import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle, Flame } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: '#chi-siamo', label: 'Il Forno a Legna' },
    { href: '#menu', label: 'Menù Pizze' },
    { href: '#recensioni', label: 'Recensioni' },
    { href: '#dove-siamo', label: 'Orari e Dove Siamo' },
  ];

  const baseUrl = import.meta.env.BASE_URL;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-brand-cream/95 backdrop-blur-md shadow-warm border-b border-brand-crust/20 py-2'
          : 'bg-brand-cream border-b border-brand-crust/15 py-2.5 lg:py-3.5'
      }`}
    >
      {/* Skip link per accessibilità WCAG 2.2 AA da tastiera */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-brand-tomato focus:text-white focus:font-semibold focus:rounded-lg focus:shadow-lg"
      >
        Salta al contenuto principale
      </a>

      {/* Top mini-bar informativa: visibile solo su desktop (lg:) per evitare 3 righe su mobile/tablet */}
      <div className="hidden lg:block border-b border-brand-crust/10 pb-2 mb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-brand-charcoal/90">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-brand-olive">
              <Flame className="w-3.5 h-3.5 text-brand-tomato" strokeWidth={1.75} aria-hidden="true" />
              Pizza Sottile a Forno a Legna, Impasti Speciali &amp; Pizza al Metro
            </span>
            <span aria-hidden="true" className="text-brand-crust/40">•</span>
            <span>{BUSINESS_INFO.address.full}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>
              <strong>Aperto tutti i giorni:</strong> {BUSINESS_INFO.hours.lunch} | {BUSINESS_INFO.hours.dinner}
            </span>
            <span aria-hidden="true" className="text-brand-crust/40">•</span>
            <a
              href={BUSINESS_INFO.contacts.landlineHref}
              className="inline-flex items-center gap-1 font-semibold text-brand-olive hover:text-brand-tomato transition-colors"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              Tel. {BUSINESS_INFO.contacts.landlineDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <a
            href="#"
            className="group flex items-center gap-2.5 sm:gap-3 rounded-xl p-1 -ml-1 focus:outline-none shrink-0"
            aria-label="Bar Pizzeria Le Bontà - Torna all'inizio della pagina"
          >
            <div className="relative w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 rounded-full overflow-hidden border-2 border-brand-crust bg-brand-cream flex items-center justify-center shrink-0 shadow-sm group-hover:border-brand-tomato transition-colors">
              <picture className="w-full h-full flex items-center justify-center">
                <source srcSet={`${baseUrl}images/logo-lebonta.avif`} type="image/avif" />
                <img
                  src={`${baseUrl}images/logo-lebonta.avif`}
                  alt="Logo ufficiale Bar Pizzeria Le Bontà Caorso"
                  width={56}
                  height={56}
                  className="w-full h-full object-contain"
                />
              </picture>
            </div>

            <div className="flex flex-col whitespace-nowrap">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest font-semibold text-brand-crust-dark">
                Bar • Pizzeria • Forno a Legna
              </span>
              <span className="font-serif font-bold text-xl sm:text-2xl lg:text-3xl text-brand-olive leading-none tracking-tight">
                Le Bontà
              </span>
            </div>
          </a>

          {/* Desktop Navigation (lg: e superiori) */}
          <nav aria-label="Navigazione principale" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap px-3 xl:px-3.5 py-2 rounded-lg text-sm xl:text-base font-medium text-brand-charcoal hover:text-brand-olive hover:bg-brand-olive-light/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA (lg: e superiori) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={BUSINESS_INFO.contacts.landlineHref}
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 rounded-xl border border-brand-crust/40 text-sm font-semibold text-brand-charcoal hover:bg-brand-crust-light transition-colors"
              aria-label={`Chiama il numero fisso ${BUSINESS_INFO.contacts.landlineDisplay}`}
            >
              <Phone className="w-4 h-4 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>{BUSINESS_INFO.contacts.landlineDisplay}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappLinks.tableReservation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap px-4 xl:px-5 py-2.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-semibold text-sm xl:text-base shadow-sm transition-all"
              aria-label="Prenota un tavolo su WhatsApp (si apre in una nuova finestra)"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Prenota su WhatsApp</span>
            </a>
          </div>

          {/* Mobile & Tablet (< lg) Compact Actions + Accessible Hamburger Button (44x44px WCAG target) */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
            <a
              href={BUSINESS_INFO.contacts.landlineHref}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 rounded-xl border border-brand-crust/35 bg-brand-surface text-brand-olive hover:bg-brand-olive-light transition-colors"
              aria-label={`Chiama il numero fisso ${BUSINESS_INFO.contacts.landlineDisplay}`}
            >
              <Phone className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline ml-1.5 text-xs font-bold text-brand-charcoal whitespace-nowrap">
                {BUSINESS_INFO.contacts.landlineDisplay}
              </span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappLinks.tableReservation}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-semibold text-xs sm:text-sm shadow-sm whitespace-nowrap"
              aria-label="Prenota su WhatsApp"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Prenota</span>
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-xl border border-brand-crust/35 bg-brand-surface text-brand-charcoal hover:bg-brand-olive-light transition-colors"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={isMobileMenuOpen ? 'Chiudi menù di navigazione' : 'Apri menù di navigazione'}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-brand-olive" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-brand-olive" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg) Dropdown Drawer Menu */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Navigazione mobile"
          className="lg:hidden bg-brand-surface border-t border-brand-crust/20 mt-2 px-4 pt-3 pb-5 shadow-warm-lg"
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-semibold text-brand-charcoal hover:bg-brand-olive-light hover:text-brand-olive transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-brand-crust/15 flex flex-col gap-3">
            <div className="px-2 text-xs text-brand-muted space-y-0.5">
              <p className="font-semibold text-brand-olive">
                Aperti tutti i giorni: {BUSINESS_INFO.hours.lunch} | {BUSINESS_INFO.hours.dinner}
              </p>
              <p>{BUSINESS_INFO.address.full}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={BUSINESS_INFO.whatsappLinks.tableReservation}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-semibold text-sm shadow-sm"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Prenota su WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.contacts.landlineHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl border border-brand-crust/40 bg-brand-cream text-brand-charcoal font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Chiama {BUSINESS_INFO.contacts.landlineDisplay}</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
