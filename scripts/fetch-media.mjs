// Runs before every build (npm "prebuild"). Downloads the hero video and photos into
// public/media so the site serves them itself. If a download fails, the site falls back
// to loading that file from its source URL, so a build never breaks over media.
// To swap an asset: drop your own file at public/media/<file> (it wins), or edit the URL here.
import { access, mkdir, writeFile } from 'node:fs/promises'

const unsplash = (id) => `https://images.unsplash.com/${id}?w=2000&h=1125&fit=crop&q=70`

// key: [file in public/media, source URL]
const assets = {
  homeVideo: ['home.mp4', 'https://videos.pexels.com/video-files/36308357/15398346_1280_720_30fps.mp4'],
  homePoster: ['home-poster.jpg', 'https://images.pexels.com/videos/36308357/4k-aerial-city-dji-36308357.jpeg?auto=compress&cs=tinysrgb&w=1920'],
  firm: ['firm.jpg', unsplash('photo-1581379925548-24517eab165d')],
  services: ['services.jpg', unsplash('photo-1675450915046-836c2860e79a')],
  clients: ['clients.jpg', unsplash('photo-1598463261350-97354fcc8df1')],
  band: ['band.jpg', unsplash('photo-1570740448515-4fe4fff9a8dc')],
  area: ['area.jpg', unsplash('photo-1661224094420-2d84936d498e')],
  // Milwaukee lakefront at sunrise, Tom Barrett on Unsplash (free under the Unsplash License)
  milwaukee: ['milwaukee.jpg', unsplash('photo-1750162725778-77577c8d3988')],
}

const exists = (p) => access(p).then(() => true, () => false)

await mkdir('public/media', { recursive: true })
const manifest = {}
for (const [key, [file, url]] of Object.entries(assets)) {
  const dest = `public/media/${file}`
  if (await exists(dest)) {
    manifest[key] = `/media/${file}`
    continue
  }
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(30000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    await writeFile(dest, Buffer.from(await res.arrayBuffer()))
    manifest[key] = `/media/${file}`
    console.log(`media: saved ${file}`)
  } catch (err) {
    manifest[key] = url
    console.warn(`media: using source URL for ${file} (${err.message})`)
  }
}
await writeFile('lib/media.generated.json', JSON.stringify(manifest, null, 2) + '\n')
