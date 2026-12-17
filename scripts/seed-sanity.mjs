// Runs before every build (npm "prebuild"), after fetch-media. When the Sanity editor is
// connected (NEXT_PUBLIC_SANITY_PROJECT_ID + SANITY_API_WRITE_TOKEN are set in Vercel), it
// copies the site's built-in content (lib/content.ts) into Sanity ONE time, so the editor
// opens with today's text, people, headshots and certificates already filled in.
// It never overwrites anything: it only creates documents that don't exist yet, and once it
// has run it leaves a private marker (drafts never see it) and skips forever after, so a
// person Caleb deletes stays deleted. It can never fail the build.
import { readFile, access } from 'node:fs/promises'
import { createReadStream } from 'node:fs'
import { basename } from 'node:path'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN || ''
const MARKER = 'tng.seed.v1'

const log = (...a) => console.log('[seed-sanity]', ...a)

async function loadContent() {
  const ts = (await import('typescript')).default
  const src = await readFile('lib/content.ts', 'utf8')
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
}

const key = (i) => `k${i}`
const groups = (list = []) => list.map((g, i) => ({ _key: key(i), _type: 'group', label: g.label, items: g.items || [] }))

async function uploadImage(client, url) {
  if (!url || !url.startsWith('/') || url.endsWith('.svg')) return undefined
  const path = `public${url}`
  try {
    await access(path)
  } catch {
    return undefined
  }
  const asset = await client.assets.upload('image', createReadStream(path), { filename: basename(path) })
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id } }
}

async function main() {
  if (!/^[a-z0-9]+$/.test(projectId) || !token) {
    log('Sanity not connected yet, nothing to seed.')
    return
  }
  const { createClient } = await import('@sanity/client')
  const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false })
  if (await client.getDocument(MARKER)) {
    log('Already seeded once, leaving the editor content alone.')
    return
  }
  const { settings, content, people } = await loadContent()

  const { logoUrl, ...settingFields } = settings
  const tx = client.transaction()
  tx.createIfNotExists({ _id: 'siteSettings', _type: 'siteSettings', ...settingFields })
  tx.createIfNotExists({
    _id: 'siteContent',
    _type: 'siteContent',
    ...content,
    clientGroups: groups(content.clientGroups),
    propertyGroups: groups(content.propertyGroups),
    regions: (content.regions || []).map((r, i) => ({ _key: key(i), _type: 'region', ...r })),
  })
  tx.createIfNotExists({
    _id: 'siteAssets',
    _type: 'siteAssets',
    assistantEnabled: false,
    assistantGreeting: 'Hi! Ask me about our appraisal services, service area, or how to request a fee quote.',
  })

  const existingPeople = await client.fetch('count(*[_type == "person"])')
  if (existingPeople === 0) {
    for (const [i, p] of people.entries()) {
      const { photoUrl, certificateUrl, qualifications, ...rest } = p
      const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      const doc = { _id: `person-${slug}`, _type: 'person', ...rest, qualifications: groups(qualifications), order: i + 1 }
      const photo = await uploadImage(client, photoUrl)
      const certificate = await uploadImage(client, certificateUrl)
      if (photo) doc.photo = photo
      if (certificate) doc.certificate = certificate
      tx.createIfNotExists(doc)
    }
  }
  tx.createIfNotExists({ _id: MARKER, _type: 'seedMarker', seededAt: new Date().toISOString() })
  await tx.commit()
  log(`Seeded the editor with the built-in content (${existingPeople === 0 ? people.length : 0} people).`)
}

try {
  await main()
} catch (err) {
  log('Skipped seeding, the site keeps its built-in content:', err?.message || err)
}
