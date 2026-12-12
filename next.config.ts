import type { NextConfig } from "next";

// Paths that are planned but not yet built → redirect to the main site
const UNFINISHED_PATHS = [
  "/assurance-ijh",
  "/plan-epargne-retraite-per",
  "/assurance-obseques",
  "/assurance-accident-de-la-vie",
  "/assurance-prevoyance",
  "/assurance_juridique",
  "/assurance_animaux",
  "/assurance-temporaire-auto",
  "/assurance-camping-car",
  "/assurance-caravane",
  "/assurance-moto",
  "/assurance-scooter",
  "/assurance-velo-en-france",
  "/assurance-trottinette-en-france",
  "/assurance-vehicule-sans-permis",
  "/assurance-vehicule-pro",
  "/assurance-vtc-france",
  "/assurance-taxi",
  "/mutuelle-collective",
  "/prevoyance-entreprise",
  "/prevoyance-tns",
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
