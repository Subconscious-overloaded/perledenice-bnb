/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // The image files currently live in the repository root, not /public.
  // Redirect these app asset paths to the raw files so browsers can load them.
  async redirects() {
    const imageNames = ['terrace.png', 'garden-pool.png', 'room-deluxe.png']

    return imageNames.map((name) => ({
      source: `/${name}`,
      destination: `https://raw.githubusercontent.com/Subconscious-overloaded/perledenice-bnb/main/${name}`,
      permanent: false,
    }))
  },
}

module.exports = nextConfig
