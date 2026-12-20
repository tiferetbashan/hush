import type { NextConfig } from "next";

// GitHub Pages: static export under /<repo>. The workflow sets PAGES_BASE_PATH (e.g. "/hush").
// Locally (npm run dev) nothing changes.
const pages = process.env.PAGES_BASE_PATH !== undefined;
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  // Cache Components and Partial Prefetching aren't supported with output: 'export' (static-exports.md)
  ...(pages ? { output: "export" as const, basePath, trailingSlash: true, images: { unoptimized: true } } : {}),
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
