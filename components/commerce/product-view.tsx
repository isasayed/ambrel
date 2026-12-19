"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import type { Product, SizeMl } from "@/data/types"
import { priceFor } from "@/data/products"
import { cn, formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Eyebrow } from "@/components/brand/heading"
import { QtyStepper, useCart } from "./cart"

/** PDP hero: gallery + size / quantity / add to cart (PRD §6.4). */
export function ProductView({ product: p }: { product: Product }) {
  const { add } = useCart()
  const [img, setImg] = useState(0)
  const [ml, setMl] = useState<SizeMl>(50)
  const [qty, setQty] = useState(1)

  // Mobile buy bar: shown while the product block is on screen but the inline Add row is not.
  const rootRef = useRef<HTMLDivElement>(null)
  const addRowRef = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const root = rootRef.current
    const row = addRowRef.current
    if (!root || !row) return
    const seen = { root: false, row: false }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen[e.target === root ? "root" : "row"] = e.isIntersecting
        setStuck(seen.root && !seen.row)
      },
      { rootMargin: "0px 0px -88px 0px" } // the inline row counts as visible only once it clears the bar
    )
    io.observe(root)
    io.observe(row)
    return () => io.disconnect()
  }, [])

  const total = priceFor(p, ml) * qty
  const addToCart = () => add(p.slug, ml, qty, { openDrawer: true })

  return (
    <div ref={rootRef} className="grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-0">
      <div className="max-lg:text-center lg:col-start-2 lg:row-start-1 lg:pt-6">
        <Eyebrow align="left" className="first-letter:uppercase max-lg:text-center">{`${p.family} · Eau de parfum`}</Eyebrow>
        <h1 className="mt-4 font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-[-0.02em]">{p.name}</h1>
        {/* Price is shown on the Add to Cart button; this stays for screen readers so a size change is announced. */}
        <p className="sr-only" aria-live="polite">
          {formatPrice(priceFor(p, ml))} for {ml} ml
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex-row-reverse lg:items-start lg:justify-end">
        {/* Square frame = the photos' own 1:1 ratio, so the whole image shows uncropped. */}
        <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-2xl lg:max-w-none lg:flex-1">
          <AnimatePresence initial={false}>
            <motion.div key={img} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <Image src={p.images[img].src} alt={p.images[img].alt} fill preload={img === 0} sizes="(min-width: 1024px) 480px, 90vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex gap-3 lg:flex-col" role="group" aria-label="Product images">
          {p.images.map((im, i) => (
            <button
              key={im.src}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-pressed={i === img}
              onClick={() => setImg(i)}
              className={cn("relative size-16 overflow-hidden rounded-lg ring-offset-2 ring-offset-background transition", i === img ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100")}
            >
              <Image src={im.src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-start-2 lg:row-start-2">
        <p className="max-w-[480px] text-[15px] leading-relaxed text-muted-foreground lg:mt-6 md:text-base">{p.description}</p>

        {/* The notes in the first fold, in the order you smell them: top first, base last. */}
        <div className="mt-8">
          <h2 className="text-sm font-semibold">Notes</h2>
          {/* Phones: one row per tier, notes comma-separated. sm and up: three columns, one note per line. */}
          <dl className="mt-3 grid divide-y rounded-2xl border bg-card sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {(
              [
                ["Top", p.notes.top],
                ["Heart", p.notes.heart],
                ["Base", p.notes.base],
              ] as const
            ).map(([label, notes]) => (
              <div key={label} className="flex items-baseline gap-4 px-4 py-3 sm:block sm:px-5 sm:py-4">
                <dt className="w-11 shrink-0 text-xs font-medium text-eyebrow sm:w-auto">{label}</dt>
                <dd className="font-serif text-base leading-snug sm:mt-1.5 sm:text-lg">
                  {notes.map((n, i) => (
                    <span key={n} className="sm:block">
                      {n}
                      {i < notes.length - 1 && <span className="sm:hidden">, </span>}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-8">
          <p id="size-label" className="text-sm font-semibold">
            Size
          </p>
          <ToggleGroup type="single" value={String(ml)} onValueChange={(v) => v && setMl(Number(v) as SizeMl)} aria-labelledby="size-label" className="mt-3">
            {p.sizes.map((s) => (
              <ToggleGroupItem
                key={s.ml}
                value={String(s.ml)}
                className="h-11 rounded-full! border bg-card px-5 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                {s.ml} ml
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div ref={addRowRef} className="mt-8 flex flex-wrap items-center gap-4">
          <QtyStepper value={qty} onChange={setQty} label={p.name} />
          <Button size="pill" className="h-12 flex-1 sm:max-w-xs" onClick={addToCart}>
            Add to Cart: {formatPrice(total)}
          </Button>
        </div>

        <h2 className="sr-only">Product details</h2>
        <Accordion type="single" collapsible className="mt-10 border-t">
          <AccordionItem value="ingredients" className="border-b">
            <AccordionTrigger className="py-4 text-[15px]">Ingredients</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Alcohol denat., parfum (fragrance), aqua (water). Blended and macerated in small batches. Full INCI list printed on the box.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="wear" className="border-b">
            <AccordionTrigger className="py-4 text-[15px]">How to wear</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Spray on pulse points (wrists, neck, behind the ears) from 15 cm. Let it dry naturally; don’t rub.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="shipping" className="border-b">
            <AccordionTrigger className="py-4 text-[15px]">Shipping & returns</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Dispatched within 1–2 business days. Unopened bottles can be returned within 30 days.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Mobile buy bar. inert while hidden so keyboard focus can't land on an off-screen button. */}
      <div
        inert={!stuck}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t bg-background px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden",
          stuck ? "translate-y-0" : "translate-y-full"
        )}
      >
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-serif text-xl">{p.name}</span>
          <span className="block text-xs text-muted-foreground">
            {ml} ml{qty > 1 ? ` × ${qty}` : ""}
          </span>
        </p>
        <Button size="pill" className="h-12 shrink-0" onClick={addToCart}>
          Add to Cart: {formatPrice(total)}
        </Button>
      </div>
    </div>
  )
}
