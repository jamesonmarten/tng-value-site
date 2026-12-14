import { getContent, getPeople, getSettings, siteUrl } from '@/lib/data'
import { faq, sections } from '@/lib/knowledge'

// /llms.txt: a plain-text summary of the firm for AI search tools, built from the site content.
export const revalidate = 3600

export async function GET() {
  const [c, s, people] = await Promise.all([getContent(), getSettings(), getPeople()])
  const body = [
    `# ${s.firmName} LLC`,
    '',
    `> Commercial real estate appraisal and valuation consulting firm in ${s.city}, Wisconsin, established in 1993, serving the entire State of Wisconsin with primary markets in Metro Milwaukee, Metro Madison, and the Fox Valley.`,
    '',
    `Phone: ${s.phone} | Email: ${s.email} | Address: ${s.street}, ${s.city}, ${s.state} ${s.zip}`,
    '',
    '## Pages',
    ...sections(c, s, people).map((x) => `- [${x.title}](${siteUrl}${x.href})`),
    '',
    '## Frequently asked questions',
    ...faq(c, s, people).flatMap((x) => [`### ${x.q}`, x.a, '']),
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
