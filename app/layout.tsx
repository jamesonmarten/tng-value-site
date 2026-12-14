import type { Metadata } from 'next'
import { siteUrl } from '@/lib/data'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'The Nicholson Group | Commercial Real Estate Appraisal in Wisconsin',
    template: '%s | The Nicholson Group',
  },
  description:
    'Independent commercial real estate appraisal and valuation consulting for lenders, attorneys, investors, and property owners across Wisconsin since 1993.',
  applicationName: 'The Nicholson Group',
  keywords: ['commercial real estate appraisal', 'commercial appraiser Wisconsin', 'Milwaukee commercial appraisal', 'Madison commercial appraisal', 'Fox Valley appraisal', 'property tax appeal appraisal', 'estate appraisal Wisconsin', 'valuation consulting'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'The Nicholson Group', locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
