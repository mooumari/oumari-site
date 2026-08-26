import type { Metadata } from 'next'
import { Bricolage_Grotesque, Inter_Tight, JetBrains_Mono } from 'next/font/google'
import { Footer, Header } from '@/components/chrome'
import { JsonLd } from '@/components/json-ld'
import { PreviewBar } from '@/components/preview-bar'
import { ThemeScript } from '@/components/theme-script'
import { personSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import './globals.css'

/* Display: a grotesque with actual quirks in it — the g, the a, the tightness
   at weight — so headings read as drawn rather than as set. Used big or not
   at all. */
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display-stack',
  display: 'swap',
})

const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-sans-stack',
  display: 'swap',
})

/* Kept from the first pass: it still sets the labels and counts, and it is
   the face the social preview cards are drawn in. */
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-stack',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <JsonLd data={personSchema()} />
        <JsonLd data={websiteSchema()} />
      </head>
      <body className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:border focus:border-accent focus:bg-raised focus:px-3 focus:py-1.5 focus:text-[0.8125rem]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <PreviewBar />
      </body>
    </html>
  )
}
