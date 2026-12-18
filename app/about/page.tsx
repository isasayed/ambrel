import type { Metadata } from "next"
import Image from "next/image"
import { stats } from "@/data/site"
import { cn } from "@/lib/utils"
import { Eyebrow, SectionHeading } from "@/components/brand/heading"
import { BottleMask } from "@/components/brand/bottle-mask"
import { FlowerIcon } from "@/components/brand/icons"
import { Marquee } from "@/components/brand/marquee"
import { Reveal } from "@/components/motion/reveal"
import { StatCounter } from "@/components/motion/stat-counter"
import { Newsletter } from "@/components/sections/newsletter"

export const metadata: Metadata = {
  title: "About",
  description: "The story of Ambrel: a New York fragrance house blending natural ingredients with timeless craftsmanship.",
  alternates: { canonical: "/about/" },
}

const story = [
  {
    eyebrow: "Origins",
    title: ["Born from", "a single memory"],
    body: "Ambrel began with the scent of a garden after rain: moss, wet stone and a magnolia in bloom. We wanted to bottle that feeling of a moment you never forget.",
    image: "/images/products/moss-and-rain-2.webp",
  },
  {
    eyebrow: "Ingredients",
    title: ["Sourced with", "patience and care"],
    body: "We work with small growers and distillers: oud from sustainable plantations, iris aged for years, vanilla cured by hand. Fewer ingredients, chosen better.",
    image: "/images/products/amber-dusk-2.webp",
  },
  {
    eyebrow: "Craft",
    title: ["Blended slowly,", "made to linger"],
    body: "Every fragrance is macerated in small batches for weeks before bottling, so the notes settle into one another and stay with you from morning to night.",
    image: "/images/products/golden-muse-2.webp",
  },
]

const values = [
  { title: "Natural sourcing", body: "Responsibly harvested botanicals and resins, traced to their origin." },
  { title: "Small batches", body: "Blended and bottled in limited runs for consistency and care." },
  { title: "Lasting character", body: "High-concentration eaux de parfum designed to last 8–10 hours." },
]

export default function AboutPage() {
  return (
    <>
      <section className="container-site pt-16 md:pt-24">
        <SectionHeading
          as="h1"
          eyebrow="About Ambrel"
          line1="More than a perfume,"
          line2Italic="a personal signature"
          description="Ambrel creates fragrances that become part of your story. Elegant, intimate and memorable, made for the moments you want to keep."
        />
        {/* The hero bottle, feathered into the same amber glow as the home page. */}
        <Reveal className="relative mt-14 aspect-[4/3] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,#f3d1ae_0%,#f1c48f_40%,rgb(217_130_28/0.3)_70%,var(--smoke)_100%)] md:aspect-[21/9]">
          <div className="relative mx-auto h-full aspect-square [mask:radial-gradient(closest-side,#000_72%,transparent)]">
            <Image src="/images/hero-visual.webp" alt="An Ambrel perfume bottle on a mossy branch dripping golden resin, with white blossoms, framed by a glowing orange arch" fill preload sizes="(min-width: 768px) 520px, 80vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="container-site space-y-24 py-24 md:space-y-32 md:py-32">
        {story.map((s, i) => (
          <div key={s.eyebrow} className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
            <Reveal className={cn("mx-auto w-full max-w-[320px]", i % 2 && "md:order-2")}>
              <BottleMask variant="flask" src={s.image} alt="" sizes="320px" />
            </Reveal>
            <Reveal stagger>
              <Eyebrow align="left">{s.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-serif text-[clamp(36px,4vw,56px)] leading-none tracking-[-0.02em]">
                {s.title[0]}
                <br />
                <em>{s.title[1]}</em>
              </h2>
              <p className="mt-5 max-w-[460px] leading-relaxed text-muted-foreground">{s.body}</p>
            </Reveal>
          </div>
        ))}
      </section>

      <section className="bg-muted py-20 md:py-24">
        <div className="container-site grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s) => (
            <StatCounter key={s.label} {...s} />
          ))}
        </div>
      </section>

      <section className="container-site py-24 md:py-32">
        <SectionHeading eyebrow="Our values" line1="What we" line2Italic="stand for" />
        <Reveal stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="h-full rounded-2xl bg-card p-8">
              <FlowerIcon variant={i} className="size-10 text-eyebrow" />
              <h3 className="mt-6 font-serif text-3xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <Marquee />
      <Newsletter />
    </>
  )
}
