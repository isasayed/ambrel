import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProduct, products } from "@/data/products"
import { site } from "@/data/site"
import { SectionHeading } from "@/components/brand/heading"
import { ProductView } from "@/components/commerce/product-view"
import { ProductCard } from "@/components/commerce/product-card"
import { Reveal } from "@/components/motion/reveal"
import { Newsletter } from "@/components/sections/newsletter"

export const dynamicParams = false
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug)
  if (!p) return {}
  return {
    title: p.name,
    description: `${p.name}: ${p.tagline} ${p.description}`,
    alternates: { canonical: `/products/${p.slug}/` },
    openGraph: { title: `${p.name} · Ambrel`, description: p.tagline },
  }
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const p = getProduct((await params).slug)
  if (!p) notFound()

  const related = [...products.filter((x) => x.family === p.family && x.slug !== p.slug), ...products.filter((x) => x.family !== p.family)].slice(0, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images.map((i) => `${site.url}${i.src}`),
    brand: { "@type": "Brand", name: site.name },
    offers: p.sizes.map((s) => ({
      "@type": "Offer",
      name: `${s.ml} ml`,
      price: s.price.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder", // until checkout exists (PRD §11.1)
      url: `${site.url}/products/${p.slug}/`,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-site pt-8 pb-20 md:pt-12 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/" className="hover:text-foreground">
                Home
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li>
              <Link href="/collections/" className="hover:text-foreground">
                Collections
              </Link>
              <span aria-hidden> /</span>
            </li>
            <li aria-current="page" className="text-foreground">
              {p.name}
            </li>
          </ol>
        </nav>
        <ProductView product={p} />
      </div>

      <section className="py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="You may also love" line1="Kindred" line2Italic="fragrances" />
          <Reveal stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.slug} product={r} />
            ))}
          </Reveal>
        </div>
      </section>
      <Newsletter />
    </>
  )
}
