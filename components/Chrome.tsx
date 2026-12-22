import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Person } from '@/lib/content'
import type { SiteSettings as Settings } from '@/lib/data'
import { LeadForm } from './LeadForm'
import { MobileMenu, NavLinks } from './NavLinks'

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/firm-overview', label: 'Firm Overview' },
  { href: '/our-people', label: 'Our People' },
  { href: '/services', label: 'Services' },
  { href: '/clients-experience', label: 'Clients & Experience' },
  { href: '/service-area', label: 'Service Area' },
  { href: '/contact', label: 'Contact' },
]

// "262-369-5400 x2" -> "tel:+12623695400,2" (the comma dials the extension after a pause)
export const tel = (phone: string) => {
  const [num, ext] = phone.split(/\s*(?:x|ext\.?)\s*/i)
  return `tel:+1${num.replace(/\D/g, '')}${ext ? `,${ext.replace(/\D/g, '')}` : ''}`
}

function Brand({ s }: { s: Settings }) {
  return (
    <Link href="/" className="brand" aria-label={`${s.firmName} home`}>
      <img className="brand-logo logo-dark" src={s.logoUrl || '/brand/tng-mark.svg'} alt="" width={416} height={152} />
      <img className="brand-logo logo-light" src={s.logoWhiteUrl || '/brand/tng-mark-white.svg'} alt="" width={416} height={152} />
      <span className="brand-text">
        <span className="brand-name">
          {s.firmName} <small>LLC</small>
        </span>
        <span className="brand-sub">{s.tagline}</span>
      </span>
    </Link>
  )
}

export function Header({ s }: { s: Settings }) {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <div className="site-head">
        <div className="topbar">
          <div className="wrap">
            <span className="hide-sm">Serving all of Wisconsin</span>
            <a href={`mailto:${s.email}`}>{s.email}</a>
            <a href={tel(s.phone)}>{s.phone}</a>
          </div>
        </div>
        <header className="header">
          <div className="wrap">
            <Brand s={s} />
            <NavLinks items={NAV.slice(1)} />
            <MobileMenu items={NAV} />
          </div>
        </header>
      </div>
    </>
  )
}

export function Cta({ s, quoter }: { s: Settings; quoter?: Person }) {
  return (
    // Same lead form on every page. data-nosnippet keeps it out of search result snippets.
    <section className="cta lead" id="quote" aria-labelledby="quote-title" data-nosnippet>
      <div className="wrap lead-wrap">
        <div className="lead-intro" data-reveal="up">
          <h2 id="quote-title">Need a commercial appraisal?</h2>
          <p>{s.quotesNote} Send the basics and we&apos;ll reply with a fee quote and timing, usually within one business day.</p>
          <div className="actions">
            <a className="btn btn-primary" href={tel(quoter?.phone || s.phone)}>
              Call {quoter?.phone || s.phone}
            </a>
            <a className="btn btn-ghost" href={`mailto:${quoter?.email || s.email}`}>
              Email {quoter ? quoter.name.split(' ')[0] : 'us'}
            </a>
          </div>
        </div>
        <LeadForm fallbackTo={[quoter?.email, s.email].filter((x, i, a) => x && a.indexOf(x) === i).join(',')} phone={s.phone} />
      </div>
    </section>
  )
}

export function Footer({ s, people }: { s: Settings; people: Person[] }) {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img className="footer-logo" src={s.logoWhiteUrl || '/brand/tng-mark-white.svg'} alt="" width={416} height={152} />
              <span>
                <span className="brand-name">
                  {s.firmName} <small>LLC</small>
                </span>
                <span className="brand-sub">{s.tagline}</span>
              </span>
            </div>
            <p>
              Commercial real estate valuation and consulting. Independent, USPAP-compliant appraisals for financial
              institutions, law firms, corporations and governmental bodies across Wisconsin since 1993.
            </p>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={tel(s.phone)}>{s.phone}</a>
              </li>
              {people.map((p) => (
                <li key={p.name}>
                  {p.name}
                  <br />
                  {p.phone && <a href={tel(p.phone)}>{p.phone}</a>}
                  {p.phone && p.email && ' · '}
                  {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
                </li>
              ))}
              <li>
                {s.street}
                <br />
                {s.city}, {s.state} {s.zip}
              </li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {s.firmName} LLC. All rights reserved.
          </span>
          <span className="legal-links">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
            <span>Commercial real estate appraisal in Wisconsin</span>
            <a className="site-credit" href="https://devcabin.tech" target="_blank" rel="noopener">
              Site by Dev Cabin Technologies
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

// Headline whose words rise in one by one.
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="w">
            <span style={{ '--i': i } as CSSProperties}>{w}</span>
          </span>{' '}
        </span>
      ))}
    </>
  )
}

export function PageHead({
  label,
  title,
  intro,
  image,
  pos = '50% 50%',
}: {
  label: string
  title: string
  intro?: string
  image?: string
  pos?: string
}) {
  return (
    <section className={`page-head${image ? ' has-media' : ''}`}>
      {image && (
        <div className="media" aria-hidden="true">
          <div className="media-inner" data-parallax="hero" style={{ '--pos': pos } as CSSProperties}>
            <img src={image} alt="" />
          </div>
          <div className="shade" />
        </div>
      )}
      <div className="wrap" data-parallax="fade">
        <span className="label">{label}</span>
        <h1>
          <Words text={title} />
        </h1>
        {intro && <p>{intro}</p>}
      </div>
    </section>
  )
}

export function Paras({ items }: { items: string[] }): ReactNode {
  return items.map((t, i) => <p key={i}>{t}</p>)
}
