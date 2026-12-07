export type PrintKind =
  | "character"
  | "abstract"
  | "type"
  | "orbit"
  | "bloom"
  | "wave"
  | "moon"
  | "grid"
  | "glance"
  | "zigzag"
  | "cup"
  | "tape"
  | "sun";

export interface Product {
  slug: string;
  name: string;
  price: number; // INR
  compareAt?: number;
  collection: string;
  collectionLabel: string;
  print: PrintKind;
  printLabel: string;
  accent: string;
  blurb: string;
  description: string;
  dimensions: string;
  material: string;
  colors: string[];
  care: string;
  availability: "in-stock" | "low-stock" | "sold-out";
  featured?: boolean;
  isDemo: boolean;
  shopifyVariantId?: string; // fill when connected to Shopify
}

export const COLLECTIONS = [
  { slug: "character-club", name: "CHARACTER CLUB", note: "Where the Unexpected lives.", status: "concept" as const },
  { slug: "offbeat", name: "OFFBEAT", note: "Odd shapes, honest humour.", status: "concept" as const },
  { slug: "little-things", name: "LITTLE THINGS", note: "Small prints, big personality.", status: "concept" as const },
  { slug: "after-hours", name: "AFTER HOURS", note: "Made for late-night wanderers.", status: "concept" as const },
  { slug: "culture-studies", name: "CULTURE STUDIES", note: "Observations from the everyday.", status: "concept" as const },
];

export const PRODUCTS: Product[] = [
  {
    slug: "unexpected-one",
    name: "THE UNEXPECTED — No.01",
    price: 1299,
    collection: "character-club",
    collectionLabel: "Character Club",
    print: "character",
    printLabel: "Mascot portrait print",
    accent: "#703C43",
    blurb: "Our first character, mid-thought, refusing to behave.",
    description: "A cream canvas tote carrying the original UNFOLDS mascot in a bold portrait print. Designed in-house, printed in small batches. Front print only — the back stays clean so the artwork does all the talking.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    featured: true,
    isDemo: true,
  },
  {
    slug: "offbeat-orbit",
    name: "OFFBEAT ORBIT",
    price: 1099,
    collection: "offbeat",
    collectionLabel: "Offbeat",
    print: "orbit",
    printLabel: "Orbit geometry print",
    accent: "#777B62",
    blurb: "Planets that missed their meeting.",
    description: "An off-centre orbit composition in olive and ink. For people whose notes app is 90% doodles.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    featured: true,
    isDemo: true,
  },
  {
    slug: "little-things-bloom",
    name: "LITTLE THINGS — Bloom",
    price: 999,
    collection: "little-things",
    collectionLabel: "Little Things",
    print: "bloom",
    printLabel: "Bloom scatter print",
    accent: "#B7A895",
    blurb: "Small flowers. Unreasonably confident.",
    description: "A scattered bloom print in sand and wine. Quiet from a distance, busy up close — like most good ideas.",
    dimensions: "36 × 38 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Sand"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "low-stock",
    isDemo: true,
  },
  {
    slug: "after-hours-moon",
    name: "AFTER HOURS — Moon",
    price: 1199,
    collection: "after-hours",
    collectionLabel: "After Hours",
    print: "moon",
    printLabel: "Moon phase print",
    accent: "#292929",
    blurb: "For the 2 a.m. version of you.",
    description: "Moon phases stacked like a quiet argument. Printed in ink black on natural canvas for the night-shift imagination.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    featured: true,
    isDemo: true,
  },
  {
    slug: "culture-studies-wave",
    name: "CULTURE STUDIES — Wave",
    price: 1149,
    collection: "culture-studies",
    collectionLabel: "Culture Studies",
    print: "wave",
    printLabel: "Wave line print",
    accent: "#777B62",
    blurb: "A study of movement, framed.",
    description: "Continuous wave lines drawn from a single gesture. Part diagram, part daydream.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
  {
    slug: "type-statement",
    name: "TYPE STATEMENT — Wordmark",
    price: 1049,
    collection: "offbeat",
    collectionLabel: "Offbeat",
    print: "type",
    printLabel: "Typography print",
    accent: "#703C43",
    blurb: "The slogan, worn literally.",
    description: "The wordmark set in oversized grotesk type with a printed rule beneath. No illustration needed when the type does the work.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "sold-out",
    isDemo: true,
  },
  {
    slug: "character-club-grid",
    name: "CHARACTER CLUB — Grid",
    price: 1249,
    collection: "character-club",
    collectionLabel: "Character Club",
    print: "grid",
    printLabel: "Character grid print",
    accent: "#B7A895",
    blurb: "Every expression, one grid.",
    description: "The mascot in nine moods, arranged like a contact sheet. Pick your favourite; the bag keeps the rest.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    featured: true,
    isDemo: true,
  },
  {
    slug: "abstract-field",
    name: "ABSTRACT FIELD No.4",
    price: 1199,
    collection: "culture-studies",
    collectionLabel: "Culture Studies",
    print: "abstract",
    printLabel: "Abstract field print",
    accent: "#703C43",
    blurb: "Colour doing whatever it wants.",
    description: "An abstract field in wine, olive and sand. No two angles of it tell the same story.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },

  /* ---- one extra print per world (demo catalogue — edit freely) ---- */
  {
    slug: "unexpected-side-eye",
    name: "THE UNEXPECTED — SIDE EYE",
    price: 1349,
    collection: "character-club",
    collectionLabel: "Character Club",
    print: "glance",
    printLabel: "Side-eye pair print",
    accent: "#703C43",
    blurb: "Two eyes. One very clear opinion.",
    description:
      "The mascot, drawn twice and caught mid-judgement. A wide pair of eyes printed across the front panel of a cream canvas tote — the studio's favourite reaction, made carryable. Front print only.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
  {
    slug: "offbeat-zigzag",
    name: "OFFBEAT ZIGZAG",
    price: 1099,
    collection: "offbeat",
    collectionLabel: "Offbeat",
    print: "zigzag",
    printLabel: "Broken line print",
    accent: "#D96929",
    blurb: "A straight line that changed its mind.",
    description:
      "One stroke, three turns, no apology. A single heavy zigzag with a dotted second pass in brand orange, printed large on the front of the tote.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
  {
    slug: "little-things-cup",
    name: "LITTLE THINGS — CUP",
    price: 1149,
    collection: "little-things",
    collectionLabel: "Little Things",
    print: "cup",
    printLabel: "Morning cup print",
    accent: "#777B62",
    blurb: "Coffee first. Opinions after.",
    description:
      "A small, steady cup with two curls of steam — the quiet object that starts most days. Printed at the centre of the front panel with an olive rule across the middle.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
  {
    slug: "after-hours-tape",
    name: "AFTER HOURS — TAPE",
    price: 1199,
    collection: "after-hours",
    collectionLabel: "After Hours",
    print: "tape",
    printLabel: "Side B cassette print",
    accent: "#B7A895",
    blurb: "Side B, on repeat, past midnight.",
    description:
      "A cassette drawn flat and honest — two reels, a bridge and the words SIDE B, printed on canvas for the walk home. Front print only.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold hand wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
  {
    slug: "culture-studies-sun",
    name: "CULTURE STUDIES — SUN",
    price: 1249,
    collection: "culture-studies",
    collectionLabel: "Culture Studies",
    print: "sun",
    printLabel: "Sun study print",
    accent: "#D96929",
    blurb: "A small sun, carried around.",
    description:
      "Twelve rays and a solid disc in brand orange — a study of the sun as it appears on a tote rather than in the sky. Printed front and centre.",
    dimensions: "38 × 40 cm (approx.)",
    material: "220 GSM canvas cotton",
    colors: ["Natural", "Black"],
    care: "Cold wash inside out. Do not bleach. Dry in shade.",
    availability: "in-stock",
    isDemo: true,
  },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
