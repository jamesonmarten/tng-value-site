import type { Metadata } from 'next'
import { PageHead, Paras } from '@/components/Chrome'
import { getAssets, getContent } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Firm Overview',
  description:
    'The Nicholson Group is a Wisconsin real estate valuation firm established in 1993, providing independent and unbiased commercial appraisals and consulting.',
}

export default async function FirmOverview() {
  const [c, { media: m }] = await Promise.all([getContent(), getAssets()])
  const [first, ...rest] = c.firmOverview
  return (
    <>
      <PageHead
        label="Firm overview"
        title="Established in 1993. Independent and unbiased."
        intro="One of the preeminent valuation consulting firms in Wisconsin."
        image={m.firm}
        pos="50% 45%"
      />

      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Firm Overview
            </h2>
            <div data-reveal="up">
              <p className="lede">{first}</p>
              <Paras items={rest} />
              <p className="closing">{c.closingLine}</p>
            </div>
          </div>
          <div className="grid">
            <div className="card values-art" data-reveal="up">
              <img src="/brand/tng-values.svg" alt="Trust, commitment, integrity" width={320} height={300} />
            </div>
            <div className="card rule" data-reveal="up">
              <h3>Our standards</h3>
              <p>Our services are provided to the highest possible standards, including complying with:</p>
              <ul className="ticks">
                {c.standards.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="commitment">
        <div className="wrap split">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Our Commitment
            </h2>
            <div data-reveal="up">
              <Paras items={c.commitmentIntro} />
            </div>
          </div>
          <div data-reveal="up">
            <h3>Core Beliefs and Values</h3>
            <ul className="ticks big">
              {c.values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap">
          <div className="prose" data-reveal="up" style={{ marginTop: 40 }}>
            <Paras items={c.commitment} />
          </div>
        </div>
      </section>
    </>
  )
}
