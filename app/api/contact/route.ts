import { getSettings } from '@/lib/data'
import { saveLead } from '@/lib/leads'

// Lead form endpoint. Set these in Vercel (Project > Settings > Environment Variables):
//   RESEND_API_KEY       resend.com API key (free tier). Without it the form opens the visitor's email app instead.
//   CONTACT_FROM_EMAIL   a sender on a domain verified in Resend, e.g. "TNG Website <website@tngvalue.com>"
//   LEAD_TO_EMAILS       comma-separated recipients. Until it's set, leads go to jameson@devcabin.tech only.
//   TURNSTILE_SECRET_KEY + NEXT_PUBLIC_TURNSTILE_SITE_KEY   Cloudflare Turnstile (free)
//   SANITY_API_WRITE_TOKEN  saves every lead in the admin under Leads (kept for records, CSV export at /api/leads/export)
export const dynamic = 'force-dynamic'

const TEST_RECIPIENT = 'jameson@devcabin.tech'

// Best-effort limit per visitor, kept in memory per server instance.
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3_600_000)
  if (recent.length >= 5) return true
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.delete(hits.keys().next().value as string)
  return false
}

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max) : '')
const esc = (v: string) => v.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch] as string)

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown'
  let b: Record<string, unknown>
  try {
    b = await req.json()
  } catch {
    return Response.json({ error: 'Bad request' }, { status: 400 })
  }

  // Bots: trap field filled or form sent in under 3 seconds. Answer "ok" so they move on.
  if (clean(b.fax, 200) || Number(b.elapsed) < 3000) return Response.json({ ok: true })
  if (limited(ip)) return Response.json({ error: 'Too many requests. Please call or email us instead.' }, { status: 429 })

  const f = {
    name: clean(b.name, 100),
    address: clean(b.address, 200),
    mailing: clean(b.mailing, 200),
    phone: clean(b.phone, 40),
    email: clean(b.email, 150),
    company: clean(b.company, 120),
    site: clean(b.site, 200),
    purpose: clean(b.purpose, 60),
    lender: clean(b.lender, 120),
    message: clean(b.message, 2000),
    page: clean(b.page, 100),
  }
  if (!f.name || !f.address || f.phone.replace(/\D/g, '').length < 7 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) {
    return Response.json({ error: 'Please fill in your name, phone, a valid email address and the property address.' }, { status: 400 })
  }
  if (/https?:\/\/|<a\s|\[url/i.test(f.name + f.address + f.company)) return Response.json({ ok: true })

  const secret = process.env.TURNSTILE_SECRET_KEY
  if (secret) {
    const form = new URLSearchParams({ secret, response: clean(b.token, 4000), remoteip: ip })
    const check = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })
      .then((r) => r.json() as Promise<{ success?: boolean }>)
      .catch(() => ({ success: false }))
    if (!check.success) return Response.json({ error: 'Please complete the spam check and try again.' }, { status: 400 })
  }

  const saved = await saveLead({
    name: f.name,
    propertyAddress: f.address,
    mailingAddress: f.mailing,
    phone: f.phone,
    email: f.email,
    company: f.company,
    website: f.site,
    purpose: f.purpose,
    lender: f.lender,
    message: f.message,
    page: f.page,
  })

  const key = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  if (!key || !from) return Response.json(saved ? { ok: true } : { fallback: true })

  const s = await getSettings()
  const to = (process.env.LEAD_TO_EMAILS || TEST_RECIPIENT)
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
  const rows: [string, string][] = [
    ['Name', f.name],
    ['Property address (to be appraised)', f.address],
    ['Their address / meeting address', f.mailing || '-'],
    ['Phone', f.phone],
    ['Email', f.email],
    ['Company', f.company || '-'],
    ['Website', f.site || '-'],
    ['Appraisal for', f.purpose || 'not answered'],
    ...(f.lender ? ([['Lender', f.lender]] as [string, string][]) : []),
    ['Message', f.message || '-'],
    ['Sent from page', f.page || '-'],
  ]
  const intro = `Here's a lead from the ${s.firmName} website.`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to,
      reply_to: f.email,
      subject: `Lead: ${f.name}${f.company ? `, ${f.company}` : ''}`,
      text: `${intro}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}`,
      html: `<p>${esc(intro)}</p><table>${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>`,
    }),
  })
  if (!res.ok) {
    console.error('lead email failed', res.status, await res.text().catch(() => ''))
    if (saved) return Response.json({ ok: true })
    return Response.json({ error: `We couldn't send that just now. Please email ${s.email} or call ${s.phone}.` }, { status: 502 })
  }
  return Response.json({ ok: true })
}
