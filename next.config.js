/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sortie autonome : un dossier minimal à copier sur le serveur (utilisé par le Dockerfile)
  output: 'standalone',
  images: {
    // Permet les images locales et éventuellement des CDN futurs
    domains: [],
    unoptimized: true,
  },
}

module.exports = nextConfig
