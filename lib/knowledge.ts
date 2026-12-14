import type { Content, Person, Settings } from './content'

// Plain-text sections of the site, used by the FAQ and the optional AI assistant so both
// answer only from what the website itself says.
export type Section = { title: string; href: string; text: string }

export function faq(c: Content, s: Settings, people: Person[]): { q: string; a: string }[] {
  const certs = people.filter((p) => p.credentials).map((p) => `${p.name} (${p.credentials})`)
  return [
    {
      q: 'What areas of Wisconsin does The Nicholson Group serve?',
      a: `We appraise commercial real estate throughout the entire State of Wisconsin. Our primary markets are ${c.regions
        .filter((r) => r.name !== 'Statewide')
        .map((r) => r.name)
        .join(', ')}, and our office is in ${s.city}, ${s.state}.`,
    },
    {
      q: 'What types of property do you appraise?',
      a: `Commercial real estate only, including ${c.propertyGroups
        .map((g) => `${g.label.toLowerCase()} (${g.items.slice(0, 4).join(', ').toLowerCase()})`)
        .join('; ')}.`,
    },
    {
      q: 'What are your appraisals used for?',
      a: `Our appraisals support ${c.appraisalPurposes.join(', ').toLowerCase()}. We also provide ${c.consultingServices.join(', ').toLowerCase()}.`,
    },
    {
      q: 'Are your appraisers state certified?',
      a: `Yes. Our partners are Wisconsin Certified General Appraisers: ${certs.join(' and ')}. All of our appraisers are employees, not independent contractors.`,
    },
    {
      q: 'What standards do your appraisal reports follow?',
      a: `Our independent, unbiased opinions of value are delivered in well-documented narrative reports that comply with the ${c.standards.join(' and the ')}.`,
    },
    {
      q: 'How do I request an appraisal fee quote?',
      a: `${s.quotesNote} Call ${s.phone} or use the contact form; tell us the property address, the property type, and what the appraisal is for.`,
    },
  ]
}

export function sections(c: Content, s: Settings, people: Person[]): Section[] {
  const list = (g: { label: string; items: string[] }[]) => g.map((x) => `${x.label}: ${x.items.join('; ')}`).join('\n')
  return [
    { title: 'Firm overview', href: '/firm-overview', text: [...c.firmOverview, ...c.commitmentIntro, `Core values: ${c.values.join(', ')}`, ...c.commitment].join('\n') },
    {
      title: 'Our people',
      href: '/our-people',
      text: people
        .map((p) => [`${p.name}, ${p.title}${p.credentials ? `, ${p.credentials}` : ''}. Phone ${p.phone}. Email ${p.email}.`, ...p.bio, list(p.qualifications || [])].join('\n'))
        .join('\n\n'),
    },
    { title: 'Services', href: '/services', text: [`Appraisal services for: ${c.appraisalPurposes.join(', ')}`, c.consultingIntro, c.consultingServices.join(', ')].join('\n') },
    { title: 'Clients', href: '/clients-experience', text: [...c.clientsIntro, list(c.clientGroups)].join('\n') },
    { title: 'Property experience', href: '/clients-experience#experience', text: [...c.experienceIntro, list(c.propertyGroups)].join('\n') },
    { title: 'Service area', href: '/service-area', text: [...c.areaIntro, ...c.regions.map((r) => `${r.name}: ${r.summary} Communities: ${r.communities.join(', ')}`)].join('\n') },
    {
      title: 'Contact',
      href: '/contact',
      text: `${s.firmName} LLC, ${s.street}, ${s.city}, ${s.state} ${s.zip}. Phone ${s.phone}. Email ${s.email}. ${s.quotesNote}`,
    },
    { title: 'Frequently asked questions', href: '/services#faq', text: faq(c, s, people).map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n') },
  ]
}
