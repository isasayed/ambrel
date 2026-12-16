import type { Metadata } from "next"
import Link from "next/link"
import { LeafMark } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Page not found" } // layout's template adds " · Ambrel"

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <LeafMark className="h-16 w-12 text-primary" />
      <h1 className="mt-8 font-serif text-[clamp(44px,6vw,80px)] leading-none tracking-[-0.02em]">
        This scent has <em>drifted away</em>
      </h1>
      <p className="mt-5 text-muted-foreground">The page you’re looking for doesn’t exist or has moved.</p>
      <Button asChild size="pill" className="mt-8">
        <Link href="/">Back to home</Link>
      </Button>
    </section>
  )
}
