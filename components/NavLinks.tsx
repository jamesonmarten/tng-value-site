'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

type Item = { href: string; label: string }

const isCurrent = (path: string, href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`))

export function NavLinks({ items }: { items: Item[] }) {
  const path = usePathname() || '/'
  return (
    <nav className="nav" aria-label="Main">
      {items.map((i) => (
        <Link key={i.href} href={i.href} aria-current={isCurrent(path, i.href) ? 'page' : undefined}>
          {i.label}
        </Link>
      ))}
    </nav>
  )
}

export function MobileMenu({ items }: { items: Item[] }) {
  const path = usePathname() || '/'
  const ref = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.open = false
  }, [path])
  return (
    <details className="menu" ref={ref}>
      <summary aria-label="Open menu">Menu</summary>
      <div className="menu-panel">
        {items.map((i) => (
          <Link key={i.href} href={i.href} aria-current={isCurrent(path, i.href) ? 'page' : undefined}>
            {i.label}
          </Link>
        ))}
      </div>
    </details>
  )
}
