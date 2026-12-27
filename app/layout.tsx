import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'
import { Navbar } from '@/components/navbar'
import { MotionProvider } from '@/components/motion-provider'

const inter = Inter({ subsets: ['latin'] })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

const siteTitle = 'Thomas Boye Asante, Product Designer'
const siteDescription = 'Thomas Boye Asante is a product designer specializing in technical workflows, interaction design and accessibility. Explore YenDidii, Culdaet Audio and Scout Cam.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.thomasboyeasante.com'),
  title: { default: siteTitle, template: '%s | Thomas Boye Asante' },
  description: siteDescription,
  keywords: 'Product Designer, UI/UX Designer, Accessible Web Design, Section 508, Figma, USA',
  authors: [{ name: 'Thomas Boye Asante' }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: 'https://www.thomasboyeasante.com',
    siteName: 'Thomas Boye Asante',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${outfit.variable}`}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gray-900 focus:px-4 focus:py-3 focus:text-white">Skip to content</a>
        <MotionProvider>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="min-h-screen bg-gradient-hero focus:outline-none">
            {children}
          </main>
        </MotionProvider>
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}