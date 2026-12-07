import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://anjalizalani.com'),
  title: 'Anjali Zalani: Technical Producer & XR Developer',
  description: 'I produce and build experiences you can step inside: Apple Vision Pro apps, interactive installations and XR. VP of Operations at Terra Labs, USC Iovine and Young Academy. Looking for Summer 2027 internships.',
  openGraph: {
    title: 'Anjali Zalani: Technical Producer & XR Developer',
    description: 'Apple Vision Pro apps, interactive installations and XR. Looking for Summer 2027 internships.',
    url: 'https://anjalizalani.com',
    siteName: 'Anjali Zalani',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anjali Zalani: Technical Producer & XR Developer',
    description: 'Apple Vision Pro apps, interactive installations and XR.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>{children}</body>
    </html>
  )
}