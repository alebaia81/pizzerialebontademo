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
    id: 'review-donatella',
    author: 'Donatella',
    rating: 5,
    text: 'La pizza è semplice ma perfettamente cotta e digeribile. La scelta del menù è limitata ma i piatti della tradizione sono una bontà. Consiglio il cinghiale con polenta e la trippa. Prezzi onesti e servizio gentile.',
    highlightTag: 'Pizza digeribile & Piatti della tradizione',
    source: 'Recensione verificata Google Maps',
    verified: true,
  },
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
    title: 'Forno a Legna Tradizionale',
    description:
      'Pizza sottile, croccante e ben farcita, cotta su pietra nel forno a legna. Disponibili senza sovrapprezzo anche gli impasti Integrale, Senza Lattosio e Senza Lievito.',
    iconName: 'flame',
    badgeText: 'Alta digeribilità',
  },
  {
    id: 'cucina-trattoria',
    title: 'Cucina da Trattoria Piacentina',
    description:
      'Piatti caldi della tradizione locale preparati come una volta a pranzo e cena: cinghiale con polenta, trippa alla piacentina e specialità caserecce del giorno.',
    iconName: 'utensils',
    badgeText: 'Pranzo & Cena',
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
      'Gli amici a quattro zampe sono sempre i benvenuti! Puoi pranzare o cenare in tranquillità insieme al tuo cane sia in sala sia nei posti all’aperto.',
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
