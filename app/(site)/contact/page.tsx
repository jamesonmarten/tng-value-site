import type { Metadata } from 'next'
import { PageHead, tel } from '@/components/Chrome'
import { getPeople, getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact The Nicholson Group in Hartland, Wisconsin, for commercial real estate appraisal fee quotes and timing.',
}

export default async function Contact() {
  const [s, people] = await Promise.all([getSettings(), getPeople()])
  const address = `${s.street}, ${s.city}, ${s.state} ${s.zip}`
  return (
    <>
      <PageHead label="Contact" title="Let us know if we can be of service" intro={s.quotesNote} />

      <section className="section">
        <div className="wrap split">
          <ul className="contact-list" data-reveal="up">
            {people.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>
                {p.phone && <a href={tel(p.phone)}>{p.phone}</a>}
                {p.email && (
                  <small>
                    <a href={`mailto:${p.email}`} style={{ font: 'inherit', color: 'var(--brand)' }}>
                      {p.email}
                    </a>
                  </small>
                )}
              </li>
            ))}
            <li>
              <strong>Main office</strong>
              <a href={tel(s.phone)}>{s.phone}</a>
            </li>
            {s.hours && (
              <li>
                <strong>Hours</strong>
                <span>{s.hours}</span>
              </li>
            )}
          </ul>
          <div className="card rule" data-reveal="up">
            <h3>{s.firmName} LLC</h3>
            <p>
              {s.street}
              <br />
              {s.city}, {s.state} {s.zip}
            </p>
            <p>{s.quotesNote}</p>
            <p>
              <a href="#quote">Request a fee quote online</a>
            </p>
            <a className="btn btn-outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener">
              Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
