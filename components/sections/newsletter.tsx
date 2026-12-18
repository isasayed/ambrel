"use client"

import Image from "next/image"
import { motion } from "motion/react"
import { SectionHeading } from "@/components/brand/heading"
import { NewsletterForm } from "@/components/forms/newsletter-form"
import { easeLuxe } from "@/components/motion/reveal"

export function Newsletter() {
  return (
    <section className="relative overflow-hidden pt-24 md:pt-32">
      <div className="container-site relative z-10">
        <div className="max-w-[560px]">
          <SectionHeading
            align="left"
            eyebrow="Stay connected"
            line1="Stay connected to"
            line2Italic="elegance in every drop"
            description="Join our fragrance circle for exclusive launches, scent stories, early access offers, and personalized perfume recommendations."
          />
          <NewsletterForm className="mt-8" />
          <p className="mt-3 text-xs text-muted-foreground">Sign-up isn&apos;t open yet, so emails aren&apos;t saved at this stage.</p>
        </div>
      </div>

      {/* Poured resin + settling bottle. Min width keeps the scene legible on phones (cropped at the sides). */}
      <motion.div
        aria-hidden
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative left-1/2 aspect-[1920/520] w-[max(100%,900px)] -translate-x-1/2 max-md:mt-16 md:-mt-24 lg:-mt-40"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, x: -80 }, show: { opacity: 1, x: 0, transition: { duration: 1.1, ease: easeLuxe } } }}
          className="absolute inset-0"
        >
          <Image src="/images/decor/resin-pour.svg" alt="" fill sizes="100vw" className="object-contain" />
        </motion.div>
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -140, rotate: 0 },
            show: { opacity: 1, y: 0, rotate: -12, transition: { type: "spring", stiffness: 120, damping: 14, delay: 0.5 } },
          }}
          className="absolute bottom-[45%] left-[53%] h-[78%] origin-bottom"
        >
          <Image src="/images/decor/newsletter-bottle.svg" alt="" width={240} height={460} className="h-full w-auto" />
        </motion.div>
      </motion.div>
    </section>
  )
}
