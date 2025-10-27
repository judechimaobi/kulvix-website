/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true
  },
  async redirects() {
    return [
      {
        source: '/services/:path*',
        destination: 'https://services.kulvix.com/:path*',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
