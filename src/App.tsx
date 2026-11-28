import { useState, useEffect, useCallback } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { FullMenuPage } from './components/FullMenuPage';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ContactMapSection } from './components/ContactMapSection';
import { Footer } from './components/Footer';
import { LegalModals, LegalModalType } from './components/LegalModals';
import { BUSINESS_INFO } from './data/menuData';

function isFullMenuHash(hash: string): boolean {
  return hash === '#/menu' || hash.startsWith('#/menu?');
}

export function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);
  const [isFullMenuOpen, setIsFullMenuOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isFullMenuHash(window.location.hash) : false
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (isFullMenuHash(hash)) {
        setIsFullMenuOpen(true);
        window.scrollTo(0, 0);
      } else {
        setIsFullMenuOpen(false);
        // Se si passa a un'ancora della homepage (es. #chi-siamo, #recensioni, #dove-siamo),
        // attendiamo il render della Home e scorriamo alla sezione richiesta
        if (hash && hash.startsWith('#') && hash !== '#') {
          const targetId = hash.slice(1);
          window.requestAnimationFrame(() => {
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openFullMenu = useCallback(() => {
    if (window.location.hash !== '#/menu') {
      window.location.hash = '#/menu';
    } else {
      setIsFullMenuOpen(true);
      window.scrollTo(0, 0);
    }
  }, []);

  const backToHome = useCallback((targetHash?: string) => {
    if (targetHash && targetHash !== '#') {
      window.location.hash = targetHash;
    } else {
      // Pulisce l'hash #/menu tornando in cima alla Home
      history.pushState('', document.title, window.location.pathname + window.location.search);
      setIsFullMenuOpen(false);
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col bg-brand-cream text-brand-charcoal selection:bg-brand-olive selection:text-white">
      <Navbar
        isFullMenuOpen={isFullMenuOpen}
        onOpenFullMenu={openFullMenu}
        onNavigateHome={backToHome}
      />

      <main id="main-content" className="flex-1 w-full overflow-x-clip">
        {isFullMenuOpen ? (
          <FullMenuPage onBackToHome={() => backToHome()} />
        ) : (
          <>
            <Hero onOpenFullMenu={openFullMenu} />
            <AboutSection onOpenFullMenu={openFullMenu} />
            <MenuSection onOpenFullMenu={openFullMenu} />
            <ReviewsCarousel />
            <ContactMapSection />
          </>
        )}
      </main>

      <Footer
        onOpenModal={(modal) => setActiveLegalModal(modal)}
        onOpenFullMenu={openFullMenu}
        onNavigateHome={backToHome}
      />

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
