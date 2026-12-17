import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, sanityEnabled } from '@/sanity/env'
import { media as fallbackMedia, type MediaKey } from './media'
import { content as fallbackContent, people as fallbackPeople, settings as fallbackSettings } from './content'
import type { Content, Person, Settings } from './content'

export type SiteSettings = Settings & { logoWhiteUrl?: string }

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.tngvalue.com').replace(/\/$/, '')

// Server-only reads use the token, so the dataset can stay private: the website leads stored
// in the same dataset are never readable through Sanity's public API.
const token = process.env.SANITY_API_WRITE_TOKEN || undefined
const client = sanityEnabled ? createClient({ projectId, dataset, apiVersion, useCdn: true, token }) : null

const REVALIDATE = 60

async function query<T>(groq: string): Promise<T | null> {
  if (!client) return null
  try {
    return await client.fetch<T>(groq, {}, { next: { revalidate: REVALIDATE } })
  } catch (err) {
    console.error('Sanity fetch failed, using built-in content', err)
    return null
  }
}

function merge<T extends object>(base: T, override: Partial<T> | null): T {
  if (!override) return base
  const out = { ...base }
  for (const [k, v] of Object.entries(override)) {
    if (v === null || v === undefined || v === '') continue
    if (Array.isArray(v) && v.length === 0) continue
    ;(out as Record<string, unknown>)[k] = v
  }
  return out
}

export async function getSettings(): Promise<SiteSettings> {
  const [doc, logos] = await Promise.all([
    query<Partial<Settings>>(
      `*[_id == "siteSettings"][0]{firmName, shortName, tagline, phone, email, street, city, state, zip, hours, quotesContact, quotesNote}`,
    ),
    query<Partial<SiteSettings>>(`*[_id == "siteAssets"][0]{"logoUrl": logo.asset->url, "logoWhiteUrl": logoWhite.asset->url}`),
  ])
  return merge(merge<SiteSettings>(fallbackSettings, doc), logos)
}

// Images & AI Assistant (the admin's "siteAssets" document). Each image slot falls back
// to the file the site ships with, so an empty slot never breaks a page.
export type Assets = { media: Record<MediaKey, string>; assistantEnabled: boolean; assistantGreeting: string }

const assetQuery = `*[_id == "siteAssets"][0]{
  assistantEnabled, assistantGreeting,
  "homePoster": heroImage.asset->url, "homeVideo": heroVideo.asset->url,
  "firm": firmImage.asset->url, "services": servicesImage.asset->url, "clients": clientsImage.asset->url,
  "area": areaImage.asset->url, "band": bandImage.asset->url, "milwaukee": cityImage.asset->url
}`

export async function getAssets(): Promise<Assets> {
  const doc = await query<Partial<Record<MediaKey, string>> & { assistantEnabled?: boolean; assistantGreeting?: string }>(assetQuery)
  const { assistantEnabled, assistantGreeting, ...images } = doc || {}
  return {
    media: merge(fallbackMedia, images),
    assistantEnabled: assistantEnabled === true,
    assistantGreeting: assistantGreeting || 'Hi! Ask me about our appraisal services, service area, or how to request a fee quote.',
  }
}

export async function getContent(): Promise<Content> {
  const doc = await query<Partial<Content>>(`*[_id == "siteContent"][0]`)
  return merge(fallbackContent, doc)
}

export async function getPeople(): Promise<Person[]> {
  const docs = await query<Person[]>(
    `*[_type == "person"] | order(order asc){name, title, credentials, email, phone, bio, qualifications[]{label, items}, "photoUrl": photo.asset->url, "certificateUrl": certificate.asset->url}`,
  )
  return docs && docs.length > 0 ? docs : fallbackPeople
}
