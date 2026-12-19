"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, X } from "lucide-react"
import { toast } from "sonner"
import { getProduct, priceFor } from "@/data/products"
import { site } from "@/data/site"
import type { SizeMl } from "@/data/types"
import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"

// ---------- localStorage-backed store (PRD §7.1) ----------
type Line = { slug: string; ml: SizeMl; qty: number }
const KEY = "ambrel-cart"
const EMPTY: Line[] = []
const MAX_QTY = 10
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1))

let cache: Line[] | null = null
const listeners = new Set<() => void>()

function read(): Line[] {
  if (cache) return cache
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    // Trust boundary: drop anything malformed or no longer in the catalogue.
    cache = Array.isArray(raw)
      ? (raw as Partial<Line>[])
          .filter((l): l is Line => !!l && typeof l.slug === "string" && !!getProduct(l.slug) && [30, 50, 100].includes(l.ml as number))
          .map((l) => ({ slug: l.slug, ml: l.ml, qty: clamp(Number(l.qty)) }))
      : []
  } catch {
    cache = []
  }
  return cache
}
function write(next: Line[]) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* private mode / quota: cart still works for this session */
  }
  listeners.forEach((l) => l())
}
function subscribe(l: () => void) {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null
      l()
    }
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(l)
    window.removeEventListener("storage", onStorage)
  }
}

// ---------- context ----------
interface CartCtx {
  lines: Line[]
  count: number
  subtotal: number
  open: boolean
  setOpen: (o: boolean) => void
  add: (slug: string, ml?: SizeMl, qty?: number, opts?: { openDrawer?: boolean }) => void
  setQty: (slug: string, ml: SizeMl, qty: number) => void
  remove: (slug: string, ml: SizeMl) => void
}
const Ctx = createContext<CartCtx | null>(null)

export function useCart() {
  const c = useContext(Ctx)
  if (!c) throw new Error("useCart must be used inside <CartProvider>")
  return c
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(subscribe, read, () => EMPTY)
  const [open, setOpen] = useState(false)

  const add = useCallback<CartCtx["add"]>((slug, ml = 50, qty = 1, opts) => {
    const cur = read()
    const hit = cur.find((l) => l.slug === slug && l.ml === ml)
    write(hit ? cur.map((l) => (l === hit ? { ...l, qty: clamp(l.qty + qty) } : l)) : [...cur, { slug, ml, qty: clamp(qty) }])
    if (opts?.openDrawer) return setOpen(true)
    toast.success(`${getProduct(slug)?.name} (${ml} ml) added to your cart`, {
      action: { label: "View cart", onClick: () => setOpen(true) },
    })
  }, [])
  const setQty = useCallback<CartCtx["setQty"]>((slug, ml, qty) => {
    write(read().map((l) => (l.slug === slug && l.ml === ml ? { ...l, qty: clamp(qty) } : l)))
  }, [])
  const remove = useCallback<CartCtx["remove"]>((slug, ml) => {
    write(read().filter((l) => !(l.slug === slug && l.ml === ml)))
  }, [])

  const value = useMemo<CartCtx>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const subtotal = lines.reduce((n, l) => n + priceFor(getProduct(l.slug)!, l.ml) * l.qty, 0)
    return { lines, count, subtotal, open, setOpen, add, setQty, remove }
  }, [lines, open, add, setQty, remove])

  return (
    <Ctx.Provider value={value}>
      {children}
      <CartDrawer />
    </Ctx.Provider>
  )
}

// ---------- drawer ----------
/** Until checkout exists, the cart's one action is an order request by email. */
function orderMailto(lines: Line[], subtotal: number) {
  const items = lines.map((l) => `${l.qty} × ${getProduct(l.slug)!.name} (${l.ml} ml)`).join("\n")
  const body = `Hello Ambrel,\n\nI'd like to order:\n${items}\n\nSubtotal: ${formatPrice(subtotal)}`
  return `mailto:${site.email}?subject=${encodeURIComponent("Order request")}&body=${encodeURIComponent(body)}`
}

function CartDrawer() {
  const { lines, count, subtotal, open, setOpen, setQty, remove } = useCart()
  // A "View cart" toast must not sit on top of the drawer it points to.
  useEffect(() => {
    if (open) toast.dismiss()
  }, [open])
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full gap-0 bg-background sm:max-w-md">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle className="font-serif text-3xl font-normal">
            Your cart
          </SheetTitle>
          <SheetDescription>{count ? `${count} item${count > 1 ? "s" : ""}` : "Nothing here yet"}</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
            <p className="font-serif text-2xl">Your cart is empty</p>
            <SheetClose asChild>
              <Button asChild size="pill">
                <Link href="/collections/">Explore the collection</Link>
              </Button>
            </SheetClose>
          </div>
        ) : (
          <ul className="flex-1 divide-y overflow-y-auto px-6">
            {lines.map((l) => {
              const p = getProduct(l.slug)!
              return (
                <li key={`${l.slug}-${l.ml}`} className="flex gap-4 py-5">
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                    <Image src={p.images[0].src} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <SheetClose asChild>
                          <Link href={`/products/${p.slug}/`} className="font-medium hover:underline">
                            {p.name}
                          </Link>
                        </SheetClose>
                        <p className="text-xs text-muted-foreground">
                          {l.ml} ml · {formatPrice(priceFor(p, l.ml))}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon-sm" className="pointer-coarse:-mt-2 pointer-coarse:-mr-2.5 pointer-coarse:size-11" aria-label={`Remove ${p.name} ${l.ml} ml`} onClick={() => remove(l.slug, l.ml)}>
                        <X />
                      </Button>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <QtyStepper value={l.qty} onChange={(q) => setQty(l.slug, l.ml, q)} label={p.name} />
                      <span className="font-serif text-xl tabular-nums">{formatPrice(priceFor(p, l.ml) * l.qty)}</span>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        {lines.length > 0 && (
          <SheetFooter className="gap-3 border-t px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm">Subtotal</span>
              <span className="font-serif text-3xl tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-muted-foreground">Online checkout isn&apos;t open yet. Your cart stays saved on this device.</p>
            <Button asChild size="pill" className="w-full">
              <a href={orderMailto(lines, subtotal)}>Email this cart to Ambrel</a>
            </Button>
            <SheetClose asChild>
              <Button variant="arrow" className="mx-auto" asChild>
                <Link href="/collections/">Continue shopping</Link>
              </Button>
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export function QtyStepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border bg-card">
      <Button variant="ghost" size="icon" className="rounded-full pointer-coarse:size-11" aria-label={`Decrease ${label} quantity`} disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <Minus />
      </Button>
      <span className="w-7 text-center text-sm tabular-nums" aria-live="polite" aria-label={`${label} quantity`}>
        {value}
      </span>
      <Button variant="ghost" size="icon" className="rounded-full pointer-coarse:size-11" aria-label={`Increase ${label} quantity`} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)}>
        <Plus />
      </Button>
    </div>
  )
}
