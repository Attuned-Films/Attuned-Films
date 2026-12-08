import type { NextConfig } from "next";

/**
 * Legacy Squarespace URLs -> new clean URLs (301 permanent).
 * If you rename a project slug later, add the old URL here too.
 */
const legacyProjectRedirects: Array<[string, string]> = [
  ["/chaortic", "chaortic"],
  ["/the-plastic-country", "the-plastic-country"],
  ["/fatboy", "fatboy"],
  ["/acciona", "acciona"],
  ["/pont-3-/-sydney-marathon", "sydney-marathon"],
  ["/bolero-x-jimmy-surfboards", "bolero-jimmy-surfboards"],
  ["/clutch-glue", "clutch-glue"],
  ["/wicked-global-premiere", "wicked-global-premiere"],
  ["/apoma-rings", "apoma-rings"],
  ["/melrose-park", "melrose-park"],
  ["/pont-3-/-harbour-10km", "harbour-10km"],
  ["/ride-to-give-/-fdc", "ride-to-give"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // YouTube poster frames for the click-to-load video player
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return [
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      ...legacyProjectRedirects.map(([source, slug]) => ({
        source,
        destination: `/work/${slug}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
