import { defineArrayMember, defineField, defineType } from 'sanity'

const stringList = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: 'array', of: [defineArrayMember({ type: 'string' })] })

const paragraphs = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: 'array', of: [defineArrayMember({ type: 'text', rows: 4 })] })

const groupList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        name: 'group',
        fields: [
          defineField({ name: 'label', title: 'Heading', type: 'string' }),
          defineField({ name: 'items', title: 'Items', type: 'array', of: [defineArrayMember({ type: 'text', rows: 2 })] }),
        ],
        preview: { select: { title: 'label' } },
      }),
    ],
  })

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Contact & Firm Info',
  type: 'document',
  fields: [
    defineField({ name: 'firmName', type: 'string', initialValue: 'The Nicholson Group' }),
    defineField({ name: 'shortName', type: 'string', initialValue: 'TNG' }),
    defineField({ name: 'tagline', type: 'string', description: 'Shown under the firm name in the header.' }),
    defineField({ name: 'phone', title: 'Main phone', type: 'string' }),
    defineField({ name: 'email', title: 'Main email', type: 'string' }),
    defineField({ name: 'street', type: 'string' }),
    defineField({ name: 'city', type: 'string' }),
    defineField({ name: 'state', type: 'string', initialValue: 'WI' }),
    defineField({ name: 'zip', type: 'string' }),
    defineField({ name: 'hours', type: 'string', description: 'Optional. Leave blank to hide office hours.' }),
    defineField({ name: 'quotesContact', title: 'Fee quote contact (name)', type: 'string', description: 'Must match a name on Our People.' }),
    defineField({ name: 'quotesNote', title: 'Fee quote note', type: 'string' }),
  ],
  preview: { prepare: () => ({ title: 'Contact & Firm Info' }) },
})

export const siteContent = defineType({
  name: 'siteContent',
  title: 'Page Content',
  type: 'document',
  groups: [
    { name: 'home', title: 'Home' },
    { name: 'firm', title: 'Firm Overview' },
    { name: 'people', title: 'Our People' },
    { name: 'services', title: 'Services' },
    { name: 'clients', title: 'Clients & Experience' },
    { name: 'area', title: 'Service Area' },
  ],
  fields: [
    defineField({ name: 'heroHeadline', title: 'Home headline', type: 'string', group: 'home' }),
    defineField({ name: 'heroSubhead', title: 'Home subheadline', type: 'text', rows: 3, group: 'home' }),
    { ...paragraphs('welcome', 'Welcome text'), group: 'home' },
    { ...paragraphs('homeIntro', 'Integrity. Trust. Commitment. text'), group: 'home' },
    defineField({ name: 'statementHeadline', title: 'Banner headline', type: 'string', group: 'home' }),
    defineField({ name: 'statementText', title: 'Banner text', type: 'text', rows: 3, group: 'home' }),
    { ...paragraphs('firmOverview', 'Firm overview paragraphs'), group: 'firm' },
    defineField({ name: 'closingLine', title: 'Closing line', type: 'string', group: 'firm' }),
    { ...stringList('standards', 'Professional standards'), group: 'firm' },
    { ...paragraphs('commitmentIntro', 'Our Commitment: opening'), group: 'firm' },
    { ...stringList('values', 'Core beliefs and values'), group: 'firm' },
    { ...paragraphs('commitment', 'Our Commitment: closing'), group: 'firm' },
    { ...paragraphs('peopleIntro', 'Our People introduction'), group: 'people' },
    { ...stringList('appraisalPurposes', 'Appraisal services for'), group: 'services' },
    defineField({ name: 'consultingIntro', title: 'Client services introduction', type: 'text', rows: 3, group: 'services' }),
    { ...stringList('consultingServices', 'Client services'), group: 'services' },
    { ...paragraphs('clientsIntro', 'Our Clients introduction'), group: 'clients' },
    { ...groupList('clientGroups', 'Client listing'), group: 'clients' },
    { ...paragraphs('experienceIntro', 'Our Experience introduction'), group: 'clients' },
    { ...groupList('propertyGroups', 'Property types'), group: 'clients' },
    { ...paragraphs('areaIntro', 'Service area introduction'), group: 'area' },
    defineField({
      name: 'regions',
      title: 'Regions',
      type: 'array',
      group: 'area',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'region',
          fields: [
            defineField({ name: 'name', type: 'string' }),
            defineField({ name: 'summary', type: 'text', rows: 2 }),
            defineField({ name: 'communities', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
          ],
          preview: { select: { title: 'name' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Page Content' }) },
})

export const person = defineType({
  name: 'person',
  title: 'Person',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'title', type: 'string', initialValue: 'Partner' }),
    defineField({ name: 'credentials', type: 'string' }),
    defineField({ name: 'phone', type: 'string', description: 'Include the extension, for example 262-369-5400 x2' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'photo', title: 'Headshot', type: 'image', options: { hotspot: true }, description: 'Portrait photo, about 4:5 (for example 800 x 1000 px). Replaces the placeholder on Our People.' }),
    defineField({ name: 'certificate', title: 'License certificate', type: 'image', description: 'Scan of the state license certificate, shown under the bio on Our People.' }),
    paragraphs('bio', 'Bio'),
    groupList('qualifications', 'Professional qualifications'),
    defineField({ name: 'order', title: 'Display order', type: 'number', initialValue: 1 }),
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'name', subtitle: 'title', media: 'photo' } },
})

// Admin: images to swap and the AI assistant switch. Every empty slot keeps the image the
// site ships with. Headshots live on each person under "Our People".
export const siteAssets = defineType({
  name: 'siteAssets',
  title: 'Images & AI Assistant',
  type: 'document',
  groups: [
    { name: 'assistant', title: 'AI Assistant', default: true },
    { name: 'logos', title: 'Logos' },
    { name: 'images', title: 'Page Images' },
  ],
  fields: [
    defineField({
      name: 'assistantEnabled',
      title: 'Show the AI assistant on the website',
      type: 'boolean',
      group: 'assistant',
      initialValue: false,
      description: 'Turns the "Ask us" chat button on or off for every page. Publish to apply (takes about a minute).',
    }),
    defineField({
      name: 'assistantGreeting',
      title: 'Assistant greeting',
      type: 'string',
      group: 'assistant',
      description: 'First message visitors see when they open the assistant.',
    }),
    defineField({ name: 'logo', title: 'Logo (for light backgrounds)', type: 'image', group: 'logos', description: 'Header logo. SVG or a wide transparent PNG works best.' }),
    defineField({ name: 'logoWhite', title: 'Logo (white, for dark backgrounds)', type: 'image', group: 'logos', description: 'Used in the footer and over the home page photo.' }),
    defineField({ name: 'heroImage', title: 'Home page: hero photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Large photo behind the home page headline (also shown while the video loads). Landscape, at least 1920 px wide.' }),
    defineField({ name: 'heroVideo', title: 'Home page: hero video', type: 'file', group: 'images', options: { accept: 'video/mp4' }, description: 'Optional short, silent MP4 loop (under 10 MB).' }),
    defineField({ name: 'bandImage', title: 'Home page: banner photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Photo behind the "Integrity matters" banner.' }),
    defineField({ name: 'firmImage', title: 'Firm Overview: header photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Landscape, at least 1920 px wide.' }),
    defineField({ name: 'servicesImage', title: 'Services: header photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Landscape, at least 1920 px wide.' }),
    defineField({ name: 'clientsImage', title: 'Clients & Experience: header photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Landscape, at least 1920 px wide.' }),
    defineField({ name: 'areaImage', title: 'Service Area: header photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Landscape, at least 1920 px wide.' }),
    defineField({ name: 'cityImage', title: 'Service Area: Milwaukee parallax photo', type: 'image', group: 'images', options: { hotspot: true }, description: 'Scrolling city or Wisconsin scenery photo on the Service Area page.' }),
  ],
  preview: { prepare: () => ({ title: 'Images & AI Assistant' }) },
})

// Website leads, saved by the request form. Read-only here; download them all as a CSV from
// /api/leads/export?key=... (see the handover guide).
export const lead = defineType({
  name: 'lead',
  title: 'Lead',
  type: 'document',
  readOnly: true,
  fields: [
    defineField({ name: 'submittedAt', title: 'Received', type: 'datetime' }),
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({ name: 'propertyAddress', title: 'Property address (to be appraised)', type: 'string' }),
    defineField({ name: 'mailingAddress', title: 'Their address / meeting address', type: 'string' }),
    defineField({ name: 'company', type: 'string' }),
    defineField({ name: 'website', type: 'string' }),
    defineField({ name: 'purpose', title: 'Appraisal for', type: 'string' }),
    defineField({ name: 'lender', title: 'Lender (if their lender requires it)', type: 'string' }),
    defineField({ name: 'message', type: 'text', rows: 4 }),
    defineField({ name: 'page', title: 'Sent from page', type: 'string' }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: 'submittedAt', direction: 'desc' }] }],
  preview: { select: { title: 'name', subtitle: 'propertyAddress', date: 'submittedAt' }, prepare: ({ title, subtitle, date }) => ({ title, subtitle: [date?.slice(0, 10), subtitle].filter(Boolean).join(' · ') }) },
})

export const schemaTypes = [siteAssets, siteSettings, siteContent, person, lead]
