import type { NextConfig } from "next";

// Paths that are planned but not yet built → redirect to the main site
const UNFINISHED_PATHS = [
  "/assurance-temporaire-auto",
  "/assurance-camping-car",
  "/assurance-caravane",
  "/assurance-velo-en-france",
  "/assurance-trottinette-en-france",
  "/assurance-vehicule-sans-permis",
  "/assurance-vtc-france",
  "/assurance-taxi",
  "/a-propos",
  "/contact",
  "/blog",
  "/assurances",
  "/mentions-legales",
];

const nextConfig: NextConfig = {
  async redirects() {
    return UNFINISHED_PATHS.map((source) => ({
      source,
      destination: "https://safecourtage.fr",
      permanent: false,
    }));
  },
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
