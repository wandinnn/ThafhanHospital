/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a verification build write to a separate folder so it never
  // overwrites the .next directory a running dev server depends on.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
