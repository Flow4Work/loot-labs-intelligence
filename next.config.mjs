const config = {
  distDir: process.env.INTEL_BUILD_DIR || '.next-loot-labs-6130',
  ...(process.env.INTEL_TSCONFIG ? { typescript: { tsconfigPath: process.env.INTEL_TSCONFIG } } : {}),
  devIndicators: false,
  /* Development-only: React Strict Mode renders every component and runs every effect twice, which doubled the work
     (and the API calls) on each local page switch. Production builds never apply it, so this only makes the local
     port behave like the deployed site. */
  reactStrictMode: false,
  /* Keep a visited dynamic page in the client router cache for 30s: going back to a screen needs no server round trip.
     The workspace data itself is not part of those payloads (see src/app/[[...route]]/page.tsx), so nothing goes stale. */
  experimental: { staleTimes: { dynamic: 30 } },
  /* Ship the SQLite snapshot next to the serverless functions so the demo workspace is never empty. */
  outputFileTracingIncludes: { '/**': ['./seed/workspace.sqlite'] },
  outputFileTracingExcludes: { '/**': ['.env*', 'data/**', 'scripts/**', '**/*.bak'] },
  productionBrowserSourceMaps: false,
  poweredByHeader: false,
  async redirects() {
    return [{ source: '/campaigns/:path*', destination: '/', permanent: false }];
  },
  async headers() {
    return [
      { source: '/:path*', headers: [
        { key: 'Referrer-Policy', value: 'no-referrer' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
      ] },
      { source: '/shared/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/join/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
};
export default config;