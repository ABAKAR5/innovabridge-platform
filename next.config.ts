import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  // cacheComponents: true, // disabled to avoid prerendering constraints
  // partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Keep member navigation inside the connected workspace while reusing the
  // existing public page implementations. The visible URL stays in /dashboard
  // or /partenaire, so the connected layout and sidebar remain active.
  async rewrites() {
    return [
      { source: "/dashboard/soumettre-projet", destination: "/soumettre-projet" },
      { source: "/dashboard/projets", destination: "/projets" },
      { source: "/dashboard/opportunites", destination: "/opportunites" },
      { source: "/dashboard/weekly", destination: "/weekly" },
      { source: "/partenaire/projets", destination: "/projets" },
      { source: "/partenaire/opportunites", destination: "/opportunites" },
      { source: "/partenaire/weekly", destination: "/weekly" },
    ];
  },
};

export default withNextIntl(nextConfig);
