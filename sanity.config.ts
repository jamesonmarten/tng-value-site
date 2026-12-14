'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemaTypes'

const singletons = new Set(['siteAssets', 'siteSettings', 'siteContent'])
const noCreate = new Set([...singletons, 'lead'])

export default defineConfig({
  basePath: '/studio',
  name: 'tng-value',
  title: 'TNG Value Website',
  projectId: projectId || 'missing',
  dataset,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !noCreate.has(schemaType)),
  },
  document: {
    actions: (input, ctx) =>
      singletons.has(ctx.schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            S.listItem().title('Images & AI Assistant').id('siteAssets')
              .child(S.document().schemaType('siteAssets').documentId('siteAssets')),
            S.listItem().title('Contact & Firm Info').id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem().title('Page Content').id('siteContent')
              .child(S.document().schemaType('siteContent').documentId('siteContent')),
            S.divider(),
            S.documentTypeListItem('person').title('Our People (bios & headshots)'),
            S.divider(),
            S.documentTypeListItem('lead').title('Leads (from the website form)'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
