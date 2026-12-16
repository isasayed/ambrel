import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { bySlugs } from "@/data/products"
import { bestsellerSlugs } from "@/data/site"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/brand/heading"
import { ProductCard } from "@/components/commerce/product-card"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"

export function BestSellers() {
  return (
    <section id="best-sellers" className="scroll-mt-24 py-24 md:py-36">
      <div className="container-site">
        <SectionHeading
          line1="Bestselling fragrances,"
          line2Italic="pure refinement"
          description="Loved by our customers for their elegance, longevity, and unforgettable scent profiles. These are the fragrances people return to again and again."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-6">
          <div className="order-2 flex flex-col lg:order-1">
            <Reveal stagger className="grid gap-5 sm:grid-cols-2">
              {bySlugs(bestsellerSlugs).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </Reveal>
            <Reveal className="mt-10 lg:mt-auto">
              <Button asChild size="pill">
                <Link href="/collections/">
                  Shop Now <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>

          {/* Flat-lay with a bottle-shaped window onto a second image (PRD §4.4 window). */}
          <Reveal className="order-1 lg:order-2">
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image src="/images/flatlay.svg" alt="Clear Ambrel bottles arranged on grey stone" fill sizes="(min-width: 1024px) 580px, 92vw" className="object-cover" />
              <div className="mask-bottle absolute top-[12%] left-1/2 aspect-[200/340] w-[40%] -translate-x-1/2 overflow-hidden shadow-xl">
                <Parallax offset={28} className="absolute inset-x-0 -inset-y-[12%]">
                  <Image src="/images/window-inset.svg" alt="An amber dropper bottle resting on driftwood" fill sizes="240px" className="object-cover" />
                </Parallax>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
