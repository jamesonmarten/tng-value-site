import '@fontsource/libre-caslon-display'
import '@fontsource-variable/public-sans'
import '../globals.css'
import '../enhance.css'
import { Cta, Footer, Header, tel } from '@/components/Chrome'
import { Assistant } from '@/components/Assistant'
import { Motion } from '@/components/Motion'
import { Analytics } from '@/components/Analytics'
import { getAssets, getContent, getPeople, getSettings, siteUrl } from '@/lib/data'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, people, c, assets] = await Promise.all([getSettings(), getPeople(), getContent(), getAssets()])
  const quoter = people.find((p) => p.name === s.quotesContact)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${s.firmName} LLC`,
    alternateName: s.shortName,
    slogan: 'Integrity matters',
    description: 'Commercial real estate valuation and consulting serving all of Wisconsin.',
    url: siteUrl,
    logo: `${siteUrl}/brand/tng-mark.svg`,
    telephone: `+1-${s.phone}`,
    email: s.email,
    foundingDate: '1993',
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.street,
      addressLocality: s.city,
      addressRegion: s.state,
      postalCode: s.zip,
      addressCountry: 'US',
    },
    '@id': `${siteUrl}/#firm`,
    image: `${siteUrl}/opengraph-image`,
    priceRange: 'Fee quote on request',
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.street}, ${s.city}, ${s.state} ${s.zip}`)}`,
    areaServed: [
      { '@type': 'State', name: 'Wisconsin' },
      ...c.regions.filter((r) => r.name !== 'Statewide').map((r) => ({ '@type': 'AdministrativeArea', name: `${r.name}, Wisconsin` })),
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Commercial real estate appraisal services',
      itemListElement: [...c.appraisalPurposes.map((x) => `${x} appraisal`), ...c.consultingServices].map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
    knowsAbout: ['Commercial real estate appraisal', 'Valuation consulting', ...c.consultingServices],
    employee: people.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.title, email: p.email })),
  }
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      <Header s={s} />
      <main id="main">{children}</main>
      <Cta s={s} quoter={quoter} />
      <Footer s={s} people={people} />
      <nav className="mobile-bar" aria-label="Quick contact">
        <a className="call" href={tel(s.phone)}>
          Call the office
        </a>
        <a className="mail" href="#quote">
          Request a quote
        </a>
      </nav>
      {assets.assistantEnabled && <Assistant greeting={assets.assistantGreeting} />}
      <Motion />
      <Analytics />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
