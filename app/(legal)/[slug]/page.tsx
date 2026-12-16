import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getLegalPage, legalPages } from "@/data/legal"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Eyebrow } from "@/components/brand/heading"

export const dynamicParams = false
export const generateStaticParams = () => legalPages.map((p) => ({ slug: p.slug }))

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const page = getLegalPage((await params).slug)
  return page ? { title: page.title, alternates: { canonical: `/${page.slug}/` } } : {}
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

/** Shared template for FAQ + policy pages (PRD §6.7). */
export default async function LegalPage({ params }: PageProps<"/[slug]">) {
  const page = getLegalPage((await params).slug)
  if (!page) notFound()
  const isFaq = page.slug === "faq"

  return (
    <div className="container-site pt-16 pb-24 md:pt-24 md:pb-32">
      <header className="max-w-[68ch]">
        <Eyebrow align="left">{page.eyebrow}</Eyebrow>
        <h1 className="mt-4 font-serif text-[clamp(44px,5vw,72px)] leading-none tracking-[-0.02em]">{page.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {page.updated}</p>
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-20">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-32 space-y-3 border-l pl-5 text-sm">
            {page.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${anchor(s.heading)}`} className="text-muted-foreground hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {isFaq ? (
          <div>
          <h2 className="sr-only">Questions</h2>
          <Accordion type="multiple" className="max-w-[68ch] border-t">
            {page.sections.map((s) => (
              <AccordionItem key={s.heading} value={s.heading} id={anchor(s.heading)} className="scroll-mt-32 border-b">
                <AccordionTrigger className="py-5 text-base">{s.heading}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{s.body}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          </div>
        ) : (
          <div className="max-w-[68ch] space-y-10">
            {page.sections.map((s) => (
              <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-32">
                <h2 className="font-serif text-3xl">{s.heading}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
