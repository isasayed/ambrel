import type { LegalPage } from "./types";

// PLACEHOLDER COPY: must be reviewed by legal before launch (PRD §6.7, §15).
const updated = "December 15, 2026";

export const legalPages: LegalPage[] = [
  {
    slug: "faq",
    eyebrow: "Help",
    title: "Frequently asked questions",
    updated,
    sections: [
      { heading: "How long does a Ambrel fragrance last?", body: "Our eaux de parfum are blended at 18–22% concentration and typically last 8–10 hours on skin, longer on fabric." },
      { heading: "Can I order online?", body: "Not yet. Online checkout opens soon. Until then you can browse the full collection and build a cart, which is saved on this device, and email the cart to hello@ambrel.com." },
      { heading: "What sizes are available?", body: "Every fragrance comes in 30 ml, 50 ml and 100 ml. Pick a size on the product page and the price updates to match." },
      { heading: "How long does delivery take?", body: "Orders are hand-packed in our New York studio and dispatched within 1–2 business days. Standard delivery within the USA takes 3–5 business days; express takes 1–2. International shipping isn't available yet." },
      { heading: "Can I return a fragrance?", body: "Yes. Unopened products in their original packaging can be returned within 30 days of delivery for a full refund. If a bottle arrives damaged or isn't right for you, contact us within 14 days and we'll find a solution. Email us with your order number and we'll send a prepaid return label." },
      { heading: "Do you offer samples?", body: "Yes. A discovery set of 2 ml vials of every signature scent will be available at launch." },
      { heading: "Are your fragrances cruelty-free?", body: "Always. We never test on animals and work only with suppliers who share that commitment." },
      { heading: "How should I store my perfume?", body: "Keep the bottle away from direct sunlight and heat, ideally in its box at room temperature. Avoid storing it in the bathroom." },
    ],
  },
  {
    slug: "shipping-policy",
    eyebrow: "Orders",
    title: "Shipping policy",
    updated,
    sections: [
      { heading: "Processing", body: "Orders are hand-packed in our New York studio and dispatched within 1–2 business days." },
      { heading: "Delivery times", body: "Standard delivery within the USA takes 3–5 business days; express delivery takes 1–2 business days." },
      { heading: "International", body: "International shipping will be introduced in a later phase. Fragrances are shipped in accordance with carrier rules for flammable goods." },
    ],
  },
  {
    slug: "return-policy",
    eyebrow: "Orders",
    title: "Return policy",
    updated,
    sections: [
      { heading: "30-day returns", body: "Unopened products in their original packaging may be returned within 30 days of delivery for a full refund." },
      { heading: "Opened products", body: "If a fragrance arrives damaged or isn't right for you, contact us within 14 days and we'll find a solution together." },
      { heading: "How to return", body: "Email us with your order number and we'll send a prepaid return label." },
    ],
  },
  {
    slug: "privacy-policy",
    eyebrow: "Legal",
    title: "Privacy policy",
    updated,
    sections: [
      { heading: "What we collect", body: "In this version of the site, forms (newsletter and contact) are not sent or stored anywhere. Your cart is saved only in your own browser's local storage." },
      { heading: "Cookies", body: "We do not use tracking or advertising cookies." },
      { heading: "Contact", body: "For privacy questions, email hello@ambrel.com." },
    ],
  },
  {
    slug: "terms",
    eyebrow: "Legal",
    title: "Terms & conditions",
    updated,
    sections: [
      { heading: "Use of this site", body: "All content, imagery and fragrance names on this site are the property of Ambrel and may not be reproduced without permission." },
      { heading: "Pricing", body: "Prices are shown in USD and may change before checkout becomes available." },
      { heading: "Governing law", body: "These terms are governed by the laws of the State of New York." },
    ],
  },
];

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug);
