import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { bySlugs } from "@/data/products"
import { bestsellerSlugs } from "@/data/site"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/brand/heading"
import { ProductCard } from "@/components/commerce/product-card"
import { Reveal } from "@/components/motion/reveal"

/** Bestseller cards only, sized like the Signature row (a third of the container) and centred whatever the count. */
export function BestSellers() {
  return (
    <section id="best-sellers" className="scroll-mt-24 py-24 md:py-36">
      <div className="container-site">
        <SectionHeading
          title="Bestselling fragrances, pure refinement"
          description="The scents we suggest first if you're new to Ambrel: long-lasting, easy to wear, and hard to forget."
        />
        <Reveal className="mt-14 flex flex-wrap justify-center gap-5">
          {bySlugs(bestsellerSlugs).map((p) => (
            <div key={p.slug} className="w-full sm:w-[calc((100%-20px)/2)] md:w-[calc((100%-40px)/3)]">
              <ProductCard product={p} />
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-12 text-center">
          <Button asChild size="pill">
            <Link href="/collections/">
              Shop all fragrances <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
