import { ImageResponse } from 'next/og'

// Social sharing image (Facebook, LinkedIn, iMessage, X), drawn at build time.
export const alt = 'The Nicholson Group: commercial real estate appraisal in Wisconsin'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 80px', background: 'radial-gradient(circle at 25% 20%, #2d3274, #181f3c)', color: '#fff' }}>
        <svg width="420" height="154" viewBox="137 4 104 38">
          <path fill="#D9DAF2" d="M 146.92 34.10 L 143.60 39.85 L 167.46 39.85 L 170.79 34.10 Z M 146.92 34.10" />
          <path fill="#B7B9E6" d="M 154.64 18.67 L 151.31 12.91 L 139.38 33.58 L 142.71 39.33 Z M 154.64 18.67" />
          <path fill="#FFFFFF" d="M 170.79 33.06 L 155.23 6.12 L 151.91 11.88 L 164.14 33.06 Z M 170.79 33.06" />
          <path fill="#FFFFFF" d="M 238.70 25.17 L 223.52 25.17 L 223.52 29.44 L 232.08 29.44 L 231.83 30.35 C 231.41 31.89 230.51 33.15 229.24 34 C 227.95 34.90 226.34 35.36 224.47 35.36 C 220.31 35.36 216.10 32.24 216.10 26.27 C 216.10 20.54 220.39 17.44 224.44 17.44 C 226.39 17.44 228.12 18.09 229.58 19.35 C 230.13 19.87 230.60 20.45 230.99 21.07 L 237.59 21.07 C 235.70 16.15 230.28 12.60 224.62 12.60 C 221.26 12.60 218.03 13.69 215.51 15.66 L 214.35 16.56 L 214.35 13.13 L 208.96 13.13 L 209.13 31.94 L 197.28 13.13 L 174.76 13.13 L 174.76 17.97 L 181.31 17.97 L 181.31 39.63 L 187.02 39.63 L 187.02 17.97 L 192.24 17.97 L 192.24 39.63 L 197.64 39.63 L 197.47 21.03 L 209.28 39.63 L 214.35 39.63 L 214.35 36.14 L 215.51 37.07 C 218.04 39.12 221.15 40.20 224.51 40.20 C 228.84 40.20 234.83 38.10 237.44 32.17 C 238.45 29.90 238.75 27.10 238.70 25.17" />
        </svg>
        <div style={{ fontSize: 66, marginTop: 40, fontFamily: 'serif' }}>The Nicholson Group</div>
        <div style={{ fontSize: 34, color: '#c3c5ee', marginTop: 16, maxWidth: 760 }}>Commercial real estate appraisal and valuation consulting across Wisconsin</div>
        <div style={{ width: 120, height: 4, background: '#9295d3', marginTop: 48 }} />
        <div style={{ fontSize: 26, color: '#9295d3', marginTop: 24 }}>Integrity · Trust · Commitment | Since 1993</div>
      </div>
    ),
    size,
  )
}
