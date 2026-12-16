import { Suspense } from "react"
import type { Metadata } from "next"
import { products } from "@/data/products"
import { SectionHeading } from "@/components/brand/heading"
import { CollectionBrowser, ProductGrid } from "@/components/commerce/collection-browser"
import { Newsletter } from "@/components/sections/newsletter"

export const metadata: Metadata = {
  title: "Collections",
  description: "Explore every Ambrel fragrance: woody, floral, amber, fresh and musk eaux de parfum.",
  alternates: { canonical: "/collections/" },
}

export default function CollectionsPage() {
  return (
    <>
      <section className="container-site pt-16 pb-8 md:pt-24">
        <SectionHeading
          as="h1"
          eyebrow="Our Collections"
          line1="Every scent,"
          line2Italic="the full collection"
          description="Filter by scent family, sort by price, or search for a note you love."
          className="mb-12"
        />
        {/* Static fallback = full grid in the exported HTML; the browser hydrates filters from the URL. */}
        <Suspense fallback={<ProductGrid items={products} />}>
          <CollectionBrowser />
        </Suspense>
      </section>
      <Newsletter />
    </>
  )
}
