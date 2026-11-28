import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Car,
  Accessibility,
  CalendarCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/menuData';

export const ContactMapSection: React.FC = () => {
  const daysOfWeek = [
    'Lunedì',
    'Martedì',
    'Mercoledì',
    'Giovedì',
    'Venerdì',
    'Sabato',
    'Domenica e Festivi',
  ];

  return (
    <section
      id="dove-siamo"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24 bg-brand-surface border-b border-brand-crust/15 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-brand-olive-light text-brand-olive text-xs font-bold uppercase tracking-widest">
            Orari, Contatti &amp; Mappa
          </span>
          <h2
            id="contact-heading"
            className="font-serif font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-olive tracking-tight"
          >
            Vieni a Trovarci a Caorso
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/85">
            Siamo in <strong>Via Roma 10/B a Caorso (PC)</strong>, facilmente raggiungibili da tutta
            la Bassa Piacentina (Monticelli d’Ongina, Castelvetro Piacentino, Cortemaggiore e
            Piacenza Est) con comodo parcheggio accessibile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Opening Hours & Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Opening Hours Card */}
            <div className="rounded-3xl bg-brand-cream border border-brand-crust/25 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-brand-olive text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-2xl text-brand-olive">
                    Orari di Apertura
                  </h3>
                  <p className="text-xs font-bold text-brand-tomato">
                    Aperti tutti i giorni, anche i festivi
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-brand-crust/15 text-xs sm:text-sm">
                {daysOfWeek.map((day) => (
                  <div key={day} className="py-2.5 flex items-center justify-between gap-2">
                    <dt className="font-semibold text-brand-charcoal">{day}</dt>
                    <dd className="font-bold text-brand-olive text-right">
                      {BUSINESS_INFO.hours.lunch} <span className="text-brand-crust">|</span>{' '}
                      {BUSINESS_INFO.hours.dinner}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 pt-3 border-t border-brand-crust/20 flex items-center gap-2 text-xs text-brand-muted">
                <CalendarCheck className="w-4 h-4 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>
                  Servizio continuato di prenotazione tavoli e ordini d’asporto via WhatsApp.
                </span>
              </div>
            </div>

            {/* Direct Contacts Card */}
            <div className="rounded-3xl bg-brand-olive-light/70 border border-brand-olive/25 p-6 sm:p-8 space-y-4">
              <h3 className="font-serif font-bold text-2xl text-brand-olive">
                Contatti Rapidi &amp; Prenotazioni
              </h3>

              <div className="space-y-3">
                {/* WhatsApp CTA */}
                <a
                  href={BUSINESS_INFO.whatsappLinks.tableReservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-brand-tomato hover:bg-brand-tomato-dark text-white shadow-sm transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-white/90">
                        Chat Diretta WhatsApp
                      </p>
                      <p className="font-bold text-base sm:text-lg">
                        {BUSINESS_INFO.contacts.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white/20 group-hover:bg-white/30">
                    Scrivici →
                  </span>
                </a>

                {/* Landline Phone CTA */}
                <a
                  href={BUSINESS_INFO.contacts.landlineHref}
                  className="flex items-center justify-between p-4 rounded-2xl bg-brand-surface hover:bg-brand-cream border border-brand-crust/30 text-brand-charcoal transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-6 h-6 text-brand-olive shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-brand-muted">
                        Telefono Fisso Locale
                      </p>
                      <p className="font-bold text-base sm:text-lg text-brand-olive">
                        {BUSINESS_INFO.contacts.landlineDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-brand-olive underline underline-offset-4">
                    Chiama ora
                  </span>
                </a>
              </div>

              {/* Address & Parking details */}
              <div className="pt-2 space-y-2 text-xs sm:text-sm text-brand-charcoal/90">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-tomato shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <strong>Indirizzo:</strong> {BUSINESS_INFO.address.full}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Car className="w-4 h-4 text-brand-olive shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    <strong>Parcheggio:</strong> Comodo parcheggio gratuito nelle immediate
                    adiacenze del locale.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Accessibility
                    className="w-4 h-4 text-brand-olive shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Accessibilità:</strong> Ingresso, parcheggio, sala e servizi igienici
                    accessibili in sedia a rotelle.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lazy-loaded Map Embed + Direct Navigator Link */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-3xl bg-brand-cream border-2 border-brand-crust/25 shadow-warm overflow-hidden flex flex-col min-h-[420px]">
              {/* Map Header Bar */}
              <div className="p-4 sm:p-5 bg-brand-surface border-b border-brand-crust/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-brand-tomato shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <div>
                    <p className="font-bold text-sm sm:text-base text-brand-charcoal">
                      {BUSINESS_INFO.name}
                    </p>
                    <p className="text-xs text-brand-muted">{BUSINESS_INFO.address.full}</p>
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-olive hover:bg-brand-olive-dark text-white font-semibold text-xs sm:text-sm transition-colors"
                >
                  <Navigation className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Apri nel Navigatore Google Maps</span>
                </a>
              </div>

              {/* Embedded Lazy Map */}
              <div className="relative flex-1 bg-brand-olive-light/40 min-h-[340px]">
                <iframe
                  title="Mappa stradale di Bar Pizzeria Le Bontà in Via Roma 10/B, Caorso (PC)"
                  src="https://www.google.com/maps?q=Via+Roma+10/B,+29012+Caorso+PC,+Italia&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '360px' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Nearby Towns Local SEO Footer */}
              <div className="p-4 bg-brand-surface border-t border-brand-crust/15 text-xs text-brand-muted flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-brand-charcoal">A pochi minuti da:</strong> Monticelli
                  d’Ongina • Castelvetro Piacentino • Cortemaggiore • San Pietro in Cerro • Piacenza
                  Est
                </span>
                <span className="font-semibold text-brand-olive">Coordinate: 45.0488° N, 9.8736° E</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
