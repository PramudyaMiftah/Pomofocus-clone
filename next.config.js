/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  // Configure base path for GitHub Pages
  basePath: '/Pomofocus-clone',
  assetPrefix: '/Pomofocus-clone/',
}

module.exports = nextConfig
