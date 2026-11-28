import React, { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink, CheckCircle } from 'lucide-react';
import { VERIFIED_REVIEWS } from '../data/reviewsData';
import { BUSINESS_INFO } from '../data/menuData';

export const ReviewsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = VERIFIED_REVIEWS.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
    touchStartX.current = null;
  };

  const currentReview = VERIFIED_REVIEWS[activeIndex];

  return (
    <section
      id="recensioni"
      aria-labelledby="reviews-heading"
      className="py-16 sm:py-20 lg:py-24 bg-brand-cream border-b border-brand-crust/15 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-olive-light text-brand-olive text-xs font-bold uppercase tracking-widest">
            La Parola ai Nostri Ospiti
          </span>
          <h2
            id="reviews-heading"
            className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-olive tracking-tight"
          >
            Recensioni Reali Verificate
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/85">
            Cosa apprezzano di più le famiglie, i lavoratori e gli amici che scelgono{' '}
            <strong>Pizzeria Le Bontà</strong> a Caorso per una pizza sottile e croccante cotta nel
            forno a legna.
          </p>
        </div>

        {/* Accessible Interactive Carousel */}
        <div
          role="region"
          aria-roledescription="carosello"
          aria-label="Carosello delle recensioni verificate Google Maps"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="max-w-4xl mx-auto rounded-3xl bg-brand-surface border-2 border-brand-crust/25 shadow-warm p-6 sm:p-10 lg:p-12 relative focus:outline-none"
        >
          <div className="flex flex-col justify-between space-y-6">
            {/* Top Bar: Tag + Stars */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-olive-light text-brand-olive text-xs sm:text-sm font-bold">
                <CheckCircle className="w-4 h-4 text-brand-tomato" strokeWidth={1.75} aria-hidden="true" />
                {currentReview.highlightTag}
              </span>

              <div
                className="flex items-center gap-1 text-brand-tomato"
                aria-label={`Valutazione: ${currentReview.rating} stelle su 5`}
              >
                {Array.from({ length: currentReview.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 fill-brand-tomato text-brand-tomato"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1.5 text-sm font-bold text-brand-charcoal">5/5</span>
              </div>
            </div>

            {/* Review Quote */}
            <div aria-live="polite" className="relative py-2">
              <Quote
                className="w-10 h-10 text-brand-crust/20 mb-2"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl text-brand-charcoal leading-relaxed">
                “{currentReview.text}”
              </blockquote>
            </div>

            {/* Footer: Author + Navigation Controls */}
            <div className="pt-4 border-t border-brand-crust/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-base sm:text-lg text-brand-olive">
                  {currentReview.author}
                </p>
                <p className="text-xs sm:text-sm text-brand-muted">
                  {currentReview.source} • Recensione {activeIndex + 1} di {total}
                </p>
              </div>

              {/* Controls: Prev / Dots / Next (44x44px minimum WCAG 2.2 touch targets) */}
              <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-xl border border-brand-crust/30 bg-brand-cream hover:bg-brand-olive hover:text-white text-brand-charcoal transition-colors"
                  aria-label="Recensione precedente"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </button>

                <div className="flex items-center gap-1" role="tablist" aria-label="Seleziona recensione">
                  {VERIFIED_REVIEWS.map((rev, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={rev.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Vai alla recensione ${idx + 1} di ${rev.author}`}
                        onClick={() => setActiveIndex(idx)}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2"
                      >
                        <span
                          className={`block h-3 rounded-full transition-all ${
                            isSelected
                              ? 'w-8 bg-brand-tomato'
                              : 'w-3 bg-brand-crust/35 hover:bg-brand-crust'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 rounded-xl border border-brand-crust/30 bg-brand-cream hover:bg-brand-olive hover:text-white text-brand-charcoal transition-colors"
                  aria-label="Recensione successiva"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All 3 Reviews Quick Overview Grid (Desktop convenience) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {VERIFIED_REVIEWS.map((review, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                  isCurrent
                    ? 'bg-brand-surface border-2 border-brand-olive shadow-warm'
                    : 'bg-brand-surface/70 border-brand-crust/20 hover:bg-brand-surface'
                }`}
                aria-label={`Seleziona la recensione di ${review.author}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-brand-olive">
                      {review.highlightTag}
                    </span>
                    <span className="text-xs font-bold text-brand-tomato">★★★★★</span>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-charcoal/90 line-clamp-3 italic">
                    “{review.text}”
                  </p>
                </div>
                <p className="text-xs font-bold text-brand-charcoal mt-3 pt-2 border-t border-brand-crust/15">
                  — {review.author}
                </p>
              </button>
            );
          })}
        </div>

        {/* Discreet link to Google Maps profile */}
        <div className="mt-8 text-center">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-olive hover:text-brand-tomato underline underline-offset-4 transition-colors"
          >
            <span>Leggi tutte le recensioni sulla scheda Google Maps</span>
            <ExternalLink className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
