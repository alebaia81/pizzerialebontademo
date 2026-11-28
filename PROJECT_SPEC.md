# PROJECT SPECIFICATION — Pizzeria "Le Bontà" (Caorso, PC)

## 1. Obiettivo e Contesto
Sito web vetrina responsive, ad alte prestazioni e local-SEO oriented per **Bar Pizzeria Le Bontà** a Caorso (PC).
- **Scopo attuale:** Bozza dimostrativa (pre-vendita) da ospitare su GitHub Pages.
- **Target:** Famiglie, gruppi e lavoratori della Bassa Piacentina (Caorso, Monticelli d'Ongina, Castelvetro Piacentino, Cortemaggiore, Piacenza Est).
- **Call to Action principale:** Apertura diretta chat WhatsApp con messaggio precompilato per prenotazione tavolo o asporto (nessun carrello e-commerce, nessun form complesso, nessuna integrazione Supabase).

## 2. Stack Tecnico & Vincoli Architetturali
- **Framework:** React 19 + Vite + TypeScript + Tailwind CSS.
- **Routing:** Single Page Application (SPA) con navigazione fluida ad ancore (`#chi-siamo`, `#menu`, `#recensioni`, `#dove-siamo`).
- **Deploy Target (Fase Demo):** GitHub Pages. Configurare `vite.config.ts` con `base: '/pizzerialebontademo/'`.
- **Asset & Performance:** Tutte le immagini (logo, foto locale, foto forno a legna) devono essere servite esclusivamente in formato `.avif` ottimizzato (con fallback sicuro e dimensioni esplicite `width`/`height` per evitare Cumulative Layout Shift).
- **Zero dipendenze SaaS:** Nessun servizio esterno a pagamento (no Iubenda, no widget recensioni di terze parti).

## 3. Identità Visiva & Design System
Palette estratta dal logo ufficiale ("Pizzeria Le Bontà"):
- **Background primario:** Bianco caldo / Panna pergamena (`#FAF8F5` e `#FFFFFF`).
- **Colore Primario (Brand & Titoli):** Verde Oliva Scuro (`#4A5335`).
- **Colore Secondario (Accenti & Bordi):** Marrone Crosta / Legno Forno (`#8C6239`).
- **Colore CTA / Dettagli:** Rosso Pomodoro (`#C83E2B`) con testo bianco ad alto contrasto.
- **Testo principale:** Antracite caldo (`#262421`).
- **Tipografia:**
  - Headings: Font Serif classico ed elegante (es. *Cormorant Garamond* o *Playfair Display*) per richiamare il lettering del logo.
  - Body & UI: Font Sans-serif pulito e altamente leggibile (es. *Plus Jakarta Sans* o *Inter*).

## 4. Struttura delle Sezioni (One-Page Layout)
1. **Header Sticky & Navbar:**
   - Logo "Le Bontà" a sinistra.
   - Link rapidi: *Il Forno a Legna*, *Menù Pizze*, *Recensioni*, *Orari e Dove Siamo*.
   - Bottone CTA primario: **"Prenota su WhatsApp"** (`https://wa.me/393483842953?text=...`).
2. **Hero Section:**
   - Headline emozionale: *"Pizza sottile e croccante cotta a forno a legna, impasti speciali e Pizza al Metro."*
   - Sottotitolo con focus su Caorso, ambiente familiare, forno a legna, calzoni e rosticceria.
   - Doppio bottone: CTA WhatsApp (primario) + "Sfoglia il Menù" (secondario).
   - Badge rapidi: *Forno a Legna*, *Impasti Speciali*, *Posti all'Aperto*, *Pet Friendly*.
3. **Chi Siamo & Punti di Forza (Cosa Aspettarsi):**
   - **Forno a Legna & Impasti Speciali:** Pizza sottile, croccante e ben farcita cotta nel forno a legna, disponibile senza sovrapprezzo anche con impasto Integrale, Senza Lattosio e Senza Lievito.
   - **Pizza al Metro, Calzoni & Rosticceria:** Formato Pizza al Metro ideale da condividere, calzoni farciti al forno e sfizi di rosticceria dorati e croccanti.
   - **Atmosfera & Servizi:** Ambiente raccolto e tranquillo ideale per famiglie e gruppi, consumo sul posto, servizio d'asporto con tessera fedeltà e dehor/posti all'aperto.
   - **Accessibilità & Comfort:** Ingresso, parcheggio e servizi igienici completamente accessibili in sedia a rotelle. Cani ammessi nell'area esterna (dehor).
   - **Affluenza (Consiglio smart per i clienti):** Tranquillo nei giorni feriali e a pranzo; più vivace la domenica sera (consigliata prenotazione).
4. **Menù Digitale Interattivo:**
   - Dati caricati da `src/data/menuData.ts` (generato da `MENU_DATA.md`).
   - Filtri rapidi per categoria (*Pizze Classiche*, *Pizze Farcite*, *Sapore di Mare*, *Calzoni*, *Rosticceria*) + barra di ricerca istantanea per ingrediente o nome.
   - Indicazione chiara degli allergeni principali e possibilità di impasti speciali e Pizza al Metro.
   - Banner inferiore al menù con CTA rapida per ordinare l'asporto via WhatsApp.
5. **Carosello Recensioni Reali:**
   - Slider accessibile (controllabile anche da tastiera e swipe) con le migliori recensioni verificate Google (stelline 5/5, nome autore, testo estratto focalizzato su pizza, croccantezza, digeribilità e accoglienza).
   - Link discreto alla scheda Google per leggere tutte le recensioni.
6. **Orari, Contatti & Mappa:**
   - Indirizzo: **Via Roma 10/B, 29012 Caorso (PC)**.
   - Orari: **Aperto tutti i giorni (anche i festivi)** — Pranzo `11:30 – 14:00` | Cena `17:30 – 23:00`.
   - Telefono fisso cliccabile (`tel:+390523814270`) + WhatsApp (`348 3842953`).
   - Mappa embed leggera (lazy-loaded) + link diretto a Google Maps per il navigatore.
7. **Footer, Compliance & Dati Legali (Bozza):**
   - Riepilogo contatti e orari.
   - Placeholder evidenziato per Ragione Sociale e Partita IVA (`[P.IVA IN FASE DI INSERIMENTO - BOZZA DIMOSTRATIVA]`).
   - Link a modali interne per **Privacy & Cookie Policy** (nessun cookie di profilazione attivo) e **Nota di Trasparenza EU AI Act**.

## 5. SEO Locale, Accessibilità (WCAG 2.2) & Compliance
- **Dati Strutturati (JSON-LD):** Iniettare nello `<head>` lo schema `["FoodEstablishment", "LocalBusiness"]` completo (`name`, `image`, `address`, `geo`, `telephone`, `openingHoursSpecification` per tutti i 7 giorni, `servesCuisine: ["Pizza", "Pizzeria", "Rosticceria"]`, `acceptsReservations: "True"`, `amenityFeature` per accessibilità sedia a rotelle, posti all'aperto e cani ammessi).
- **Meta Tag & OpenGraph:** Title e Description ottimizzati per *"Pizzeria Le Bontà | Caorso (PC) - Pizza a Forno a Legna, Pizza al Metro e Rosticceria"*.
- **Accessibilità WCAG 2.2 AA:**
  - Contrasto colori verificato (minimo 4.5:1 su tutti i testi).
  - Navigazione completa da tastiera (`focus-visible` ben visibile), `aria-label` su tutti i bottoni icona, controlli carosello e filtri menu.
  - Rispetto di `prefers-reduced-motion` per le animazioni.
- **GDPR & EU AI Act:**
  - Banner informativo minimalista (solo cookie tecnici locali per memorizzare la chiusura del banner).
  - Modale dedicata con informativa privacy predisposta per l'inserimento dei dati del Titolare del Trattamento e nota di trasparenza sull'uso di tecnologie AI nello sviluppo dell'interfaccia.
