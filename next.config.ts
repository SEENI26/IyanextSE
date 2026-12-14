import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hostinger blocks the loopback sockets used by Turbopack's loader processes.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  output: "standalone",
  // The isolated animation frame has an opaque origin. Only share its public font.
  async headers() {
    return [{ source: "/motion/vendor/Manrope.ttf", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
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
