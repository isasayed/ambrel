import type { Metadata, Viewport } from "next"
import { Fraunces, Gloock, Hanken_Grotesk } from "next/font/google"
import { site } from "@/data/site"
import { Providers } from "@/components/providers"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const fraunces = Fraunces({
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"], // no italic: the site sets none (saves ~118 KB)
  subsets: ["latin"],
})
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] })
// Wordmark only: high-contrast strokes, like poured resin.
const gloock = Gloock({ variable: "--font-gloock", weight: "400", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ambrel: Luxury Fragrance House", template: "%s · Ambrel" },
  description: site.description,
  openGraph: { type: "website", siteName: "Ambrel", locale: "en_US" },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#e8e4de" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable} ${gloock.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <Providers>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster position="bottom-right" />
          </Providers>
      </body>
    </html>
  )
}
