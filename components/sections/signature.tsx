"use client"

import { motion } from "motion/react"
import { bySlugs } from "@/data/products"
import { signatureSlugs } from "@/data/site"
import { ProductCard } from "@/components/commerce/product-card"
import { easeLuxe } from "@/components/motion/reveal"

/** Three priced cards: the centre enters first, the sides slide in from dimmed (PRD §5.2). */
export function SignatureCards() {
  const items = bySlugs(signatureSlugs)
  return (
    <motion.ul
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className="-mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0"
    >
      {items.map((p, i) => {
        const centre = i === 1
        return (
          <motion.li
            key={p.slug}
            variants={{
              hidden: centre ? { opacity: 0, y: 24, filter: "blur(8px)" } : { opacity: 0, x: i === 0 ? -40 : 40 },
              show: { opacity: 1, x: 0, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: easeLuxe, delay: centre ? 0 : 0.35 } },
            }}
            className="w-[85%] shrink-0 snap-center md:w-auto"
          >
            <ProductCard product={p} />
          </motion.li>
        )
      })}
    </motion.ul>
  )
}
