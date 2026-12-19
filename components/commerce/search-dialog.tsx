"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { products, priceFor } from "@/data/products"
import { formatPrice } from "@/lib/utils"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"

const keywordsOf = (p: (typeof products)[number]) => [p.family, ...p.notes.top, ...p.notes.heart, ...p.notes.base]

/** ⌘K / Ctrl+K search over the static catalogue (PRD §7.2). */
export function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter()
  const [query, setQuery] = useState("")

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  // Same substring rule as the filter below, so "See all results" is only offered when it would list something.
  const q = query.trim().toLowerCase()
  const hasMatch = products.some((p) => [p.name, ...keywordsOf(p)].join(" ").toLowerCase().includes(q))

  const go = (href: string) => {
    onOpenChange(false)
    setQuery("")
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search fragrances" description="Search by name, family or note">
      {/* Substring match (cmdk's default fuzzy scorer is too loose for short notes like "oud"). */}
      <Command filter={(value, search, keywords) => ([value, ...(keywords ?? [])].join(" ").toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0)}>
        <CommandInput placeholder="Search fragrance, note or family…" value={query} onValueChange={setQuery} />
        <CommandList className="max-h-96">
          <CommandEmpty>No fragrance matches “{query.trim()}”. Try a note like oud or rose, or a family like woody or fresh.</CommandEmpty>
          <CommandGroup heading="Fragrances">
            {products.map((p) => (
              <CommandItem
                key={p.slug}
                value={p.name}
                keywords={keywordsOf(p)}
                onSelect={() => go(`/products/${p.slug}/`)}
                className="gap-3 py-2"
              >
                <span className="relative size-10 shrink-0 overflow-hidden rounded-md">
                  <Image src={p.images[0].src} alt="" fill sizes="40px" className="object-cover" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{p.name}</span>
                  <span className="block text-xs text-muted-foreground capitalize">{p.family}</span>
                </span>
                <span className="font-serif text-lg tabular-nums">{formatPrice(priceFor(p))}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          {q && hasMatch && (
            <CommandGroup forceMount>
              <CommandItem forceMount value="__all" onSelect={() => go(`/collections/?q=${encodeURIComponent(query.trim())}`)} className="text-primary">
                See all results for “{query.trim()}”
                <ArrowRight className="ml-auto" />
              </CommandItem>
            </CommandGroup>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
