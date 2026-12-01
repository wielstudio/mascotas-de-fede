import type { NextConfig } from 'next';

const isGhPages = process.env.GITHUB_PAGES === 'true';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isGhPages
    ? {
        output: 'export',
        basePath: '/mascotas-de-fede',
      }
    : {}),
  images: {
    unoptimized: isGhPages,
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};

export default nextConfig;
