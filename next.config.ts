import type { NextConfig } from 'next';

// The one mode switch lives in lib/site.ts; next.config reads the same variable at build time.
const isLive = process.env.NEXT_PUBLIC_SITE_MODE === 'live';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  devIndicators: false,
  // The footer year renders as the build year and is corrected in the browser (components/Year.tsx)
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Small prints: widths close to the real slots (1x and 2x), so no image is fetched wider than it needs
    imageSizes: [96, 160, 200, 256, 320, 384, 440, 520],
    deviceSizes: [640, 750, 828, 1080],
  },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  async redirects() {
    return [{ source: '/contact', destination: '/visit#contact', permanent: true }];
  },
  async headers() {
    // Demo: every response (pages, images, fonts, robots.txt, the 404) carries X-Robots-Tag.
    // Live: none, except the private /palette board.
    const noindex = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    if (isLive) return [{ source: '/palette', headers: noindex }];
    return [{ source: '/:path*', headers: noindex }];
  },
};

export default nextConfig;
