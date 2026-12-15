import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Hostinger blocks the loopback sockets used by Turbopack's loader processes.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads" },
  output: "standalone",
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
