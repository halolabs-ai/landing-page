import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hola Labs Art | Creative Studio for Art, Music, Video & Websites',
  description:
    'Hola Labs Art is a multidisciplinary creative studio. We craft unique art, music, videos, and websites to help brands, creators, and innovators stand out.',
  generator: 'v0.app',
  openGraph: {
    title: 'Hola Labs Art | Creative Studio',
    description:
      'Creative studio for Art, Music, Video & Websites. Hola Labs Art helps brands, creators, and innovators stand out.',
    url: 'https://holalabs.art',
    siteName: 'Hola Labs Art',
    images: [
      {
        url: '/og-image.png', // để trong public/og-image.png
        width: 1200,
        height: 630,
        alt: 'Hola Labs Art Cover',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hola Labs Art | Creative Studio',
    description:
      'Art, Music, Video & Websites crafted by Hola Labs Art.',
    images: ['/og-image.png'], // cũng lấy từ public
  },
}
