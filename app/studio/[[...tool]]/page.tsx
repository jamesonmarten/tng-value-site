import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'
import { sanityEnabled } from '@/sanity/env'

export const dynamic = 'force-static'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!sanityEnabled) {
    return (
      <main style={{ fontFamily: 'system-ui', padding: 48, maxWidth: 640 }}>
        <h1>Content editor not connected yet</h1>
        <p>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> in the Vercel project settings and redeploy.
          The public site keeps working from its built-in content in the meantime.
        </p>
      </main>
    )
  }
  return <NextStudio config={config} />
}
