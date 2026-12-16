export type ScentFamily = "woody" | "floral" | "amber" | "fresh" | "musk";
export type SizeMl = 30 | 50 | 100;

export interface Product {
  slug: string;
  name: string;
  family: ScentFamily;
  tagline: string;
  description: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  sizes: { ml: SizeMl; price: number }[];
  images: { src: string; alt: string }[]; // [0] = card / hero image
  flags?: { signature?: boolean; bestseller?: boolean; featured?: boolean };
}

export interface Collection {
  slug: string;
  name: string;
  family: ScentFamily;
  tagline: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: 1 | 2 | 3 | 4 | 5;
  productSlug?: string;
}

export interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface LegalPage {
  slug: string;
  title: string;
  eyebrow: string;
  updated: string;
  sections: { heading: string; body: string }[];
}
