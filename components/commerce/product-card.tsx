"use client"

import Link from "next/link"
import { ArrowRight, Plus } from "lucide-react"
import type { Product } from "@/data/types"
import { priceFor } from "@/data/products"
import { cn, formatPrice } from "@/lib/utils"
import { NotchedCard } from "@/components/brand/notched-card"
import { Button } from "@/components/ui/button"
import { useCart } from "./cart"

interface ShopCardProps {
  href: string
  image: { src: string; alt: string }
  title: string
  description: string
  price?: number
  cta?: string
  quickAddSlug?: string
  sizes?: string
  className?: string
}

/** Notched card with a stretched link (one tab stop) and optional quick-add (PRD §4.5). */
export function ShopCard({ href, image, title, description, price, cta = "Shop Fragrance", quickAddSlug, sizes, className }: ShopCardProps) {
  return (
    <article className={cn("group/card relative h-full transition-transform duration-500 ease-(--ease-luxe) hover:-translate-y-1", className)}>
      <NotchedCard image={image} sizes={sizes}>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[20px] font-medium tracking-[-0.01em] md:text-[22px]">
            <Link href={href} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring">
              {title}
            </Link>
          </h3>
          {price !== undefined && <span className="font-serif text-[26px] leading-none tabular-nums">{formatPrice(price)}</span>}
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{description}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-sm font-semibold text-primary">
          {cta}
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/card:translate-x-[3px]" />
        </span>
      </NotchedCard>
      {quickAddSlug && <QuickAdd slug={quickAddSlug} name={title} />}
    </article>
  )
}

function QuickAdd({ slug, name }: { slug: string; name: string }) {
  const { add } = useCart()
  return (
    <Button
      size="round"
      aria-label={`Add ${name} (50 ml) to cart`}
      title={`Add ${name} (50 ml) to cart`}
      onClick={() => add(slug)}
      className="absolute top-4 right-4 z-10 shadow-lg"
    >
      <Plus />
    </Button>
  )
}

export function ProductCard({ product, showPrice = true, className }: { product: Product; showPrice?: boolean; className?: string }) {
  return (
    <ShopCard
      href={`/products/${product.slug}/`}
      image={product.images[0]}
      title={product.name}
      description={product.tagline}
      price={showPrice ? priceFor(product) : undefined}
      quickAddSlug={product.slug}
      className={className}
    />
  )
}
