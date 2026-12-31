#!/usr/bin/env bash
# Turn one 3:2 article print into the three sizes the blog uses.
# Usage: scripts/blog-art.sh <post-slug> <source.png>   (needs ImageMagick)
# Then set `image: "/blog-art/<post-slug>.webp"` and `imageAlt` in the post.
#
# House style, for new prints: hand-carved linocut in four flat inks, charcoal
# #16181d, fire orange #e07040, ember gold #e29020 and warm cream #fff5e6. One
# clear subject in the centre that stands for the article's idea. No text.
set -euo pipefail
slug=$1 src=$2
cd "$(dirname "$0")/.."
mkdir -p public/blog-art assets/blog-art
magick "$src" -resize 1440x810^ -gravity center -extent 1440x810 -strip -quality 74 -define webp:method=6 "public/blog-art/$slug.webp"
magick "$src" -resize 720x405^ -gravity center -extent 720x405 -strip -quality 70 -define webp:method=6 "public/blog-art/$slug-card.webp"
magick "$src" -resize 460x630^ -gravity center -extent 460x630 -strip -quality 82 "assets/blog-art/$slug.jpg"
