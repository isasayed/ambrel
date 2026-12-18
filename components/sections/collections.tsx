import Image from "next/image"
import { collections } from "@/data/site"
import type { Collection } from "@/data/types"
import { SectionHeading } from "@/components/brand/heading"
import { ShopCard } from "@/components/commerce/product-card"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"

const card = (c: Collection) => (
  <ShopCard
    href={`/collections/?family=${c.family}`}
    image={{ src: c.image, alt: `${c.name} collection` }}
    title={c.name}
    description={c.tagline}
    sizes="(min-width: 1024px) 420px, (min-width: 768px) 45vw, 90vw"
  />
)

export function Collections() {
  const [golden, noir, desert] = collections
  return (
    <section id="collections" className="relative scroll-mt-24 overflow-hidden pb-24 md:pb-36">
      {/* Poured resin with a falling drop (PRD §6.2 H5) */}
      <div aria-hidden className="pointer-events-none absolute top-0 -left-16 w-[70%] max-w-[620px] -rotate-[10deg] md:-left-10">
        <Image src="/images/decor/resin-drip.svg" alt="" width={1000} height={200} className="h-auto w-full" />
        <span className="absolute top-[62%] right-[1.5%] block rotate-[10deg]">
          <span className="block h-4 w-2.5 animate-drip rounded-[50%_50%_50%_50%/35%_35%_65%_65%] bg-gradient-to-b from-honey to-amber shadow-[inset_0_0_2px_rgb(42_21_10/0.35)]" />
        </span>
      </div>

      <div className="container-site relative pt-36 md:pt-44">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1fr_0.92fr_1.15fr] lg:gap-8">
          <div className="flex flex-col gap-10 lg:gap-16">
            <div className="lg:w-[150%]">
              <SectionHeading
                align="left"
                eyebrow="Our collections"
                line1="Discover timeless"
                line2Italic="fragrance selections"
                description="Explore scents created for every mood, season, and memory. Whether you love fresh florals, warm woods, or soft musks."
              />
            </div>
            <Reveal>{card(golden)}</Reveal>
          </div>
          <Parallax offset={-20} className="md:translate-x-3 lg:mt-[640px] lg:translate-x-0">
            <Reveal delay={0.1}>{card(desert)}</Reveal>
          </Parallax>
          <Parallax offset={-40} className="md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-auto">
            <Reveal delay={0.05}>{card(noir)}</Reveal>
          </Parallax>
        </div>
      </div>
    </section>
  )
}
