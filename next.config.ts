import type { NextConfig } from "next";

/**
 * Static export for Hostinger shared hosting.
 * `npm run build` writes the whole site to /out — upload its contents to public_html.
 * Cache Components / Partial Prefetching are intentionally OFF: they are not
 * supported together with `output: "export"`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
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
