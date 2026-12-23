import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Meta's indexer renders every page and follows every prefetch: it was
      // ~63% of all requests in Dec 2026. Link previews use
      // facebookexternalhit, which stays allowed, as do AI assistants' crawlers.
      { userAgent: ["meta-webindexer", "meta-externalagent"], disallow: "/" },
      { userAgent: "*", allow: "/", disallow: "/download/" },
    ],
    sitemap: "https://watchfire.io/sitemap.xml",
  };
}
