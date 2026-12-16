import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import './globals.css'

const heading = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '800'], variable: '--font-bricolage' })
const body = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-figtree' })

export const metadata: Metadata = {
  title: 'Teoric · Aprende piano',
  description: 'De tu primera nota a tocar como profesional. 4 niveles, 16 módulos, biblioteca de acordes, detector de acordes y círculo de quintas. Funciona sin internet.',
  generator: 'v0.app',
  manifest: '/manifest.webmanifest',
  applicationName: 'Teoric',
  appleWebApp: { capable: true, title: 'Teoric', statusBarStyle: 'default' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#fdf6e9',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
