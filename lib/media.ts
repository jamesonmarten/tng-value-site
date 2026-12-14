// Written by scripts/fetch-media.mjs before each build: a local /media path when the
// file was downloaded, otherwise the source URL. Images uploaded in the admin
// (Images & AI Assistant) override these; see getAssets() in lib/data.ts.
import generated from './media.generated.json'

export type MediaKey = 'homeVideo' | 'homePoster' | 'firm' | 'services' | 'clients' | 'area' | 'band' | 'milwaukee'

export const media: Record<MediaKey, string> = generated
