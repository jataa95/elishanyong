/** All copy that is likely to change lives here. */

export const site = {
  name: "Elisha Nyong",
  handle: "@elishanyong",
  instagram: "https://www.instagram.com/elishanyong/",
  message: "https://ig.me/m/elishanyong",
  place: "Lagos, Nigeria",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://elishanyong.vercel.app",
};

export type View = { src: string; w: number; h: number; alt: string };

export type Work = {
  id: string;
  title: string;
  medium?: string;
  size?: string;
  /** Width and height in centimetres, used to hang the work to scale. */
  cm?: [number, number];
  year?: string;
  views: [View, ...View[]];
};

export const works = {
  refuge: {
    id: "refuge",
    title: "The Last Refuge",
    medium: "Oil on linen",
    size: "122 × 153 cm",
    cm: [122, 153],
    year: "2026",
    views: [
      { src: "/works/last-refuge.webp", w: 2000, h: 2619, alt: "The Last Refuge: a woman holds pale cloth to her chest in a dark curtained room, gold silk across her lap, a smoking candle, books, a stringed instrument and a globe behind her" },
      { src: "/works/last-refuge-still-life.webp", w: 1900, h: 2489, alt: "Detail of The Last Refuge: candle, brass candlestick, red books, a stringed instrument and a globe" },
    ],
  },
  ontology: {
    id: "ontology",
    title: "Ontology of Self-Return",
    views: [
      { src: "/works/ontology.webp", w: 1432, h: 1562, alt: "Ontology of Self-Return: a woman turns her bare back to us, wrapped in ochre cloth, between blue curtains banded with gold symbols and a smoking candle" },
      { src: "/works/ontology-exhibition.webp", w: 1440, h: 1572, alt: "A visitor in a patterned headscarf studies Ontology of Self-Return on a gallery wall" },
    ],
  },
  yellow: {
    id: "yellow",
    title: "Yellow Ambitions",
    medium: "Oil on linen",
    size: "42 × 45 in",
    cm: [106.7, 114.3],
    year: "2025",
    views: [
      { src: "/works/yellow-ambitions.webp", w: 1500, h: 1607, alt: "Yellow Ambitions: a woman in a deep teal wrap rests her arm across a bright yellow cushion and meets our gaze" },
      { src: "/works/yellow-ambitions-detail.webp", w: 1440, h: 1914, alt: "Closer view of Yellow Ambitions showing thick paint on the cushion and light on the skin" },
    ],
  },
  catatonic: {
    id: "catatonic",
    title: "Catatonic II",
    medium: "Oil on linen",
    year: "2023",
    views: [
      { src: "/works/catatonic-ii.webp", w: 1440, h: 1597, alt: "Catatonic II: a woman in a pale wrap and a red torque looks away from us as three swallows fly around her" },
    ],
  },
  shape: {
    id: "shape",
    title: "The Shape of Becoming",
    medium: "Graphite and charcoal on paper",
    size: "36 × 40 in",
    cm: [91.4, 101.6],
    year: "2026",
    views: [
      { src: "/works/shape-of-becoming.webp", w: 1426, h: 1560, alt: "The Shape of Becoming: a finely rendered drawing of a woman tying up her hair with both arms raised" },
      { src: "/works/shape-detail.webp", w: 1440, h: 1582, alt: "Detail of The Shape of Becoming: one eye, an ear, and a hand gathering the hair" },
    ],
  },
  dahl: {
    id: "dahl",
    title: "Madame Dahl",
    medium: "Watercolour on paper",
    size: "18 × 22 in",
    cm: [45.7, 55.9],
    year: "2025",
    views: [
      { src: "/works/madame-dahl.webp", w: 1428, h: 1728, alt: "Madame Dahl: watercolour portrait of a sitter in a bucket hat and plum-framed glasses, paint running down the white paper" },
      { src: "/works/madame-dahl-easel.webp", w: 1440, h: 1779, alt: "Madame Dahl taped to a board on the studio easel" },
    ],
  },
  rose: {
    id: "rose",
    title: "Untitled",
    medium: "Watercolour on paper",
    year: "2025",
    views: [
      { src: "/works/untitled-rose.webp", w: 1412, h: 1718, alt: "Watercolour portrait of a woman glancing over her shoulder against washes of rose and sea green" },
      { src: "/works/untitled-rose-angle.webp", w: 1440, h: 1779, alt: "The same watercolour seen at a low angle on the studio table" },
    ],
  },
  study: {
    id: "study",
    title: "Untitled (yellow cushion)",
    medium: "Watercolour on paper",
    year: "2025",
    views: [
      { src: "/works/yellow-study.webp", w: 1440, h: 1914, alt: "Watercolour of a woman leaning on a yellow cushion, taped to the board beside an open paint box" },
    ],
  },
} satisfies Record<string, Work>;

export type WorkId = keyof typeof works;
export const order: WorkId[] = ["refuge", "ontology", "yellow", "catatonic", "shape", "dahl", "rose", "study"];
export const getWork = (id: WorkId): Work => works[id];

/** "Oil on linen, 122 × 153 cm, 2026", leaving out anything not known. */
export const spec = (w: Work) => [w.medium, w.size, w.year].filter(Boolean).join(", ");

export const sections = [
  { id: "oils", label: "Oils" },
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
  { id: "index", label: "Index" },
];
