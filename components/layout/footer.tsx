import Image from "next/image"
import Link from "next/link"
import { footerNav, site } from "@/data/site"
import { Logo } from "@/components/brand/logo"
import { Parallax } from "@/components/motion/parallax"
import { Reveal } from "@/components/motion/reveal"

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20 md:pt-28">
      <div className="container-site">
        <Reveal className="mx-auto flex max-w-md flex-col items-center text-center">
          <Logo size="lg" />
          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">{site.blurb}</p>
        </Reveal>

        <Reveal stagger className="mt-14 grid gap-10 sm:grid-cols-3">
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 pointer-coarse:mt-2 pointer-coarse:space-y-0">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block text-sm text-muted-foreground transition-colors hover:text-foreground pointer-coarse:py-3">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className="text-sm font-semibold">Location</h2>
            <address className="mt-4 text-sm leading-relaxed text-muted-foreground not-italic">
              {site.address.map((a) => (
                <span key={a} className="block">
                  {a}
                </span>
              ))}
              <a href={`mailto:${site.email}`} className="mt-2 block hover:text-foreground pointer-coarse:py-3">
                {site.email}
              </a>
            </address>
          </div>
        </Reveal>
      </div>

      {/* Meadow: decorative, rises with scroll (PRD §6.2 H10). */}
      <Parallax offset={40} className="pointer-events-none relative -mt-4 md:-mt-16">
        <div className="relative aspect-[1920/640] min-h-[240px] w-full">
          <Image src="/images/meadow.svg" alt="" fill sizes="100vw" className="object-cover object-top" />
        </div>
      </Parallax>

      <div className="relative bg-[#14240a] text-[#e8ecdf]">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Ambrel. All rights reserved.</p>
          <ul className="flex gap-5">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="-my-3.5 inline-block py-3.5 opacity-80 hover:opacity-100">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
