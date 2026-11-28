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
  iconName: 'flame' | 'utensils' | 'accessibility' | 'dog' | 'sun' | 'users';
  badgeText: string;
}

export const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    id: 'forno-a-legna',
    title: 'Forno a Legna',
    description:
      'Pizza sottile, croccante e ben farcita, cotta su pietra nel forno a legna. Disponibili senza sovrapprezzo anche gli impasti Integrale, Senza Lattosio e Senza Lievito.',
    iconName: 'flame',
    badgeText: 'Alta digeribilità',
  },
  {
    id: 'rosticceria-e-calzoni',
    title: 'Calzoni & Rosticceria',
    description:
      'Oltre alle 54 pizze classiche, farcite e di mare, sforniamo calzoni filanti e sfizi di rosticceria dorati e croccanti (calamari fritti, olive ascolane, mozzarelline e patatine).',
    iconName: 'utensils',
    badgeText: '66 Voci a Listino',
  },
  {
    id: 'accessibilita-totale',
    title: 'Accessibilità Sedia a Rotelle',
    description:
      'Nessuna barriera architettonica: ingresso a raso, comodo parcheggio adiacente, sala interna e servizi igienici completamente accessibili in sedia a rotelle.',
    iconName: 'accessibility',
    badgeText: '100% Accessibile',
  },
  {
    id: 'pet-friendly',
    title: 'Locale Pet Friendly',
    description:
      'Gli amici a quattro zampe sono sempre i benvenuti! Puoi gustare la tua pizza in tranquillità insieme al tuo cane sia in sala sia nei posti all’aperto.',
    iconName: 'dog',
    badgeText: 'Cani ammessi',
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
    id: 'famiglie-e-gruppi',
    title: 'Ideale per Famiglie e Compagnie',
    description:
      'Ambiente raccolto, pulito e cordiale. Perfetto anche per gruppi con la nostra Pizza al Metro (€ 14 Margherita / € 18 Farcita).',
    iconName: 'users',
    badgeText: 'Pizza al Metro',
  },
];
