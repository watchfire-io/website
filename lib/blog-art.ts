/**
 * Generated article art. Each post has one print, stored at three fixed sizes
 * by `scripts/blog-art.sh`: a hero, a card, and a JPEG for the social card
 * (ImageResponse cannot read WebP). They are pre-sized so pages can serve them
 * as they are, without paid image optimization.
 */
const PREFIX = "/blog-art/";

export function isBlogArt(image: string | undefined): image is string {
  return image?.startsWith(PREFIX) ?? false;
}

export function blogArtCard(image: string): string {
  return isBlogArt(image) ? image.replace(/\.webp$/, "-card.webp") : image;
}

/** File name of the social card crop in `assets/blog-art`. */
export function blogArtSocialFile(image: string): string {
  return image.slice(PREFIX.length).replace(/\.webp$/, ".jpg");
}
