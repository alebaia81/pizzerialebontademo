import React from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  Cpu,
  Flame,
  ArrowUp,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';
import { LegalModalType } from './LegalModals';

interface FooterProps {
  onOpenModal: (modal: Exclude<LegalModalType, null>) => void;
  onOpenFullMenu?: () => void;
  onNavigateHome?: (targetHash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenModal,
  onOpenFullMenu,
  onNavigateHome,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-charcoal text-brand-cream pt-14 pb-28 lg:pb-16 border-t-4 border-brand-crust">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-brand-cream/15">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-brand-cream border-2 border-brand-crust overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}images/logo-lebonta.avif`}
                  alt="Logo Bar Pizzeria Le Bontà"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-widest text-brand-crust-light/80 font-semibold">
                  Bar • Pizzeria • Forno a Legna
                </p>
                <p className="font-serif font-bold text-2xl sm:text-3xl text-white leading-none">
                  {BUSINESS_INFO.name}
                </p>
              </div>
            </div>

            <p className="text-sm text-brand-cream/85 leading-relaxed max-w-md">
              Pizza sottile e croccante cotta nel forno a legna (anche con impasto integrale, senza
              lattosio e senza lievito senza sovrapprezzo), Pizza al Metro, calzoni farciti e
              rosticceria nel cuore di Caorso (PC).
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-olive/40 border border-brand-olive text-xs text-brand-cream">
              <Flame className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span>Tessera Fedeltà Asporto: Ogni 10 pizze, 1 Margherita in omaggio!</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif font-bold text-xl text-white">Navigazione Rapida</h3>
            <ul className="space-y-2 text-sm text-brand-cream/85">
              <li>
                <a
                  href="#chi-siamo"
                  onClick={(e) => {
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome('#chi-siamo');
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Il Forno a Legna &amp; Impasti Speciali
                </a>
              </li>
              <li>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    if (onOpenFullMenu) {
                      e.preventDefault();
                      onOpenFullMenu();
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Menù Completo Pizze &amp; Rosticceria (68 Voci)
                </a>
              </li>
              <li>
                <a
                  href="#/menu"
                  onClick={(e) => {
                    if (onOpenFullMenu) {
                      e.preventDefault();
                      onOpenFullMenu();
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Pizza al Metro &amp; Tessera Fedeltà
                </a>
              </li>
              <li>
                <a
                  href="#recensioni"
                  onClick={(e) => {
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome('#recensioni');
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Recensioni Clienti Verificate
                </a>
              </li>
              <li>
                <a
                  href="#dove-siamo"
                  onClick={(e) => {
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome('#dove-siamo');
                    }
                  }}
                  className="hover:text-white transition-colors"
                >
                  Orari, Mappa e Come Raggiungerci
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contacts & Updated Hours */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-serif font-bold text-xl text-white">Contatti &amp; Orari Ufficiali</h3>
            <ul className="space-y-2.5 text-sm text-brand-cream/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-tomato shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-tomato shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Aperto tutti i giorni (anche festivi):</p>
                  <p>
                    Pranzo: <strong>{BUSINESS_INFO.hours.lunch}</strong> | Cena:{' '}
                    <strong>{BUSINESS_INFO.hours.dinner}</strong>
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.contacts.landlineHref}
                  className="hover:text-white underline underline-offset-4"
                >
                  Telefono Fisso: {BUSINESS_INFO.contacts.landlineDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.whatsappLinks.tableReservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 font-semibold"
                >
                  WhatsApp Prenotazioni: {BUSINESS_INFO.contacts.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Placeholder & Compliance Modals Bar */}
        <div className="pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-brand-cream/80">
          <div className="space-y-2">
            <div className="inline-block px-3 py-1.5 rounded-lg bg-brand-tomato/25 border border-brand-tomato text-white font-mono text-xs font-bold">
              {BUSINESS_INFO.legalPlaceholder}
            </div>
            <p>
              © {currentYear} {BUSINESS_INFO.name} — {BUSINESS_INFO.address.full}. Tutti i diritti
              riservati.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('privacy')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-surface/10 hover:bg-brand-surface/20 text-white font-semibold transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-brand-tomato" strokeWidth={1.75} aria-hidden="true" />
              <span>Privacy &amp; Cookie Policy</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('ai-act')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-surface/10 hover:bg-brand-surface/20 text-white font-semibold transition-colors"
            >
              <Cpu className="w-4 h-4 text-brand-tomato" strokeWidth={1.75} aria-hidden="true" />
              <span>Trasparenza EU AI Act</span>
            </button>

            <a
              href="#"
              aria-label="Torna all'inizio della pagina"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-brand-cream/25 hover:bg-brand-surface/10 text-brand-cream transition-colors"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Torna su</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
