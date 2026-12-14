import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/Chrome'
import { getAssets, getContent, getPeople, getSettings } from '@/lib/data'
import { faq } from '@/lib/knowledge'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Commercial real estate appraisals for financing, acquisition and disposition, estate and gift tax, insurance, financial reporting, and property assessment appeals, plus valuation consulting.',
}

export default async function Services() {
  const [c, { media: m }, s, people] = await Promise.all([getContent(), getAssets(), getSettings(), getPeople()])
  const qa = faq(c, s, people)
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  }
  return (
    <>
      <PageHead
        label="Our services"
        title="Commercial appraisal and valuation consulting"
        intro="Independent opinions of value in well-documented narrative reports."
        image={m.services}
      />

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title" data-reveal="up">
              We provide appraisal services for
            </h2>
            <ul className="ticks big" data-reveal="up">
              {c.appraisalPurposes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="card rule" data-reveal="up">
            <h3>Who we work with</h3>
            <ul className="ticks">
              <li>Banks, credit unions, and AMCs ordering appraisals for loan underwriting</li>
              <li>Attorneys and the clients they represent</li>
              <li>Investors and property owners</li>
              <li>Corporations, estates, and public agencies</li>
            </ul>
            <p style={{ marginTop: 18 }}>
              We appraise commercial real estate only. See our <Link href="/clients-experience">client listing</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt" id="consulting">
        <div className="wrap split">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Client services
            </h2>
            <p data-reveal="up">{c.consultingIntro}</p>
          </div>
          <ul className="ticks big" data-reveal="up">
            {c.consultingServices.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="wrap">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Common questions
            </h2>
          </div>
          <div className="acc-list" data-reveal="up">
            {qa.map((x, idx) => (
              <details className="acc" key={x.q} open={idx === 0}>
                <summary>
                  <span className="acc-title">{x.q}</span>
                </summary>
                <div className="acc-body">
                  <p>{x.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </section>
    </>
  )
}
