import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Hostinger blocks the loopback sockets used by Turbopack's loader processes.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  output: "standalone",
  // Security headers on every response. HSTS deliberately omits includeSubDomains
  // and preload so a subdomain that is not on HTTPS yet keeps working.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
