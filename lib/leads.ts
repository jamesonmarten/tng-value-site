import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, sanityEnabled } from '@/sanity/env'

// Lead records are stored as "lead" documents in Sanity. Needs SANITY_API_WRITE_TOKEN
// (an Editor token from sanity.io/manage > API > Tokens) set in Vercel. Server only.
const token = process.env.SANITY_API_WRITE_TOKEN
export const leadsEnabled = sanityEnabled && Boolean(token)
const client = leadsEnabled ? createClient({ projectId, dataset, apiVersion, token, useCdn: false }) : null

export type Lead = {
  name: string
  propertyAddress: string
  mailingAddress?: string
  phone: string
  email: string
  company?: string
  website?: string
  purpose?: string
  lender?: string
  message?: string
  page?: string
}

export async function saveLead(lead: Lead): Promise<boolean> {
  if (!client) return false
  try {
    await client.create({ _type: 'lead', ...lead, submittedAt: new Date().toISOString() })
    return true
  } catch (err) {
    console.error('lead save failed', err)
    return false
  }
}

export async function allLeads(): Promise<(Lead & { submittedAt: string })[]> {
  if (!client) return []
  return client.fetch(`*[_type == "lead"] | order(submittedAt desc){name, propertyAddress, mailingAddress, phone, email, company, website, purpose, lender, message, page, submittedAt}`)
}
