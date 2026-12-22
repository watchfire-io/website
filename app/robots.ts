import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ["meta-externalagent", "FacebookBot", "GPTBot", "ClaudeBot", "CCBot"], disallow: "/" },
      { userAgent: "*", allow: "/", disallow: "/download/" },
    ],
    sitemap: "https://watchfire.io/sitemap.xml",
  };
}
