import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { site } from "@/data/site"
import { getLegalPage } from "@/data/legal"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "@/components/brand/heading"
import { ContactForm } from "@/components/forms/contact-form"
import { Reveal } from "@/components/motion/reveal"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ambrel: product questions, orders, press and partnerships.",
  alternates: { canonical: "/contact/" },
}

export default function ContactPage() {
  const faq = getLegalPage("faq")!.sections.slice(0, 3)
  return (
    <>
      <section className="container-site pt-16 pb-24 md:pt-24 md:pb-32">
        <SectionHeading as="h1" eyebrow="Contact" line1="We'd love to" line2Italic="hear from you" />
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1} className="space-y-8 rounded-2xl bg-muted p-8 md:p-10">
            <div>
              <h2 className="text-sm font-semibold">Studio</h2>
              <address className="mt-2 text-muted-foreground not-italic">
                {site.address.map((a) => (
                  <span key={a} className="block">
                    {a}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Email</h2>
              <a href={`mailto:${site.email}`} className="mt-2 block font-serif text-2xl italic hover:text-primary">
                {site.email}
              </a>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Hours</h2>
              <p className="mt-2 text-muted-foreground">{site.hours}</p>
            </div>
            <div>
              <h2 className="text-sm font-semibold">Follow</h2>
              <ul className="mt-2 flex gap-5">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-muted py-20 md:py-28">
        <div className="container-site max-w-[840px]">
          <SectionHeading eyebrow="FAQ" line1="Before you" line2Italic="ask" />
          <Accordion type="single" collapsible className="mt-12 border-t border-foreground/10">
            {faq.map((f) => (
              <AccordionItem key={f.heading} value={f.heading} className="border-b border-foreground/10">
                <AccordionTrigger className="py-5 text-base">{f.heading}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.body}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-8 text-center">
            <Button asChild variant="arrow">
              <Link href="/faq/">
                All questions <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
