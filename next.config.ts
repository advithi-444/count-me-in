import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Hides the round "N" helper, which covered the Home button. Errors still show.
  devIndicators: false,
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
