import type { NextConfig } from "next";

// Static export (`output: "export"`, PRD §10.1) removed so `next start` works, which also lets Next resize images
// per screen (was `images.unoptimized`). SVGs are still served as-is automatically.
const nextConfig: NextConfig = {
  trailingSlash: true,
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
