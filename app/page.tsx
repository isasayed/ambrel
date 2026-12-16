import { site } from "@/data/site"
import { SectionHeading } from "@/components/brand/heading"
import { Marquee } from "@/components/brand/marquee"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Collections } from "@/components/sections/collections"
import { SignatureCards } from "@/components/sections/signature"
import { BestSellers } from "@/components/sections/best-sellers"
import { TestimonialCarousel } from "@/components/sections/testimonials"
import { Newsletter } from "@/components/sections/newsletter"

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "New York", addressCountry: "US" },
  sameAs: site.socials.map((s) => s.href),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Hero />
      <Marquee />
      <About />
      <Collections />

      <section className="bg-muted py-24 md:py-32">
        <div className="container-site">
          <SectionHeading
            line1="Elegant fragrances with"
            line2Italic="timeless essence"
            description="Our signature perfumes are crafted to stay with you beautifully, leaving a soft trail of confidence, charm, and sophistication."
          />
          <SignatureCards />
        </div>
      </section>

      <BestSellers />

      <section className="overflow-hidden bg-muted pt-24 pb-28 md:pt-32 md:pb-36">
        <div className="container-site">
          <SectionHeading eyebrow="Testimonials" line1="Honest words," line2Italic="meaningful impressions" />
          <TestimonialCarousel />
        </div>
      </section>

      <Newsletter />
    </>
  )
}
