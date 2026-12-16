import type { MetadataRoute } from "next"
import { products } from "@/data/products"
import { legalPages } from "@/data/legal"
import { site } from "@/data/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/collections/", "/about/", "/contact/", ...products.map((p) => `/products/${p.slug}/`), ...legalPages.map((p) => `/${p.slug}/`)]
  return paths.map((p) => ({ url: `${site.url}${p}` }))
}
