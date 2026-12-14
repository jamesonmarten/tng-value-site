import type { MetadataRoute } from 'next'
import { NAV } from '@/components/Chrome'
import { siteUrl } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV, { href: '/privacy' }, { href: '/terms' }].map((n) => ({
    url: `${siteUrl}${n.href === '/' ? '' : n.href}`,
    changeFrequency: 'yearly',
    priority: n.href === '/' ? 1 : 0.7,
  }))
}
