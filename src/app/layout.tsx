import type { Metadata } from 'next'
import { JetBrains_Mono, Inter } from 'next/font/google'
import { Footer, Header } from '@/components/chrome'
import { JsonLd } from '@/components/json-ld'
import { ThemeScript } from '@/components/theme-script'
import { personSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import './globals.css'

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-stack',
  display: 'swap',
})

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans-stack',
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
      <body className={`${mono.variable} ${sans.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:border focus:border-accent focus:bg-raised focus:px-3 focus:py-1.5 focus:text-[0.8125rem]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
