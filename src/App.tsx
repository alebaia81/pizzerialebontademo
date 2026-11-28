import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { ContactMapSection } from './components/ContactMapSection';
import { Footer } from './components/Footer';
import { LegalModals, LegalModalType } from './components/LegalModals';

export function App() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream text-brand-charcoal selection:bg-brand-olive selection:text-white">
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection />
        <ReviewsCarousel />
        <ContactMapSection />
      </main>

      <Footer onOpenModal={(modal) => setActiveLegalModal(modal)} />

      <LegalModals
        activeModal={activeLegalModal}
        onClose={() => setActiveLegalModal(null)}
        onOpenModal={(modal) => setActiveLegalModal(modal)}
      />
    </div>
  );
}

export default App;
