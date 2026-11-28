import { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ContactMapSection } from './components/ContactMapSection';
import { Footer } from './components/Footer';
import { LegalModals, LegalModalType } from './components/LegalModals';
import { BUSINESS_INFO } from './data/menuData';

export function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-brand-cream text-brand-charcoal selection:bg-brand-olive selection:text-white">
      <Navbar />

      <main id="main-content" className="flex-1 w-full">
        <Hero />
        <AboutSection />
        <MenuSection />
        <ReviewsCarousel />
        <ContactMapSection />
      </main>

      <Footer onOpenModal={(modal) => setActiveLegalModal(modal)} />

      {/* Barra Fissa Mobile/Tablet (< lg) con doppia azione rapida: Chiama (0523 814270) e Prenota WhatsApp */}
      <div
        role="region"
        aria-label="Azioni rapide di contatto e prenotazione"
        className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-brand-surface/95 backdrop-blur-md border-t-2 border-brand-crust/30 px-3 py-2.5 shadow-warm-lg"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS_INFO.contacts.landlineHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2.5 rounded-xl bg-brand-cream border border-brand-crust/40 text-brand-charcoal font-bold text-xs sm:text-sm shadow-sm active:scale-[0.99] transition-transform whitespace-nowrap"
            aria-label={`Chiama il numero fisso ${BUSINESS_INFO.contacts.landlineDisplay}`}
          >
            <Phone className="w-4 h-4 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Chiama {BUSINESS_INFO.contacts.landlineDisplay}</span>
          </a>

          <a
            href={BUSINESS_INFO.whatsappLinks.tableReservation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 py-2.5 rounded-xl bg-brand-tomato hover:bg-brand-tomato-dark text-white font-bold text-xs sm:text-sm shadow-sm active:scale-[0.99] transition-transform whitespace-nowrap"
            aria-label="Prenota su WhatsApp"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Prenota WhatsApp</span>
          </a>
        </div>
      </div>

      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        onOpenModal={(modal) => setActiveLegalModal(modal)}
      />
    </div>
  );
}

export default App;
