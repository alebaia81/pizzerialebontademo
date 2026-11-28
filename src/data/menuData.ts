export type MenuCategoryId =
  | 'tutte'
  | 'metro'
  | 'classiche'
  | 'farcite'
  | 'mare'
  | 'calzoni'
  | 'rosticceria';

export type AllergenId =
  | 'glutine'
  | 'lattosio'
  | 'uova'
  | 'pesce'
  | 'molluschi'
  | 'crostacei';

export interface AllergenInfo {
  id: AllergenId;
  label: string;
  shortCode: string;
  description: string;
}

export type MenuItemBadge =
  | 'Specialità'
  | 'Vegetariana'
  | 'Piccante'
  | 'Pizza Bianca'
  | 'Offerta'
  | 'Più Scelta per Gruppi';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'tutte'>;
  price: number;
  priceFormatted: string;
  ingredients: string[];
  description?: string;
  allergens: AllergenId[];
  badges?: MenuItemBadge[];
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  count?: number;
}

export const BUSINESS_INFO = {
  name: 'Bar Pizzeria Le Bontà',
  shortName: 'Pizzeria Le Bontà',
  tagline: 'Pizza sottile e croccante cotta a forno a legna, impasti speciali e Pizza al Metro.',
  address: {
    street: 'Via Roma 10/B',
    postalCode: '29012',
    city: 'Caorso',
    province: 'PC',
    region: 'Emilia-Romagna',
    country: 'IT',
    full: 'Via Roma 10/B, 29012 Caorso (PC)',
  },
  geo: {
    latitude: 45.0488,
    longitude: 9.8736,
  },
  contacts: {
    landlineDisplay: '0523 814270',
    landlineHref: 'tel:+390523814270',
    whatsappDisplay: '+39 348 3842953',
    whatsappShortDisplay: '348 3842953',
    whatsappNumberClean: '393483842953',
  },
  hours: {
    daysLabel: 'Aperti tutti i giorni, anche i festivi (Lunedì – Domenica)',
    lunch: '11:30 – 14:00',
    dinner: '17:30 – 23:00',
    lunchOpen: '11:30',
    lunchClose: '14:00',
    dinnerOpen: '17:30',
    dinnerClose: '23:00',
  },
  whatsappLinks: {
    tableReservation:
      'https://wa.me/393483842953?text=Ciao%20Le%20Bont%C3%A0!%20Vorrei%20prenotare%20un%20tavolo%20per%20%5BNumero%5D%20persone%20il%20giorno%20%5BGiorno%5D%20alle%20ore%20%5BOra%5D.%20Grazie!',
    takeawayOrder:
      "https://wa.me/393483842953?text=Ciao%20Le%20Bont%C3%A0!%20Vorrei%20prenotare%20un%20ordine%20d'asporto%20per%20le%20ore%20%5BOra%5D%3A%20",
    pizzaAlMetro:
      'https://wa.me/393483842953?text=Ciao%20Le%20Bont%C3%A0!%20Vorrei%20prenotare%20una%20Pizza%20al%20Metro%20per%20il%20giorno%20%5BGiorno%5D%20alle%20ore%20%5BOra%5D.%20Grazie!',
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Bar+Pizzeria+Le+Bonta+Via+Roma+10+B+29012+Caorso+PC',
  legalPlaceholder: '[P.IVA E RAGIONE SOCIALE IN FASE DI INSERIMENTO - BOZZA DIMOSTRATIVA]',
} as const;

export function buildItemWhatsAppLink(itemName: string): string {
  const message = `Ciao Le Bontà! Vorrei prenotare un ordine d'asporto per le ore [Ora]: 1x ${itemName}`;
  return `https://wa.me/${BUSINESS_INFO.contacts.whatsappNumberClean}?text=${encodeURIComponent(message)}`;
}

export const PROMOTIONS = {
  specialDoughs: {
    title: 'Impasti Speciali Senza Sovrapprezzo',
    subtitle: 'Disponibili su richiesta allo stesso prezzo di listino per tutte le pizze:',
    options: [
      {
        name: 'Pizza Integrale',
        badge: 'Ricca di fibre',
        description: 'Impasto rustico con farina integrale, leggero e fragrante.',
      },
      {
        name: 'Pizza Senza Lattosio',
        badge: 'Alta digeribilità',
        description: 'Farcita con mozzarella delattosata per chi è intollerante al lattosio.',
      },
      {
        name: 'Pizza Senza Lievito',
        badge: 'Sottile e leggera',
        description: 'Impasto preparato senza lievito aggiunto, ultra sottile e croccante.',
      },
    ],
  },
  pizzaAlMetro: {
    title: 'Offerta Speciale — Pizza al Metro',
    subtitle: 'Ideale da condividere in compagnia al tavolo o da portare a casa per feste e cene in famiglia.',
    items: [
      {
        name: 'Pizza al Metro Margherita',
        price: 14.0,
        priceFormatted: '€ 14,00',
        description: 'Pomodoro e mozzarella filante cotta nel forno a legna.',
      },
      {
        name: 'Pizza al Metro Farcita',
        price: 18.0,
        priceFormatted: '€ 18,00',
        description: 'Personalizzabile con i tuoi gusti preferiti anche divisi a tranci.',
      },
    ],
  },
  loyaltyCard: {
    title: 'Tessera Fedeltà 10 Pizze',
    highlight: 'Ogni 10 pizze... 1 Margherita in omaggio!',
    description:
      'Richiedi la tessera fedeltà in cassa quando ritiri il tuo ordine da asporto: completati i 10 timbri, la prossima Pizza Margherita te la offriamo noi.',
  },
} as const;

export const ALLERGENS_MAP: Record<AllergenId, AllergenInfo> = {
  glutine: {
    id: 'glutine',
    label: 'Glutine',
    shortCode: 'GLU',
    description: 'Cereali contenenti glutine (grano, farina tipo 00 o integrale, panature).',
  },
  lattosio: {
    id: 'lattosio',
    label: 'Latte e Lattosio',
    shortCode: 'LAT',
    description: 'Latte e derivati (mozzarella, bufala, gorgonzola, brie, scamorza, grana). Disponibile variante senza lattosio.',
  },
  uova: {
    id: 'uova',
    label: 'Uova',
    shortCode: 'UOV',
    description: 'Uova e prodotti a base di uova (presenti nella Carbonara e in alcune panature di rosticceria).',
  },
  pesce: {
    id: 'pesce',
    label: 'Pesce',
    shortCode: 'PES',
    description: 'Prodotti a base di pesce (acciughe, tonno).',
  },
  molluschi: {
    id: 'molluschi',
    label: 'Molluschi',
    shortCode: 'MOL',
    description: 'Calamari, cozze, vongole e frutti di mare.',
  },
  crostacei: {
    id: 'crostacei',
    label: 'Crostacei',
    shortCode: 'CRO',
    description: 'Chele di granchio e preparazioni miste ai frutti di mare.',
  },
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'tutte',
    label: 'Tutto il Listino',
    shortLabel: 'Tutti (68)',
    description: 'Esplora tutte le 68 proposte tra Pizza al Metro, pizze a forno a legna, calzoni e rosticceria.',
  },
  {
    id: 'metro',
    label: 'Pizza al Metro',
    shortLabel: 'Pizza al Metro (2)',
    description: 'Formato maxi cotto nel forno a legna, ideale da condividere in famiglia o tra amici.',
  },
  {
    id: 'classiche',
    label: 'Pizze Classiche',
    shortLabel: 'Pizze Classiche (29)',
    description: 'Le grandi classiche sottili, croccanti e cotte nel forno a legna.',
  },
  {
    id: 'farcite',
    label: 'Pizze Farcite & Speciali',
    shortLabel: 'Pizze Farcite (25)',
    description: 'Abbinamenti ricchi, pizze bianche e la nostra Specialità della Casa "Pizza Bontà".',
  },
  {
    id: 'mare',
    label: 'Sapore di Mare',
    shortLabel: 'Sapore di Mare (2)',
    description: 'Pizze con calamari fritti e frutti di mare selezionati.',
  },
  {
    id: 'calzoni',
    label: 'Calzoni al Forno',
    shortLabel: 'Calzoni (3)',
    description: 'Calzoni chiusi a mezzaluna con cuore filante e salsa di pomodoro esterna.',
  },
  {
    id: 'rosticceria',
    label: 'Rosticceria & Fritti',
    shortLabel: 'Rosticceria (7)',
    description: 'Fritti dorati e sfiziosi per accompagnare la pizza o iniziare la serata.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // ==========================================
  // CATEGORIA SPECIALE: PIZZA AL METRO (2 voci)
  // ==========================================
  {
    id: 'metro-1-margherita',
    name: 'Pizza al Metro Margherita',
    category: 'metro',
    price: 14.0,
    priceFormatted: '€ 14,00',
    ingredients: ['pomodoro', 'mozzarella'],
    description: 'Pomodoro, mozzarella. Formato maxi ideale da condividere in famiglia o tra amici.',
    allergens: ['glutine', 'lattosio'],
    badges: ['Offerta', 'Vegetariana'],
  },
  {
    id: 'metro-2-farcita',
    name: 'Pizza al Metro Farcita',
    category: 'metro',
    price: 18.0,
    priceFormatted: '€ 18,00',
    ingredients: ['base pomodoro e mozzarella', 'farcitura a scelta tra i gusti del listino'],
    description:
      'Base pomodoro e mozzarella con farcitura a tua scelta tra i gusti del listino. Formato maxi da condividere.',
    allergens: ['glutine', 'lattosio'],
    badges: ['Più Scelta per Gruppi'],
  },

  // ==========================================
  // CATEGORIA A: PIZZE CLASSICHE (29 voci)
  // ==========================================
  {
    id: 'classiche-1-americana',
    name: 'Americana',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'patatine fritte', 'würstel'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-2-bufalina',
    name: 'Bufalina',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'mozzarella di bufala'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-3-capricciosa',
    name: 'Capricciosa',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'carciofi', 'funghi', 'prosciutto cotto'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-4-carciofi',
    name: 'Carciofi',
    category: 'classiche',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['pomodoro', 'mozzarella', 'carciofi'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-5-funghi',
    name: 'Funghi',
    category: 'classiche',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['pomodoro', 'mozzarella', 'funghi'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-6-gorgonzola',
    name: 'Gorgonzola',
    category: 'classiche',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['pomodoro', 'mozzarella', 'gorgonzola'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-7-margherita',
    name: 'Margherita',
    category: 'classiche',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['pomodoro', 'mozzarella'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-8-marinara',
    name: 'Marinara',
    category: 'classiche',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['pomodoro', 'aglio', 'origano', 'olio'],
    allergens: ['glutine'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-9-napoletana',
    name: 'Napoletana',
    category: 'classiche',
    price: 6.0,
    priceFormatted: '€ 6,00',
    ingredients: ['pomodoro', 'mozzarella', 'acciughe', 'origano'],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'classiche-10-porcini-e-grana',
    name: 'Porcini e Grana',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'porcini', 'grana'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-11-porcini-e-brie',
    name: 'Porcini e Brie',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'porcini', 'brie'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-12-prosciutto-cotto',
    name: 'Prosciutto Cotto',
    category: 'classiche',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['pomodoro', 'mozzarella', 'prosciutto cotto'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-13-prosciutto-crudo',
    name: 'Prosciutto Crudo',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'prosciutto crudo'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-14-prosciutto-e-funghi',
    name: 'Prosciutto e Funghi',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'prosciutto cotto', 'funghi'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-15-pugliese',
    name: 'Pugliese',
    category: 'classiche',
    price: 6.0,
    priceFormatted: '€ 6,00',
    ingredients: ['pomodoro', 'mozzarella', 'cipolla', 'grana'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-16-romana',
    name: 'Romana',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'capperi', 'acciughe', 'origano'],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'classiche-17-rucola',
    name: 'Rucola',
    category: 'classiche',
    price: 6.0,
    priceFormatted: '€ 6,00',
    ingredients: ['pomodoro', 'mozzarella', 'rucola'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-18-salame-piccante',
    name: 'Salame Piccante',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'salame piccante'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'classiche-19-salsiccia',
    name: 'Salsiccia',
    category: 'classiche',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['pomodoro', 'mozzarella', 'salsiccia'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-20-speck',
    name: 'Speck',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'speck'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-21-poker',
    name: 'Poker',
    category: 'classiche',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['4 formaggi', 'melanzane', 'prosciutto cotto', 'funghi (gusti separati)'],
    description: 'Quattro gusti separati sulla stessa pizza.',
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-22-tonno',
    name: 'Tonno',
    category: 'classiche',
    price: 6.0,
    priceFormatted: '€ 6,00',
    ingredients: ['pomodoro', 'mozzarella', 'tonno'],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'classiche-23-tonno-e-cipolle',
    name: 'Tonno e Cipolle',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'tonno', 'cipolle'],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'classiche-24-tonno-e-scamorza',
    name: 'Tonno e Scamorza',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'tonno', 'scamorza'],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'classiche-25-wurstel',
    name: 'Würstel',
    category: 'classiche',
    price: 6.0,
    priceFormatted: '€ 6,00',
    ingredients: ['pomodoro', 'mozzarella', 'würstel'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'classiche-26-parmigiana',
    name: 'Parmigiana',
    category: 'classiche',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'melanzane', 'grana'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-27-verdure',
    name: 'Verdure',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'peperoni', 'zucchine', 'melanzane'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-28-moro',
    name: 'Moro',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'radicchio', 'scamorza', 'grana'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'classiche-29-saporita',
    name: 'Saporita',
    category: 'classiche',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'salamino', 'gorgonzola', 'peperoni'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },

  // ==========================================
  // CATEGORIA B: PIZZE FARCITE (25 voci)
  // ==========================================
  {
    id: 'farcite-1-afrodite',
    name: 'Afrodite',
    category: 'farcite',
    price: 8.5,
    priceFormatted: '€ 8,50',
    ingredients: [
      'pomodoro',
      'mozzarella',
      'salame piccante',
      'olio piccante',
      'scaglie di grana',
      'rucola',
      'pomodorini',
    ],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-2-fattoria',
    name: 'Fattoria',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'pancetta', 'gorgonzola', 'rucola'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-3-tirolese',
    name: 'Tirolese',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'würstel', 'speck', 'salame piccante'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-4-vesuvio',
    name: 'Vesuvio',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella di bufala', 'pomodori', 'rucola'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'farcite-5-fast-pizza',
    name: 'Fast Pizza',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'prosciutto crudo', 'rucola', 'scaglie di grana'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-6-gustosa',
    name: 'Gustosa',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'gorgonzola', 'prosciutto crudo'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-7-diavola',
    name: 'Diavola',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'salame piccante', 'olive nere'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-8-pizza-bonta',
    name: 'Pizza Bontà',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'salsa porcini', 'scamorza'],
    description: 'La Specialità della Casa firmata Pizzeria Le Bontà.',
    allergens: ['glutine', 'lattosio'],
    badges: ['Specialità', 'Vegetariana'],
  },
  {
    id: 'farcite-9-zingara',
    name: 'Zingara',
    category: 'farcite',
    price: 8.5,
    priceFormatted: '€ 8,50',
    ingredients: [
      'pomodoro',
      'mozzarella',
      'prosciutto cotto',
      'funghi',
      'carciofi',
      'capperi',
      'olive nere',
      'salamino piccante',
      'origano',
    ],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-10-egiziana',
    name: 'Egiziana',
    category: 'farcite',
    price: 8.5,
    priceFormatted: '€ 8,50',
    ingredients: [
      'pomodoro',
      'mozzarella',
      'prosciutto cotto',
      'funghi',
      'carciofi',
      'gorgonzola',
      'cipolla',
      'salsiccia',
      'tonno',
      'peperoni',
    ],
    allergens: ['glutine', 'lattosio', 'pesce'],
  },
  {
    id: 'farcite-11-campagnola',
    name: 'Campagnola',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'brie', 'funghi', 'speck'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-12-5-stagioni',
    name: '5 Stagioni',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'prosciutto', 'funghi', 'carciofi', 'würstel'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-13-stella',
    name: 'Stella',
    category: 'farcite',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'radicchio', 'gorgonzola'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'farcite-14-tre-brie',
    name: 'Tre Brie',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'radicchio', 'carciofini', 'brie'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'farcite-15-4-formaggi-bianca',
    name: '4 Formaggi (bianca)',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['mozzarella', 'formaggi misti'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Pizza Bianca', 'Vegetariana'],
  },
  {
    id: 'farcite-16-paesana',
    name: 'Paesana',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'patatine fritte', 'salsiccia', 'würstel'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-17-fume',
    name: 'Fumè',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'scamorza affumicata', 'würstel', 'speck'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-18-piemontese',
    name: 'Piemontese',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'funghi', 'gorgonzola', 'scamorza affumicata'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'farcite-19-maialina',
    name: 'Maialina',
    category: 'farcite',
    price: 8.5,
    priceFormatted: '€ 8,50',
    ingredients: [
      'pomodoro',
      'mozzarella',
      'prosciutto cotto',
      'patatine',
      'würstel',
      'salsiccia',
      'salamino piccante',
    ],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-20-piacentina',
    name: 'Piacentina',
    category: 'farcite',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['pomodoro', 'mozzarella', 'gorgonzola', 'salsiccia', 'pancetta'],
    description: 'Ricca farcitura con gorgonzola, salsiccia e pancetta.',
    allergens: ['glutine', 'lattosio'],
    badges: ['Specialità'],
  },
  {
    id: 'farcite-21-formaggera',
    name: 'Formaggera',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: [
      'pomodoro',
      'mozzarella',
      'mozzarella di bufala',
      'brie',
      'scamorza',
      'grana',
      'gorgonzola',
    ],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },
  {
    id: 'farcite-22-carbonara',
    name: 'Carbonara',
    category: 'farcite',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'uova', 'grana', 'pancetta'],
    allergens: ['glutine', 'lattosio', 'uova'],
  },
  {
    id: 'farcite-23-bomba',
    name: 'Bomba',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'gorgonzola', 'salame piccante', 'cipolla'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Piccante'],
  },
  {
    id: 'farcite-24-pazza',
    name: 'Pazza',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'radicchio', 'scamorza', 'funghi', 'pancetta'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'farcite-25-salsiccia-e-friarielli',
    name: 'Salsiccia e Friarielli (bianca)',
    category: 'farcite',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['mozzarella di bufala', 'salsiccia', 'friarielli'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Pizza Bianca', 'Specialità'],
  },

  // ==========================================
  // CATEGORIA C: SAPORE DI MARE (2 voci)
  // ==========================================
  {
    id: 'mare-1-calamari',
    name: 'Calamari',
    category: 'mare',
    price: 8.0,
    priceFormatted: '€ 8,00',
    ingredients: ['pomodoro', 'mozzarella', 'calamari fritti'],
    allergens: ['glutine', 'lattosio', 'molluschi'],
  },
  {
    id: 'mare-2-frutti-di-mare',
    name: 'Frutti di Mare',
    category: 'mare',
    price: 8.5,
    priceFormatted: '€ 8,50',
    ingredients: ['pomodoro', 'mozzarella', 'olio', 'frutti di mare'],
    allergens: ['glutine', 'lattosio', 'molluschi', 'crostacei', 'pesce'],
  },

  // ==========================================
  // CATEGORIA D: CALZONI (3 voci)
  // ==========================================
  {
    id: 'calzoni-1-calzone-farcito',
    name: 'Calzone Farcito',
    category: 'calzoni',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['mozzarella', 'funghi', 'carciofi', 'prosciutto cotto', 'pomodoro esterno'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'calzoni-2-calzone-liscio',
    name: 'Calzone Liscio',
    category: 'calzoni',
    price: 6.5,
    priceFormatted: '€ 6,50',
    ingredients: ['mozzarella', 'prosciutto cotto', 'pomodoro esterno'],
    allergens: ['glutine', 'lattosio'],
  },
  {
    id: 'calzoni-3-calzone-4-formaggi',
    name: 'Calzone 4 Formaggi',
    category: 'calzoni',
    price: 7.5,
    priceFormatted: '€ 7,50',
    ingredients: ['pomodoro', 'mozzarella', 'grana', 'gorgonzola', 'scamorza', 'pomodoro esterno'],
    allergens: ['glutine', 'lattosio'],
    badges: ['Vegetariana'],
  },

  // ==========================================
  // CATEGORIA E: ROSTICCERIA (7 voci)
  // ==========================================
  {
    id: 'rosticceria-1-calamari-fritti',
    name: 'Calamari Fritti',
    category: 'rosticceria',
    price: 7.0,
    priceFormatted: '€ 7,00',
    ingredients: ['anelli di calamari dorati e croccanti'],
    allergens: ['glutine', 'molluschi'],
  },
  {
    id: 'rosticceria-2-patatine-fritte',
    name: 'Patatine Fritte',
    category: 'rosticceria',
    price: 3.5,
    priceFormatted: '€ 3,50',
    ingredients: ['patate fritte croccanti'],
    allergens: [],
    badges: ['Vegetariana'],
  },
  {
    id: 'rosticceria-3-crocchette-di-patate',
    name: 'Crocchette di Patate',
    category: 'rosticceria',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['crocchette di patate panate e dorate'],
    allergens: ['glutine', 'uova'],
    badges: ['Vegetariana'],
  },
  {
    id: 'rosticceria-4-chele-di-granchio',
    name: 'Chele di Granchio',
    category: 'rosticceria',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['chele di granchio panate e fritte'],
    allergens: ['glutine', 'crostacei', 'pesce'],
  },
  {
    id: 'rosticceria-5-mozzarelline',
    name: 'Mozzarelline',
    category: 'rosticceria',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['bocconcini di mozzarella panati e fritti'],
    allergens: ['glutine', 'lattosio', 'uova'],
    badges: ['Vegetariana'],
  },
  {
    id: 'rosticceria-6-olive-ascolane',
    name: 'Olive Ascolane',
    category: 'rosticceria',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['olive verdi ripiene di carne panate e fritte'],
    allergens: ['glutine', 'uova'],
  },
  {
    id: 'rosticceria-7-nuggets',
    name: 'Nuggets',
    category: 'rosticceria',
    price: 5.0,
    priceFormatted: '€ 5,00',
    ingredients: ['bocconcini di pollo croccanti'],
    allergens: ['glutine', 'uova'],
  },
];
