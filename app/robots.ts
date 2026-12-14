import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/data'

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV === 'production' && process.env.NEXT_PUBLIC_SITE_LIVE === '1'
  return {
    rules: isProd ? { userAgent: '*', allow: '/', disallow: ['/studio', '/admin', '/api/'] } : { userAgent: '*', disallow: '/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
