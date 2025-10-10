import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { FirebaseAnalytics } from '@/components/FirebaseAnalytics'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hola Labs Art | Creative Studio for Art, Music, Video & Websites',
  description:
    'Hola Labs Art is a multidisciplinary creative studio. We craft unique art, music, videos, and websites to help brands, creators, and innovators stand out.',
  generator: 'v0.app',
  openGraph: {
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <Analytics /> 
        <FirebaseAnalytics /> {/* Gắn Firebase Analytics */}
      </body>
    </html>
  )
}
