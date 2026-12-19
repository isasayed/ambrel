"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useMotionValueEvent, useScroll } from "motion/react"
import { Menu, Search, ShoppingBag } from "lucide-react"
import { mainNav } from "@/data/site"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useCart } from "@/components/commerce/cart"
import { SearchDialog } from "@/components/commerce/search-dialog"

const isActive = (pathname: string, href: string) => !href.includes("#") && pathname.startsWith(href)

// Shortcut hint per OS (the handler accepts both). Server snapshot = Ctrl, so hydration matches; Macs switch after.
const noop = () => () => {}
const useIsMac = () => useSyncExternalStore(noop, () => /Mac|iPhone|iPad/.test(navigator.userAgent), () => false)

export function Header() {
  const pathname = usePathname()
  const { count, setOpen } = useCart()
  const [condensed, setCondensed] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const isMac = useIsMac()
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, "change", (v) => setCondensed(v > 40))
  // On the home page the hero's amber glow runs up behind the header until you scroll.
  const overHero = pathname === "/" && !condensed

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 animate-in fade-in slide-in-from-top-3 [animation-duration:700ms]",
        condensed
          ? "bg-background/92 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.12)] backdrop-blur-md"
          : overHero
            ? "border-transparent bg-transparent"
            : "bg-background"
      )}
    >
      {/* Fixed height: condensing changes only paint + transform, never layout (no CLS). */}
      <div className="container-site grid h-[72px] grid-cols-[1fr_auto_1fr] items-center md:h-[88px]">
        {/* Left: desktop nav / mobile burger */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6">
            {mainNav.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  className="text-[15px] text-foreground/75 transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="round" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[82%] bg-background px-6 pt-16">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Mobile">
              <ul className="flex flex-col gap-1">
                {[{ label: "Home", href: "/" }, ...mainNav].map((l) => (
                  <li key={l.href}>
                    <SheetClose asChild>
                      <Link href={l.href} className="block py-2 font-serif text-4xl">
                        {l.label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
            <SheetClose asChild>
              <Button variant="outline" size="pill" className="mt-6 justify-start bg-card" onClick={() => setSearchOpen(true)}>
                <Search /> Search fragrance
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>

        <div className={cn("transition-transform duration-300 ease-(--ease-luxe)", condensed && "scale-[0.9]")}>
          <Logo />
        </div>

        {/* Right: search + cart */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden h-11 w-[240px] items-center gap-2.5 rounded-full bg-card px-4 text-sm text-muted-foreground transition-shadow hover:shadow-sm lg:flex"
          >
            <Search className="size-4" />
            Search fragrance
            <kbd className="ml-auto font-sans text-[11px] tracking-wide">{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <Button variant="ghost" size="round" className="lg:hidden" aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search className="size-5" />
          </Button>
          <Button size="pill" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} item${count === 1 ? "" : "s"}`} className="max-sm:px-3.5">
            <ShoppingBag className="sm:hidden" />
            <span className="max-sm:hidden">Cart</span>
            <span className="tabular-nums">{count}</span>
          </Button>
        </div>
      </div>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
