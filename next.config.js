/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Permet les images locales et éventuellement des CDN futurs
    domains: [],
    unoptimized: true,
  },
}

module.exports = nextConfig
