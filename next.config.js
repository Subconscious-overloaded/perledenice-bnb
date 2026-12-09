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
  // Images are stored at the repository root rather than in Next.js /public.
  async redirects() {
    return ['terrace.png', 'garden-pool.png', 'room-deluxe.png'].map((name) => ({
      source: `/${name}`,
      destination: `https://raw.githubusercontent.com/Subconscious-overloaded/perledenice-bnb/main/${name}`,
      permanent: false,
    }))
  },
}

module.exports = nextConfig
