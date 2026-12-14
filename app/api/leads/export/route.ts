import { allLeads, leadsEnabled } from '@/lib/leads'

// CSV download of every saved lead: /api/leads/export?key=<LEADS_EXPORT_KEY>
// Set LEADS_EXPORT_KEY in Vercel to a long random value and keep the link private.
export const dynamic = 'force-dynamic'

const cols = ['submittedAt', 'name', 'phone', 'email', 'propertyAddress', 'mailingAddress', 'company', 'website', 'purpose', 'lender', 'message', 'page'] as const
const cell = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`

export async function GET(req: Request) {
  const key = process.env.LEADS_EXPORT_KEY
  const given = new URL(req.url).searchParams.get('key')
  if (!key || given !== key) return new Response('Not found', { status: 404 })
  if (!leadsEnabled) return new Response('Lead storage is not set up yet.', { status: 503 })
  const rows = await allLeads()
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n')
  const day = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="tng-leads-${day}.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}
