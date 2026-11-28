import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

export type LegalModalType = 'privacy' | 'ai-act' | null;

interface LegalModalsProps {
  activeModal: LegalModalType;
  onClose: () => void;
  onOpenModal: (modal: Exclude<LegalModalType, null>) => void;
}

const COOKIE_ACK_STORAGE_KEY = 'lebonta_caorso_cookie_notice_v1';

export const LegalModals: React.FC<LegalModalsProps> = ({
  activeModal,
  onClose,
  onOpenModal,
}) => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    try {
      const ack = window.localStorage.getItem(COOKIE_ACK_STORAGE_KEY);
      if (!ack) {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal !== null) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  const handleDismissBanner = () => {
    try {
      window.localStorage.setItem(COOKIE_ACK_STORAGE_KEY, 'accepted_technical_only');
    } catch {
      // Ignore localStorage restrictions
    }
    setShowBanner(false);
  };

  return (
    <>
      {/* Minimalist GDPR Technical Cookie Notice Banner (positioned above mobile bottom bar on < lg) */}
      {showBanner && (
        <aside
          aria-label="Informativa breve sui cookie tecnici"
          className="fixed bottom-20 lg:bottom-4 left-3 right-3 sm:left-4 sm:right-4 z-40 max-w-4xl mx-auto rounded-2xl bg-brand-charcoal text-brand-cream p-4 sm:p-5 shadow-warm-lg border border-brand-crust/40"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Rispetto della tua Privacy (Zero Cookie di Profilazione)</span>
              </p>
              <p className="text-brand-cream/85 leading-relaxed">
                Questo sito utilizza esclusivamente memoria tecnica locale indispensabile per il
                funzionamento dell’interfaccia e non installa cookie pubblicitari o di tracciamento.
                Consulta l’
                <button
                  type="button"
                  onClick={() => onOpenModal('privacy')}
                  className="underline underline-offset-2 font-semibold text-white hover:text-brand-tomato-light mx-1"
                >
                  Informativa Privacy &amp; Cookie
                </button>{' '}
                e la{' '}
                <button
                  type="button"
                  onClick={() => onOpenModal('ai-act')}
                  className="underline underline-offset-2 font-semibold text-white hover:text-brand-tomato-light ml-1"
                >
                  Nota EU AI Act
                </button>
                .
              </p>
            </div>

            <button
              type="button"
              onClick={handleDismissBanner}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-xs sm:text-sm shrink-0 w-full sm:w-auto transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Ho capito</span>
            </button>
          </div>
        </aside>
      )}

      {/* Custom Accessible Modal Dialog */}
      {activeModal !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/75 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="relative w-full max-w-2xl rounded-3xl bg-brand-surface border-2 border-brand-crust/30 shadow-warm-lg overflow-hidden my-8">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 bg-brand-cream border-b border-brand-crust/20 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-olive text-white flex items-center justify-center shrink-0">
                  {activeModal === 'privacy' ? (
                    <ShieldCheck className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Cpu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h2
                    id="legal-modal-title"
                    className="font-serif font-bold text-2xl sm:text-3xl text-brand-olive"
                  >
                    {activeModal === 'privacy'
                      ? 'Informativa Privacy & Cookie Policy'
                      : 'Nota di Trasparenza EU AI Act'}
                  </h2>
                  <p className="text-xs text-brand-muted">
                    {BUSINESS_INFO.name} — {BUSINESS_INFO.address.full}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                autoFocus
                className="p-2 rounded-xl border border-brand-crust/30 text-brand-charcoal hover:bg-brand-olive-light transition-colors"
                aria-label="Chiudi finestra modale"
              >
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto space-y-5 text-sm text-brand-charcoal/90 leading-relaxed">
              {activeModal === 'privacy' ? (
                <>
                  <div className="p-4 rounded-2xl bg-brand-crust-light border border-brand-crust/30 text-xs sm:text-sm">
                    <p className="font-bold text-brand-olive mb-1">
                      1. Titolare del Trattamento (Stato Bozza Dimostrativa)
                    </p>
                    <p>
                      <strong>{BUSINESS_INFO.name}</strong> — Sede operativa:{' '}
                      {BUSINESS_INFO.address.full}.<br />
                      Dati fiscali:{' '}
                      <strong className="text-brand-tomato">
                        {BUSINESS_INFO.legalPlaceholder}
                      </strong>
                      <br />
                      Telefono: {BUSINESS_INFO.contacts.landlineDisplay} | Cellulare / WhatsApp:{' '}
                      {BUSINESS_INFO.contacts.whatsappDisplay}.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      2. Tipologia di Dati Trattati e Finalità
                    </h3>
                    <p>
                      Il presente sito web ha natura puramente informativa e vetrina. Non sono
                      presenti moduli di registrazione utenti, sistemi di pagamento online, database
                      cloud esterni o newsletter.
                    </p>
                    <p>
                      Qualora l’utente scelga volontariamente di cliccare sui pulsanti{' '}
                      <strong>“Prenota su WhatsApp”</strong> o sul numero telefonico, verrà
                      reindirizzato rispettivamente all’applicazione WhatsApp (Meta Platforms Ireland
                      Ltd.) o al compositore telefonico del proprio dispositivo per inviare una
                      richiesta diretta di prenotazione tavolo o ordine d’asporto. I dati comunicati
                      (nome, numero di telefono, orario e contenuto dell’ordine) sono utilizzati
                      esclusivamente per rispondere alla richiesta del cliente.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      3. Cookie Policy (Nessun Cookie di Profilazione)
                    </h3>
                    <p>
                      Questo sito <strong>non utilizza cookie di profilazione, marketing o analitici</strong>{' '}
                      di prima o terza parte. Viene impiegata unicamente una chiave tecnica locale (
                      <code>localStorage: {COOKIE_ACK_STORAGE_KEY}</code>) sul browser dell’utente al
                      solo scopo di memorizzare la presa visione del banner informativo.
                    </p>
                    <p>
                      La sezione “Dove Siamo” incorpora in modalità <em>lazy-loading</em> una mappa
                      informativa di Google Maps per agevolare la localizzazione di Via Roma 10/B a
                      Caorso (PC).
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      4. Diritti dell’Interessato (Artt. 15-22 GDPR - Reg. UE 2016/679)
                    </h3>
                    <p>
                      L’interessato ha il diritto di chiedere in qualsiasi momento al Titolare del
                      Trattamento la conferma dell’esistenza di propri dati personali, la rettifica
                      o la cancellazione degli stessi rivolgendosi direttamente ai recapiti
                      telefonici o presso la sede del locale in Via Roma 10/B, 29012 Caorso (PC).
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="p-4 rounded-2xl bg-brand-olive-light border border-brand-olive/30 text-xs sm:text-sm">
                    <p className="font-bold text-brand-olive mb-1">
                      Conformità al Regolamento (UE) 2024/1689 (EU AI Act - Art. 50)
                    </p>
                    <p>
                      In ottemperanza agli obblighi di trasparenza previsti dall’Unione Europea
                      sull’uso di sistemi di Intelligenza Artificiale, forniamo una dichiarazione
                      chiara sulle tecnologie impiegate nella realizzazione di questa interfaccia
                      digitale.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      1. Sviluppo Assistito e Supervisione Umana
                    </h3>
                    <p>
                      L’architettura del codice sorgente (React 19, TypeScript e Tailwind CSS),
                      l’ottimizzazione dell’accessibilità WCAG 2.2 AA e le illustrazioni vettoriali /
                      grafiche di supporto sono state sviluppate con il supporto di strumenti di
                      Intelligenza Artificiale generativa sotto <strong>verifica e revisione umana</strong>.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      2. Autenticità dei Dati Commerciali e delle Recensioni
                    </h3>
                    <p>
                      Tutte le informazioni commerciali presenti sul sito — incluse le{' '}
                      <strong>68 voci del listino ufficiale, i prezzi, gli ingredienti, gli orari di apertura (11:30–14:00 e 17:30–23:00 tutti i giorni)</strong>,
                      le promozioni (Pizza al Metro, Impasti Speciali, Tessera Fedeltà 10 Pizze) e le
                      recensioni dei clienti — sono <strong>reali, non generate artificialmente</strong> e
                      provengono direttamente dal listino ufficiale e dalla scheda pubblica di{' '}
                      <strong>{BUSINESS_INFO.name}</strong>.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-xl text-brand-olive">
                      3. Assenza di Chatbot o Profilazione Automatizzata
                    </h3>
                    <p>
                      Su questo sito <strong>non sono attivi chatbot AI</strong>, sistemi di
                      riconoscimento biometrico, profilazione comportamentale o processi decisionali
                      automatizzati. Tutte le prenotazioni e le comunicazioni su WhatsApp o telefono
                      avvengono direttamente con il personale umano del locale a Caorso.
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 bg-brand-cream border-t border-brand-crust/20 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenModal(activeModal === 'privacy' ? 'ai-act' : 'privacy')
                }
                className="text-xs sm:text-sm font-bold text-brand-olive hover:text-brand-tomato underline underline-offset-4"
              >
                {activeModal === 'privacy'
                  ? 'Leggi anche: Nota di Trasparenza EU AI Act →'
                  : 'Leggi anche: Informativa Privacy & Cookie Policy →'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-brand-olive hover:bg-brand-olive-dark text-white font-bold text-xs sm:text-sm transition-colors"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
