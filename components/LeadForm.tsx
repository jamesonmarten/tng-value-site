'use client'

import Script from 'next/script'
import { useEffect, useRef, useState } from 'react'

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void }
  }
}

// "What's the appraisal for?" choices, from the purposes the firm lists. The first is the default.
const LENDER = 'Financing (my lender requires it)'
const PURPOSES = [
  'Buying or selling a property',
  'Financing (I am the lender)',
  LENDER,
  'Property tax assessment appeal',
  'Estate or gift tax',
  'Insurance',
  'Financial reporting',
  'Something else',
]
const DEFAULT_PURPOSE = PURPOSES[0]

// Short lead form shown at the bottom of every page. Bot protection: a hidden trap field,
// a minimum fill time, server-side checks and rate limits, and Cloudflare Turnstile when its
// keys are set in Vercel.
export function LeadForm({ fallbackTo, phone }: { fallbackTo: string; phone: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const [purpose, setPurpose] = useState(DEFAULT_PURPOSE)
  const started = useRef(Date.now())
  const widget = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | undefined>(undefined)
  const [token, setToken] = useState('')

  const renderWidget = () => {
    if (!siteKey || !widget.current || !window.turnstile || widgetId.current) return
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: siteKey,
      appearance: 'interaction-only',
      callback: (t: string) => setToken(t),
      'expired-callback': () => setToken(''),
    })
  }
  useEffect(renderWidget, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    setState('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - started.current, token, page: location.pathname }),
      })
      const out = (await res.json()) as { ok?: boolean; fallback?: boolean; error?: string }
      if (out.ok) {
        setState('sent')
        form.reset()
        setPurpose(DEFAULT_PURPOSE)
      } else if (out.fallback) {
        // Email delivery isn't set up yet: open the visitor's email app with the details filled in.
        const body = [
          `Name: ${data.name}`,
          `Property address: ${data.address}`,
          data.mailing && `Your address / meeting address: ${data.mailing}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email}`,
          data.company && `Company: ${data.company}`,
          data.site && `Website: ${data.site}`,
          `Appraisal for: ${data.purpose}`,
          data.lender && `Lender: ${data.lender}`,
          data.message && `\n${data.message}`,
        ]
          .filter(Boolean)
          .join('\n')
        window.location.href = `mailto:${fallbackTo}?subject=${encodeURIComponent(`Lead: ${data.name}`)}&body=${encodeURIComponent(body)}`
        setState('idle')
      } else {
        setState('error')
        setMsg(out.error || `Something went wrong. Please call ${phone}.`)
      }
    } catch {
      setState('error')
      setMsg(`Something went wrong. Please call ${phone}.`)
    } finally {
      if (siteKey && window.turnstile) {
        window.turnstile.reset(widgetId.current)
        setToken('')
      }
    }
  }

  if (state === 'sent') {
    return (
      <div className="lead-card form-done" role="status">
        <h3>Thank you, we received your request.</h3>
        <p>We usually reply within one business day. For anything urgent, call {phone}.</p>
      </div>
    )
  }

  return (
    <form className="lead-card" onSubmit={submit} aria-label="Request a fee quote">
      {siteKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderWidget} />}
      <div className="form-grid">
        <label>
          Name *
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Phone *
          <input name="phone" type="tel" required maxLength={40} autoComplete="tel" inputMode="tel" />
        </label>
        <label>
          Email *
          <input name="email" type="email" required maxLength={150} autoComplete="email" inputMode="email" />
        </label>
        <label>
          Property address (to be appraised) *
          <input name="address" required maxLength={200} autoComplete="off" placeholder="Street, city" />
        </label>
        <label className="wide">
          Your address or meeting address
          <input name="mailing" maxLength={200} autoComplete="street-address" />
        </label>
        <label>
          Company
          <input name="company" maxLength={120} autoComplete="organization" />
        </label>
        <label>
          Website
          <input name="site" maxLength={200} autoComplete="url" inputMode="url" />
        </label>
        <label className="wide">
          What&apos;s the appraisal for?
          <select name="purpose" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
            {PURPOSES.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        {purpose === LENDER && (
          <label className="wide">
            Which lender?
            <input name="lender" maxLength={120} autoComplete="off" placeholder="Bank or credit union" />
          </label>
        )}
        {purpose === LENDER && (
          <p className="wide choice-note" style={{ color: 'var(--text)' }} aria-live="polite">
            Under federal appraiser independence rules, lenders generally have to order the appraisal themselves, so one you order directly may not be
            accepted for your loan. Ask your lender to engage The Nicholson Group, and tell us which lender it is so we can follow up with them.
          </p>
        )}
        <label className="wide">
          What are you looking for?
          <textarea name="message" rows={4} maxLength={2000} placeholder="Tell us about the property and what you need, and we'll give you a call." />
        </label>
        {/* Trap field: hidden from people, bots fill it in */}
        <label className="hp" aria-hidden="true">
          Fax
          <input name="fax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div ref={widget} className="turnstile" />
      {state === 'error' && (
        <p className="form-error" role="alert">
          {msg}
        </p>
      )}
      <button className="btn btn-primary" type="submit" disabled={state === 'sending' || (Boolean(siteKey) && !token)}>
        {state === 'sending' ? 'Sending…' : 'Send request'}
      </button>
      <small className="form-fine">
        Sending this form doesn&apos;t create an engagement. Please don&apos;t include confidential documents. See our <a href="/privacy">Privacy Policy</a>.
      </small>
    </form>
  )
}
