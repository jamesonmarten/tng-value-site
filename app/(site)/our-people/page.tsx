import type { Metadata } from 'next'
import { PageHead, Paras, tel } from '@/components/Chrome'
import { getContent, getPeople } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Our People',
  description: 'Meet the Wisconsin Certified General Appraisers at The Nicholson Group: Michael J. Tompkins and Caleb E. Nicholson.',
}

export default async function OurPeople() {
  const [c, people] = await Promise.all([getContent(), getPeople()])
  return (
    <>
      <PageHead label="Our people" title="Professionals who have been there before" intro="All our appraisers are employees, not independent contractors." />

      <section className="section">
        <div className="wrap">
          <div className="prose" data-reveal="up">
            <Paras items={c.peopleIntro} />
          </div>
          <div className="grid people" style={{ marginTop: 40 }}>
            {people.map((p, idx) => (
              <article className="card person" key={p.name} data-reveal="up">
                <div className="avatar">
                  {p.photoUrl ? (
                    <img src={p.photoUrl} alt={`${p.name}, ${p.title}`} />
                  ) : (
                    <>
                      {/* Placeholder until real headshots arrive */}
                      <img src={`/people/placeholder-${(idx % 2) + 1}.svg`} alt="" width={300} height={360} />
                      <span className="avatar-shine" aria-hidden="true" />
                      <span className="avatar-note">Photo coming soon</span>
                    </>
                  )}
                </div>
                <div>
                  <h2>{p.name}</h2>
                  <p className="creds">
                    {p.title}
                    {p.credentials && <span>{p.credentials}</span>}
                  </p>
                  <p className="reach">
                    {p.phone && <a href={tel(p.phone)}>{p.phone}</a>}
                    {p.email && <a href={`mailto:${p.email}`}>{p.email}</a>}
                  </p>
                  <Paras items={p.bio} />
                  {p.certificateUrl && (
                    <figure className="license">
                      <a href={p.certificateUrl} target="_blank" rel="noopener">
                        <img src={p.certificateUrl} alt={`State of Wisconsin appraiser license certificate for ${p.name}`} loading="lazy" width={480} height={360} />
                      </a>
                      <figcaption>{p.credentials || 'Wisconsin license certificate'}</figcaption>
                    </figure>
                  )}
                  {p.qualifications && p.qualifications.length > 0 && (
                    <details className="quals">
                      <summary>Professional qualifications</summary>
                      <dl>
                        {p.qualifications.map((g) => (
                          <div key={g.label} style={{ display: 'contents' }}>
                            <dt>{g.label}</dt>
                            <dd>
                              {g.items.length === 1 ? (
                                g.items[0]
                              ) : (
                                <ul>
                                  {g.items.map((i) => (
                                    <li key={i}>{i}</li>
                                  ))}
                                </ul>
                              )}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
