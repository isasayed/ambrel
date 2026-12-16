import type { Product, ScentFamily, SizeMl } from "./types";

// Placeholder catalogue (PRD §8): names/prices to be confirmed by the brand.
// Price ladder: 30 ml ≈ 0.7×, 100 ml ≈ 1.6× the 50 ml price.
const ladder = (p50: number): Product["sizes"] => [
  { ml: 30, price: Math.round(p50 * 0.7) },
  { ml: 50, price: p50 },
  { ml: 100, price: Math.round(p50 * 1.6) },
];
// What each photo shows (still lifes drawn from the notes; prompts in scripts/product-image-prompts.md); used for alt text.
const scenes: Record<string, string> = {
  "crimson-peony": "on red velvet beside pink peonies, red currants and pink peppercorns",
  "ocean-mist": "on wet sea stones with sage, sea salt, driftwood and a halved bergamot, the sea behind",
  "onyx-noir": "on dark stone with oud wood, black pepper, saffron, amber resin, vanilla and leather, smoke rising behind",
  "amber-dusk": "on a weathered wooden plank with a halved orange, cardamom and vanilla pods, the sun setting behind",
  "golden-muse": "on cream silk with jasmine, a pear, vanilla pods and amber resin, in soft golden light",
  "noir-velvet": "on brown velvet with a purple iris, cloves and nutmeg, incense smoke and dry grass behind",
  "desert-bloom": "on desert sand with orange blossom, cedar sticks and benzoin resin at sunset",
  "moss-and-rain": "on a wet stone among moss and green leaves in falling rain",
  "white-iris": "on a marble slab and white silk with white irises, white blossoms and driftwood in soft window light",
};
const imgs = (slug: string, name: string): Product["images"] => [
  { src: `/images/products/${slug}.webp`, alt: `${name} eau de parfum bottle ${scenes[slug]}` },
  { src: `/images/products/${slug}-2.webp`, alt: `Close-up of the ${name} bottle ${scenes[slug]}` },
];

export const products: Product[] = [
  {
    slug: "crimson-peony",
    name: "Crimson Peony",
    family: "floral",
    tagline: "A romantic floral scent with red berries and warm musk.",
    description:
      "Velvet peony petals open over a bright crush of red berries, settling into a skin-close musk that lingers like a held hand.",
    notes: { top: ["Red berries", "Pink pepper"], heart: ["Peony", "Damask rose"], base: ["White musk", "Cashmere wood"] },
    sizes: ladder(89),
    images: imgs("crimson-peony", "Crimson Peony"),
    flags: { signature: true, bestseller: true, featured: true },
  },
  {
    slug: "ocean-mist",
    name: "Ocean Mist",
    family: "fresh",
    tagline: "Citrus, sea salt, and fresh cedar.",
    description:
      "A morning shoreline in a bottle: sparkling bergamot, salt-washed air and the clean dry finish of cedar.",
    notes: { top: ["Bergamot", "Sea salt"], heart: ["Driftwood", "Sage"], base: ["Cedar", "Ambrette"] },
    sizes: ladder(78),
    images: imgs("ocean-mist", "Ocean Mist"),
    flags: { signature: true },
  },
  {
    slug: "onyx-noir",
    name: "Onyx Noir",
    family: "woody",
    tagline: "Black amber, oud, and smoky vanilla.",
    description:
      "Dark and magnetic. Resinous oud and black amber smoulder beneath a thread of smoked vanilla for long, late evenings.",
    notes: { top: ["Saffron", "Black pepper"], heart: ["Oud", "Black amber"], base: ["Smoked vanilla", "Leather"] },
    sizes: ladder(110),
    images: imgs("onyx-noir", "Onyx Noir"),
    flags: { signature: true },
  },
  {
    slug: "amber-dusk",
    name: "Amber Dusk",
    family: "amber",
    tagline: "Golden amber, vanilla, and soft woods for evening wear.",
    description:
      "The last light of the day: honeyed amber and creamy vanilla wrapped in soft, sun-warmed woods.",
    notes: { top: ["Mandarin", "Cardamom"], heart: ["Golden amber", "Orange blossom"], base: ["Vanilla", "Sandalwood"] },
    sizes: ladder(98),
    images: imgs("amber-dusk", "Amber Dusk"),
    flags: { bestseller: true },
  },
  {
    slug: "golden-muse",
    name: "Golden Muse",
    family: "amber",
    tagline: "Warm vanilla, soft amber, and creamy sandalwood.",
    description:
      "Luminous and enveloping. A glow of vanilla and amber softened by creamy sandalwood. Your signature, only warmer.",
    notes: { top: ["Pear", "Pink pepper"], heart: ["Jasmine sambac", "Amber"], base: ["Sandalwood", "Bourbon vanilla"] },
    sizes: ladder(104),
    images: imgs("golden-muse", "Golden Muse"),
    flags: { featured: true },
  },
  {
    slug: "noir-velvet",
    name: "Noir Velvet",
    family: "woody",
    tagline: "Smoky woods, spice, and mystery.",
    description:
      "Spiced woods drift through incense smoke and dark velvet. A fragrance that leaves a question behind it.",
    notes: { top: ["Clove", "Nutmeg"], heart: ["Incense", "Iris"], base: ["Vetiver", "Guaiac wood"] },
    sizes: ladder(120),
    images: imgs("noir-velvet", "Noir Velvet"),
    flags: { featured: true, bestseller: true },
  },
  {
    slug: "desert-bloom",
    name: "Desert Bloom",
    family: "floral",
    tagline: "Dry woods and orange blossom at golden hour.",
    description:
      "Orange blossom unfurls over sun-baked woods and warm sand: a bright floral with a dry, grounding heart.",
    notes: { top: ["Neroli", "Petitgrain"], heart: ["Orange blossom", "Tuberose"], base: ["Dry cedar", "Benzoin"] },
    sizes: ladder(96),
    images: imgs("desert-bloom", "Desert Bloom"),
    flags: { featured: true },
  },
  {
    slug: "moss-and-rain",
    name: "Moss & Rain",
    family: "fresh",
    tagline: "Green moss, wet stone, and soft rain.",
    description:
      "The forest floor after a summer storm: cool green moss, petrichor and a soft mineral musk.",
    notes: { top: ["Green leaves", "Galbanum"], heart: ["Oakmoss", "Violet leaf"], base: ["Wet stone accord", "Musk"] },
    sizes: ladder(92),
    images: imgs("moss-and-rain", "Moss & Rain"),
  },
  {
    slug: "white-iris",
    name: "White Iris",
    family: "musk",
    tagline: "Powdery iris and clean white musk.",
    description:
      "Quiet and luminous. Powdery iris and airy white musk, like fresh linen in morning light.",
    notes: { top: ["Aldehydes", "Pear blossom"], heart: ["Iris", "Heliotrope"], base: ["White musk", "Ambrette"] },
    sizes: ladder(140),
    images: imgs("white-iris", "White Iris"),
  },
];

export const families: { value: ScentFamily; label: string }[] = [
  { value: "woody", label: "Woody" },
  { value: "floral", label: "Floral" },
  { value: "amber", label: "Amber" },
  { value: "fresh", label: "Fresh" },
  { value: "musk", label: "Musk" },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const priceFor = (p: Product, ml: SizeMl = 50) => p.sizes.find((s) => s.ml === ml)?.price ?? p.sizes[0].price;
export const bySlugs = (slugs: string[]) => slugs.map((s) => getProduct(s)!).filter(Boolean);
