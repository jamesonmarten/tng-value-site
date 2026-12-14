import type { Metadata } from 'next'
import { PageHead, Paras } from '@/components/Chrome'
import { getAssets, getContent } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Clients & Experience',
  description:
    'Long-term clients across Wisconsin, from financial institutions and law firms to municipalities and corporations, and experience with commercial, industrial, senior care, recreational, and land properties.',
}

export default async function ClientsExperience() {
  const [c, { media: m }] = await Promise.all([getContent(), getAssets()])
  return (
    <>
      <PageHead
        label="Clients & experience"
        title="Known by the clients we serve"
        intro="Referrals are our livelihood. Specific references will be provided upon request."
        image={m.clients}
      />

      <section className="section">
        <div className="wrap">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Our Clients
            </h2>
            <div data-reveal="up">
              <Paras items={c.clientsIntro} />
            </div>
          </div>
          <h3 data-reveal="up" style={{ marginTop: 40 }}>
            The Nicholson Group Client Listing
          </h3>
          <p className="acc-hint" data-reveal="up">
            {c.clientGroups.reduce((n, g) => n + g.items.length, 0)} clients in {c.clientGroups.length} groups. Tap a group to open it.
          </p>
          <div className="acc-list" data-reveal="up">
            {c.clientGroups.map((g, idx) => (
              <details className="acc" key={g.label} open={idx === 0}>
                <summary>
                  <span className="acc-title">{g.label}</span>
                  <span className="acc-count">{g.items.length}</span>
                </summary>
                <div className="acc-body">
                  <ul className={`ticks cols${g.items.length > 20 ? ' three' : ''}`}>
                    {g.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt" id="experience">
        <div className="wrap">
          <div className="prose">
            <h2 className="title" data-reveal="up">
              Our Experience
            </h2>
            <div data-reveal="up">
              <Paras items={c.experienceIntro} />
            </div>
          </div>
          <div className="grid g3 stagger" style={{ marginTop: 30 }}>
            {c.propertyGroups.map((g) => (
              <div className="card" key={g.label} data-reveal="up">
                <h3>{g.label}</h3>
                <ul className="ticks">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
