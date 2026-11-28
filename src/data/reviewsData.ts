export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  highlightTag: string;
  source: string;
  verified: boolean;
}

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'review-carla',
    author: 'Carla Sforza Visconti',
    rating: 5,
    text: 'Pizza molto buona, digeribile e croccante, proprietaria simpaticissima e cordiale, locale accogliente e pulito.',
    highlightTag: 'Croccantezza & Accoglienza',
    source: 'Recensione verificata Google Maps',
    verified: true,
  },
  {
    id: 'review-cliente-verificato',
    author: 'Cliente Verificato Google',
    rating: 5,
    text: "Pizza sottile e ben farcita cotta nel forno a legna, atmosfera tranquilla e familiare. Comodo il parcheggio e molto apprezzata la possibilità di mangiare all'aperto.",
    highlightTag: 'Forno a legna & Ambiente familiare',
    source: 'Recensione verificata Google Maps',
    verified: true,
  },
  {
    id: 'review-ospite-pizzeria',
    author: 'Ospite Verificato Google',
    rating: 5,
    text: 'La pizza è perfettamente cotta nel forno a legna e leggerissima da digerire. Ottima la possibilità di scegliere gli impasti speciali senza sovrapprezzo e la Pizza al Metro per le serate in compagnia. Prezzi onesti e servizio gentile.',
    highlightTag: 'Pizza digeribile & Impasti speciali',
    source: 'Recensione verificata Google Maps',
    verified: true,
  },
];

export interface ServiceHighlight {
  id: string;
  title: string;
  description: string;
  iconName: 'flame' | 'wheat' | 'accessibility' | 'paw' | 'sun' | 'users';
  badgeText: string;
}

export const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    id: 'forno-a-legna',
    title: 'Forno a Legna',
    description:
      'Pizza sottile, croccante e ben farcita, cotta su pietra nel forno a legna per garantire fragranza autentica e leggerezza ad ogni trancio.',
    iconName: 'flame',
    badgeText: 'Cottura a Legna',
  },
  {
    id: 'impasti-speciali',
    title: 'Impasti Speciali Senza Sovrapprezzo',
    description:
      'Ogni pizza del listino può essere richiesta allo stesso prezzo anche con impasto Integrale, Senza Lattosio o Senza Lievito.',
    iconName: 'wheat',
    badgeText: 'Alta Digeribilità',
  },
  {
    id: 'dehor-e-asporto',
    title: "Posti all'Aperto & Asporto Veloce",
    description:
      'Piacevole dehor esterno nella bella stagione e servizio pizzeria d’asporto puntuale con tessera fedeltà (ogni 10 pizze, 1 Margherita in omaggio).',
    iconName: 'sun',
    badgeText: 'Dehor & Takeaway',
  },
  {
    id: 'pet-friendly',
    title: "Pet Friendly nell'Area Esterna",
    description:
      "Gli amici a quattro zampe sono i benvenuti nella nostra area esterna (dehor), dove puoi gustare la tua pizza all'aperto in tutta tranquillità insieme al tuo cane.",
    iconName: 'paw',
    badgeText: 'Cani Area Esterna',
  },
  {
    id: 'accessibilita-totale',
    title: 'Senza Barriere Architettoniche',
    description:
      'Ingresso a raso, comodo parcheggio adiacente, sala e servizi igienici completamente accessibili in sedia a rotelle.',
    iconName: 'accessibility',
    badgeText: '100% Accessibile',
  },
  {
    id: 'famiglie-e-gruppi',
    title: 'Ideale per Famiglie e Compagnie',
    description:
      'Ambiente raccolto, pulito e cordiale. Perfetto anche per gruppi con la nostra Pizza al Metro (€ 14 Margherita / € 18 Farcita), i calzoni e la rosticceria.',
    iconName: 'users',
    badgeText: '68 Voci a Listino',
  },
];
