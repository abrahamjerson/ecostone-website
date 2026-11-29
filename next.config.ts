import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the whole site as static HTML into /out (hosted on Cloudflare Pages).
  output: "export",
  // /services -> /services/index.html, which static hosts serve cleanly.
  trailingSlash: true,
  // Images are pre-optimised by scripts/optimize-images.mjs, so Next.js must not try to resize them.
  images: { unoptimized: true },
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
