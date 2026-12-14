import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { PageHead, Paras } from '@/components/Chrome'
import { getAssets, getContent } from '@/lib/data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Service Area',
  description: 'Commercial real estate appraisals throughout the State of Wisconsin, focused on Metro Milwaukee, Metro Madison, and the Fox Valley.',
}

const i = (n: number) => ({ '--i': n }) as CSSProperties

export default async function ServiceArea() {
  const [c, { media: m }] = await Promise.all([getContent(), getAssets()])
  return (
    <>
      <PageHead
        label="Service area"
        title="Serving the entire State of Wisconsin"
        intro="Primary markets in Metro Milwaukee, Metro Madison, and the Fox Valley, with assignments statewide."
        image={m.area}
        pos="50% 40%"
      />

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="prose" data-reveal="up">
              <Paras items={c.areaIntro} />
            </div>
            <div className="grid stagger">
              {c.regions.map((r) => (
                <div className="card" key={r.name} data-reveal="up">
                  <h3>{r.name}</h3>
                  <p>{r.summary}</p>
                  <ul className="pills">
                    {r.communities.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="card map-card">
            <svg className="wi-map" data-reveal="map" viewBox="0 10 400 400" role="img" aria-label="Map of Wisconsin highlighting Milwaukee, Madison, and the Fox Valley">
              <path
                className="state"
                pathLength={1}
                d="M56 52 L73 47 L109 35 L141 27 L147 52 L166 59 L197 81 L244 96 L286 108 L303 113 L318 125 L322 156 L333 181 L318 198 L309 227 L324 218 L345 193 L362 181 L377 164 L368 185 L350 206 L339 235 L329 264 L326 293 L316 322 L315 352 L318 376 L321 398 L250 397 L153 397 L147 376 L123 355 L117 314 L109 276 L79 247 L50 227 L26 210 L29 181 L29 148 L55 100 Z"
              />
              <g>
                <circle className="zone" cx={306} cy={350} r="33" style={i(0)} />
                <circle className="ping" cx={314} cy={352} r="9" style={i(0)} />
                <circle className="dot" cx={314} cy={352} r="6" style={i(0)} />
              </g>
              <g>
                <circle className="zone" cx={227} cy={349} r="33" style={i(1)} />
                <circle className="ping" cx={227} cy={349} r="9" style={i(1)} />
                <circle className="dot" cx={227} cy={349} r="6" style={i(1)} />
              </g>
              <g>
                <circle className="zone" cx={286} cy={251} r="33" style={i(2)} />
                <circle className="ping" cx={286} cy={251} r="9" style={i(2)} />
                <circle className="dot" cx={286} cy={251} r="6" style={i(2)} />
              </g>
              <circle className="dot" cx="289" cy="347" r="3.5" style={i(3)} />
              <text x="272" y="386" style={i(0)}>Milwaukee</text>
              <text x="192" y="386" style={i(1)}>Madison</text>
              <text x="216" y="232" style={i(2)}>Fox Valley</text>
              <text x="250" y="328" style={i(3)}>Hartland</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="band band-city" aria-labelledby="city-band">
        <div className="media" aria-hidden="true">
          <div className="media-inner" data-parallax="band" style={{ '--pos': '50% 55%' } as CSSProperties}>
            <img src={m.milwaukee} alt="" loading="lazy" />
          </div>
          <div className="shade" />
        </div>
        <div className="wrap">
          <span className="label" data-reveal="up">Rooted in Southeast Wisconsin</span>
          <h2 id="city-band" data-reveal="up">From the Lake Michigan shore to the Fox Valley</h2>
          <p data-reveal="up">
            Based in Hartland, our appraisers work across Metro Milwaukee, Metro Madison, and the Fox Valley, with assignments throughout the State of Wisconsin.
          </p>
          <ul className="band-places" data-reveal="up">
            {c.regions.map((r) => (
              <li key={r.name}>{r.name}</li>
            ))}
          </ul>
          <div className="actions" data-reveal="up">
            <Link className="btn btn-primary" href="/contact">
              Talk to us about your property
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
