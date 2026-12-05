import type { NextConfig } from "next";

/**
 * Fully static site — `npm run build` writes plain HTML/CSS/JS to `dist/`.
 * There are no route handlers, API routes or server functions: robots.txt, sitemap.xml,
 * manifest.webmanifest and llms.txt are plain files in /public. Upload `dist/` to any
 * static host (cPanel, Netlify, Vercel static, S3/CloudFront, GitHub Pages, Nginx).
 */
const nextConfig: NextConfig = {
  output: "export",
  // Static export goes to dist/ instead of out/
  distDir: "dist",
  // Static export has no image-optimisation server; images are pre-sized in /public/images.
  images: { unoptimized: true },
  // `/about` -> `/about/index.html` — works on every static host without rewrites.
  trailingSlash: true,
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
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
