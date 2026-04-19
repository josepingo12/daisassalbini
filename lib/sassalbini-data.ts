// ─────────────────────────────────────────────────────────────────
// Sassalbini · contenuti centralizzati (placeholder realistici)
// Tutto da sostituire con i dati reali quando disponibili.
// Marker [DA SOSTITUIRE] dove il dato è inventato.
// ─────────────────────────────────────────────────────────────────

export const brand = {
  name: "Sassalbini",
  surname: "Sassalbini",
  tagline: "Dal 1968, formaggi e salumi con l'amore di una famiglia",
  short: "Dal 1968",
  city: "Castelnuovo Magra",
  region: "Lunigiana",
  founded: 1968,
  currentYear: 2026,
  // [DA SOSTITUIRE] dati di contatto reali
  phone: "+39 0187 000 000",
  email: "info@sassalbini.it",
  facebook: "https://www.facebook.com/daisassalbini",
  vat: "IT 00000000000",
};

export const navigationItems = [
  { title: "Storia", href: "#storia" },
  { title: "Prodotti", href: "#prodotti" },
  { title: "Mercati", href: "#mercati" },
  { title: "Mappa", href: "#mappa" },
  { title: "Recensioni", href: "#recensioni" },
];

// ── Storia / Timeline 1968 → 2026 ──────────────────────────────
export type StoryEvent = {
  year: number;
  title: string;
  body: string;
  generation?: string;
};

export const storyEvents: StoryEvent[] = [
  {
    year: 1968,
    generation: "Prima generazione",
    title: "Nonno Giuseppe apre il banco",
    body:
      "A Sarzana, in piazza Matteotti, Giuseppe Sassalbini espone i primi formaggi della Val di Vara. Una bilancia di ottone, due tavole di castagno, un sorriso. Inizia tutto qui.",
  },
  {
    year: 1985,
    generation: "Seconda generazione",
    title: "Il banco diventa itinerante",
    body:
      "Si aggiungono i salumi artigianali della Lunigiana: lardo di Colonnata, salame nostrano, prosciutti stagionati nelle cantine in pietra. Il furgone gira tre mercati alla settimana.",
  },
  {
    year: 1995,
    generation: "Terza generazione",
    title: "Marco entra in azienda",
    body:
      "Marco Sassalbini, figlio del primo Marco, prende il timone. Studia da casaro, viaggia tra i caseifici toscani e parmensi. Le selezioni si fanno più strette: solo chi conosce la stalla.",
  },
  {
    year: 2010,
    title: "Sei mercati alla settimana",
    body:
      "Il banco arriva fino a Carrara, La Spezia, Massa. Sei piazze, una per giorno feriale. Oltre cinquecento famiglie ci aspettano ogni settimana — alcune da quattro generazioni.",
  },
  {
    year: 2020,
    title: "Solo DOP, IGP e piccoli produttori",
    body:
      "Selezione totale: niente intermediari, solo caseifici e norcinerie sotto le dieci persone. Parmigiano Reggiano 36 mesi, pecorini stagionati in fossa, mortadella IGP di Bologna.",
  },
  {
    year: 2026,
    generation: "Oggi",
    title: "Marco oggi, e il banco online",
    body:
      "Sette mercati settimanali, una community di clienti che ci segue da oltre mezzo secolo, e finalmente un banco anche online: per i ristoranti, per chi è lontano, per chi vuole il sapore di casa.",
  },
];

// ── Prodotti (placeholder e-commerce) ──────────────────────────
export type Product = {
  image: string;
  imgAlt: string;
  name: string;
  price: number;
  salePrice?: number;
  badges: string[];
};

// [DA SOSTITUIRE] Le immagini sono placeholder Picsum con seed deterministici
// (sempre caricano, ma sono foto random). Sostituire con foto reali dei
// prodotti Sassalbini quando disponibili.
export const products: Product[] = [
  {
    image: "https://picsum.photos/seed/pecorino-toscano-dop/900/900",
    imgAlt: "Pecorino Toscano DOP stagionato a forma intera",
    name: "Pecorino Toscano DOP",
    price: 18.5,
    badges: ["DOP", "Stagionato"],
  },
  {
    image: "https://picsum.photos/seed/parmigiano-reggiano-36/900/900",
    imgAlt: "Parmigiano Reggiano stagionato 36 mesi",
    name: "Parmigiano Reggiano 36 mesi",
    price: 28.0,
    salePrice: 24.0,
    badges: ["DOP", "36 mesi"],
  },
  {
    image: "https://picsum.photos/seed/prosciutto-parma-dop/900/900",
    imgAlt: "Prosciutto crudo di Parma DOP intero",
    name: "Prosciutto di Parma DOP",
    price: 32.0,
    badges: ["DOP", "24 mesi"],
  },
  {
    image: "https://picsum.photos/seed/salame-toscano-nostrano/900/900",
    imgAlt: "Salame toscano artigianale tagliato",
    name: "Salame Toscano nostrano",
    price: 19.5,
    badges: ["Artigianale", "Lunigiana"],
  },
  {
    image: "https://picsum.photos/seed/gorgonzola-dolce-dop/900/900",
    imgAlt: "Gorgonzola DOP cremoso",
    name: "Gorgonzola Dolce DOP",
    price: 16.0,
    badges: ["DOP", "Cremoso"],
  },
  {
    image: "https://picsum.photos/seed/lardo-colonnata-igp/900/900",
    imgAlt: "Lardo di Colonnata IGP nelle conche di marmo",
    name: "Lardo di Colonnata IGP",
    price: 38.0,
    badges: ["IGP", "Marmo"],
  },
];

// ── Mercati settimanali ────────────────────────────────────────
export type Market = {
  day: string;
  dayShort: string;
  city: string;
  place: string;
  hours: string;
  closed?: boolean;
  // [DA SOSTITUIRE] Coordinate approssimative — sostituire con quelle esatte del banco
  coords?: [number, number]; // [lat, lng]
};

export const markets: Market[] = [
  {
    day: "Lunedì",
    dayShort: "Lun",
    city: "Sarzana",
    place: "Piazza Matteotti",
    hours: "8:00 — 13:00",
    coords: [44.1138, 9.9633],
  },
  {
    day: "Martedì",
    dayShort: "Mar",
    city: "La Spezia",
    place: "Mercato di Via Garibaldi",
    hours: "8:00 — 13:00",
    coords: [44.1023, 9.8238],
  },
  {
    day: "Mercoledì",
    dayShort: "Mer",
    city: "Carrara",
    place: "Piazza Alberica",
    hours: "8:00 — 13:00",
    coords: [44.0793, 10.0973],
  },
  {
    day: "Giovedì",
    dayShort: "Gio",
    city: "Castelnuovo Magra",
    place: "Piazza Querciola",
    hours: "8:00 — 13:00",
    coords: [44.1006, 10.0151],
  },
  {
    day: "Venerdì",
    dayShort: "Ven",
    city: "Massa",
    place: "Piazza Aranci",
    hours: "8:00 — 13:00",
    coords: [44.0354, 10.1409],
  },
  {
    day: "Sabato",
    dayShort: "Sab",
    city: "Lerici",
    place: "Piazza Garibaldi",
    hours: "7:30 — 13:30",
    coords: [44.0760, 9.9117],
  },
  {
    day: "Domenica",
    dayShort: "Dom",
    city: "Riposo",
    place: "A presto",
    hours: "Chiuso",
    closed: true,
  },
];

// ── Recensioni ─────────────────────────────────────────────────
import type { TestimonialItem } from "@/components/shadcn-studio/blocks/testimonials-component-01/testimonials-component-01";

export const testimonials: TestimonialItem[] = [
  {
    name: "Maria R.",
    role: "Cliente da",
    company: "Sarzana",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-3.png",
    rating: 5,
    content:
      "Il pecorino di Sassalbini è il sapore della mia infanzia. Mio padre ci portava al mercato la domenica e ora ci vado io con i miei figli. Marco è una garanzia.",
  },
  {
    name: "Giuseppe T.",
    role: "Cliente da",
    company: "La Spezia",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-7.png",
    rating: 5,
    content:
      "Vado al mercato apposta per il loro banco. Salumi che non si trovano da nessun'altra parte — il lardo di Colonnata vero, non quello del supermercato.",
  },
  {
    name: "Anna L.",
    role: "Cliente da",
    company: "Carrara",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-5.png",
    rating: 5,
    content:
      "Quattro generazioni di clienti nella mia famiglia: mia nonna comprava da Giuseppe nel '70, oggi compro da Marco. Qualità, gentilezza, parole giuste.",
  },
  {
    name: "Luca M.",
    role: "Enotecario a",
    company: "Massa",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-9.png",
    rating: 5,
    content:
      "Ho aperto un'enoteca e per gli antipasti non compro da nessun altro. Mi consigliano i tagli, mi raccontano le stagionature. Sono la nostra credenziale di qualità.",
  },
  {
    name: "Francesca B.",
    role: "Cliente da",
    company: "Lerici",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-11.png",
    rating: 5,
    content:
      "Marco sa scegliere. Sa quale forma è pronta, qual è ancora giovane, quale aspettare. Non è un banco, è una piccola scuola di gusto al sabato mattina.",
  },
  {
    name: "Davide P.",
    role: "Chef a",
    company: "Sarzana",
    avatar: "https://cdn.shadcnstudio.com/ss-assets/avatar/avatar-15.png",
    rating: 5,
    content:
      "Il mio menù degustazione cambia con le stagionature di Marco. Quando arriva il pecorino di fossa, quando matura il salame nostrano. Lavoriamo insieme da dieci anni.",
  },
];
