/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  async redirects() {
    return [
      { source: '/our-commitment', destination: '/firm-overview#commitment', permanent: true },
      { source: '/our-services', destination: '/services', permanent: true },
      { source: '/our-clients', destination: '/clients-experience', permanent: true },
      { source: '/our-experience', destination: '/clients-experience#experience', permanent: true },
      { source: '/contact-us', destination: '/contact', permanent: true },
      { source: '/admin', destination: '/studio', permanent: false },
    ]
  },
}

export default nextConfig
