"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"
import { families, products } from "@/data/products"
import type { Product } from "@/data/types"
import { priceFor } from "@/data/products"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductCard } from "./product-card"

const SORTS = { featured: "Featured", "price-asc": "Price: low to high", "price-desc": "Price: high to low" } as const
type Sort = keyof typeof SORTS

const matches = (p: Product, q: string) =>
  [p.name, p.family, p.tagline, ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" ").toLowerCase().includes(q.toLowerCase())

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <>
    <h2 className="sr-only">Fragrances</h2>
    <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((p) => (
          <motion.li
            key={p.slug}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
          >
            <ProductCard product={p} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
    </>
  )
}

/** Client-side filter / sort / search, synced to the URL (PRD §6.3). */
export function CollectionBrowser() {
  const params = useSearchParams()
  const router = useRouter()
  const family = params.get("family") ?? "all"
  const sort = (params.get("sort") ?? "featured") as Sort
  const q = params.get("q")?.trim() ?? ""

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (!value || value === "all" || value === "featured") next.delete(key)
    else next.set(key, value)
    const qs = next.toString()
    router.replace(qs ? `?${qs}` : "?", { scroll: false })
  }

  let items = products.filter((p) => (family === "all" || p.family === family) && (!q || matches(p, q)))
  if (sort === "price-asc") items = [...items].sort((a, b) => priceFor(a) - priceFor(b))
  if (sort === "price-desc") items = [...items].sort((a, b) => priceFor(b) - priceFor(a))

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 border-y py-4 lg:flex-row lg:items-center lg:justify-between">
        <ToggleGroup
          type="single"
          value={family}
          onValueChange={(v) => set("family", v || "all")}
          aria-label="Filter by scent family"
          className="flex-wrap"
        >
          {[{ value: "all", label: "All" }, ...families].map((f) => (
            <ToggleGroupItem
              key={f.value}
              value={f.value}
              className="h-10 rounded-full! border bg-card px-4 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              {f.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="flex items-center gap-4">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {items.length} fragrance{items.length === 1 ? "" : "s"}
          </p>
          <Select value={sort} onValueChange={(v) => set("sort", v)}>
            <SelectTrigger aria-label="Sort" className="h-10! w-48 rounded-full bg-card">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(SORTS).map(([v, l]) => (
                <SelectItem key={v} value={v}>
                  {l}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {q && (
        <div className="mb-6 flex items-center gap-2 text-sm">
          Results for <span className="font-serif text-xl italic">“{q}”</span>
          <Button variant="ghost" size="icon-sm" aria-label="Clear search" onClick={() => set("q", null)}>
            <X />
          </Button>
        </div>
      )}

      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl">
            No fragrances match. <em>Try another note.</em>
          </p>
          <Button size="pill" className="mt-6" onClick={() => router.replace("?", { scroll: false })}>
            Clear filters
          </Button>
        </div>
      )}
    </>
  )
}
