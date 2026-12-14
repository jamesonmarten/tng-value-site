import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Paras, Words, tel } from '@/components/Chrome'
import { HeroVideo } from '@/components/Motion'
import { getAssets, getContent, getSettings } from '@/lib/data'

export default async function Home() {
  const [c, s, { media: m }] = await Promise.all([getContent(), getSettings(), getAssets()])
  return (
    <>
      <section className="hero">
        <div className="media" aria-hidden="true">
          <div className="media-inner" data-parallax="hero" style={{ '--pos': '50% 36%' } as CSSProperties}>
            <img src={m.homePoster} alt="" />
            <HeroVideo src={m.homeVideo} />
          </div>
          <div className="shade" />
        </div>
        <div className="wrap hero-body" data-parallax="fade">
          <span className="label hero-label">Real Estate Valuation and Consulting</span>
          <h1>
            <Words text={c.heroHeadline} />
          </h1>
          <p className="hero-sub">{c.heroSubhead}</p>
          <div className="actions">
            <a className="btn btn-primary" href={tel(s.phone)}>
              Call {s.phone}
            </a>
            <a className="btn btn-ghost" href={`mailto:${s.email}`}>
              Email {s.email}
            </a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats">
          <div className="stat">
            <strong>1993</strong>
            <span>Serving Wisconsin since</span>
          </div>
          <div className="stat">
            <strong>Commercial</strong>
            <span>Commercial real estate only</span>
          </div>
          <div className="stat">
            <strong>Statewide</strong>
            <span>Milwaukee, Madison, Fox Valley</span>
          </div>
          <div className="stat">
            <strong>USPAP</strong>
            <span>Compliant narrative reports</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Integrity. Trust. Commitment.
            </h2>
            <div data-reveal="up">
              <Paras items={c.welcome} />
              <p>
                <strong>Integrity. Trust. Commitment.</strong> {c.homeIntro.join(' ')}
              </p>
              <div className="values" aria-label="Our core values">
                {c.values.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
              <p style={{ marginTop: 32 }}>
                <Link className="btn btn-outline" href="/firm-overview">
                  About the firm
                </Link>
              </p>
            </div>
          </div>
          <div className="card values-art" data-reveal="up">
            <img src="/brand/tng-values.svg" alt="Trust, commitment, integrity" width={320} height={300} />
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2 className="title" data-reveal="up">
            Valuation and consulting for commercial property
          </h2>
          <div className="grid g3 stagger">
            <div data-reveal="up">
              <Link className="card card-link" href="/services">
                <h3>Appraisal services</h3>
                <p>Narrative appraisals for financing, acquisition and disposition, estate and gift tax, insurance, financial reporting, and property assessment appeals.</p>
              </Link>
            </div>
            <div data-reveal="up">
              <Link className="card card-link" href="/services#consulting">
                <h3>Consulting services</h3>
                <p>Highest and best use analysis, market studies, investment analysis, partial interests, dispute resolution, and contaminated properties.</p>
              </Link>
            </div>
            <div data-reveal="up">
              <Link className="card card-link" href="/clients-experience#experience">
                <h3>Property expertise</h3>
                <p>Commercial, industrial, and land, plus established expertise in senior care and recreational properties.</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="media" aria-hidden="true">
          <div className="media-inner" data-parallax="band" style={{ '--pos': '50% 45%' } as CSSProperties}>
            <img src={m.band} alt="" />
          </div>
          <div className="shade" />
        </div>
        <div className="wrap" data-reveal="up">
          <h2>{c.statementHeadline}</h2>
          <p>{c.statementText}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title" data-reveal="up">
              Local market knowledge, statewide reach
            </h2>
            <div data-reveal="up">
              <Paras items={c.areaIntro} />
              <Link className="btn btn-outline" href="/service-area">
                See where we work
              </Link>
            </div>
          </div>
          <ul className="region-list stagger">
            {c.regions.map((r) => (
              <li key={r.name} data-reveal="up">
                <strong>{r.name}</strong>
                <span>{r.communities.slice(0, 3).join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
