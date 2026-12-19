import Script from 'next/script'

// Google Analytics 4. Loads only on the live site (NEXT_PUBLIC_SITE_LIVE=1) and only when a
// measurement ID is set (NEXT_PUBLIC_GA_MEASUREMENT_ID, e.g. G-XXXXXXX), so previews and the
// editor are never tracked. IP addresses are not stored by GA4.
export const gaId = process.env.NEXT_PUBLIC_SITE_LIVE === '1' ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '' : ''

export function Analytics() {
  if (!/^G-[A-Z0-9]+$/.test(gaId)) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  )
}
