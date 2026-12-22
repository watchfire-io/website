import { siteUrl } from "@/lib/site";


export interface OgUrlPage {
  data: {
    title: string;
    description?: string;
  };
}

export interface OgUrlOptions {
  title: string;
  description?: string;
  section?: string;
  /** Post slug — opts the card into deterministic per-post artwork. */
  art?: string;
  /** Post tags — steer the motif toward the post's subject. */
  tags?: string[];
}

export function docsCard(slug: string[]): string {
  return `docs-${slug.map(encodeURIComponent).join("~")}.png`;
}

export function buildOgUrl(_page: OgUrlPage, slug: string[]): string {
  return `/og/${docsCard(slug)}`;
}

export function buildAbsoluteOgUrl(page: OgUrlPage, slug: string[]): string {
  return `${siteUrl}${buildOgUrl(page, slug)}`;
}

export function buildBlogOgUrl(options: OgUrlOptions): string {
  return options.art ? `/og/blog-${options.art}.png` : "/og-image.png";
}

export function buildAbsoluteBlogOgUrl(options: OgUrlOptions): string {
  return `${siteUrl}${buildBlogOgUrl(options)}`;
}

export function resolveAbsoluteImageUrl(image: string): string {
  if (/^https?:\/\//.test(image)) return image;
  return `${siteUrl}${image.startsWith("/") ? "" : "/"}${image}`;
}
