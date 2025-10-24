import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SEO_CONFIG, generateMetaTags, STRUCTURED_DATA, generateJsonLd } from '@/lib/seo'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'GP Pharma - Your Partner in Veterinary Excellence',
  description: SEO_CONFIG.description,
  keywords: SEO_CONFIG.keywords.join(', '),
  openGraph: {
    title: 'GP Pharma - Your Partner in Veterinary Excellence',
    description: SEO_CONFIG.description,
    url: '/',
    siteName: 'GP Pharma',
    images: [
      {
        url: '/placeholder-logo.svg',
        width: 1200,
        height: 630,
        alt: 'GP Pharma Logo'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GP Pharma - Your Partner in Veterinary Excellence',
    description: SEO_CONFIG.description,
    images: ['/placeholder-logo.svg']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  alternates: {
    canonical: '/',
    languages: {
      'en': '/'
    }
  }
}

export const icons = {
  tabs: "/icon.jpg",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={generateJsonLd(STRUCTURED_DATA.organization)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={generateJsonLd(STRUCTURED_DATA.pharmaceuticalCompany)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={generateJsonLd(STRUCTURED_DATA.product)}
        />

        {/* Additional SEO Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="msapplication-TileColor" content="#1e40af" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="GP Pharma" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" href="/icon.jpg" />
        <link rel="apple-touch-icon" href="/icon.jpg" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
