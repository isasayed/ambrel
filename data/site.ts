import type { Collection, NavLink, Stat } from "./types";
import { products } from "./products";

export const site = {
  name: "Ambrel",
  url: "https://ambrel.com", // placeholder domain (PRD §15)
  description:
    "Ambrel is a luxury fragrance house crafting refined perfumes for unforgettable moments: delicate notes, timeless character and quiet luxury.",
  blurb:
    "Crafted with precision and passion, Ambrel creates luxury fragrances designed to inspire confidence, beauty, and unforgettable memories.",
  email: "hello@ambrel.com",
  address: ["Ambrel Fragrance House", "New York, USA"],
  hours: "Mon – Fri, 10:00 – 18:00 EST",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "TikTok", href: "https://tiktok.com" },
  ],
};

export const mainNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Collections", href: "/collections" },
  { label: "Best Sellers", href: "/#best-sellers" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Collections", href: "/collections" },
      { label: "Best Sellers", href: "/#best-sellers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Utility Pages",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Return Policy", href: "/return-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

export const marqueeWords = ["Resin", "Warmth", "Memory", "Slow-poured", "Kept"];

// Every figure is a fact the site can back: counts come from the catalogue, the return window from /return-policy.
// (The old "98% Satisfaction" and "25k+ Happy Customers" had no source for a store that hasn't launched.)
export const stats: Stat[] = [
  { value: products.length, label: "Unique Scents" },
  { value: products[0].sizes.length, label: "Bottle Sizes" },
  { value: 30, suffix: " days", label: "Return Window" },
  { value: new Set(products.map((p) => p.family)).size, label: "Scent Families" },
];

export const collections: Collection[] = [
  { slug: "golden-muse", name: "Golden Muse", family: "amber", tagline: "Warm vanilla, soft amber, and creamy sandalwood.", image: "/images/products/golden-muse.webp" },
  { slug: "noir-velvet", name: "Noir Velvet", family: "woody", tagline: "Smoky woods, spice, and mystery.", image: "/images/products/noir-velvet.webp" },
  { slug: "desert-bloom", name: "Desert Bloom", family: "floral", tagline: "Dry woods and orange blossom at golden hour.", image: "/images/products/desert-bloom.webp" },
];

export const signatureSlugs = ["crimson-peony", "ocean-mist", "onyx-noir"];
// Best sellers skip anything already shown as a signature scent, so no card appears twice on the home page.
export const bestsellerSlugs = ["amber-dusk", "noir-velvet"];
