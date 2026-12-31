import { ImageResponse } from "next/og";
import { sectionLabel } from "@/lib/docs-section";
import { hashString, pickMotif, pickPalette, renderMotif } from "@/lib/og-art";

import { source } from "@/lib/source";
import { listPublishedBlogPosts } from "@/lib/blog-source";
import { docsCard } from "@/lib/og-url";
import { blogArtSocialFile, isBlogArt } from "@/lib/blog-art";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const dynamicParams = false;

function cards() {
  return new Map<string, { title: string; description?: string; section: string; artKey: string; tags: readonly string[]; image?: string }>([
    ...source.getPages().map(({ slugs, data }) => [
      docsCard(slugs),
      { title: data.title, description: data.description, section: sectionLabel(slugs), artKey: "", tags: [] },
    ] as const),
    ...listPublishedBlogPosts().map(({ slugs, data }) => [
      `blog-${slugs[0]}.png`,
      { title: data.title, description: data.summary, section: "Blog", artKey: slugs[0], tags: data.tags ?? [], image: data.image },
    ] as const),
  ] as const);
}

export function generateStaticParams() {
  return Array.from(cards().keys(), (card) => ({ card }));
}

const SIZE = { width: 1200, height: 630 };

function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  const sliced = value.slice(0, max);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > max * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[\s,;:.\-—]+$/, "")}…`;
}

export async function GET(_request: Request, context: { params: Promise<{ card: string }> }) {
  const { card } = await context.params;
  const entry = cards().get(card);
  if (!entry) return new Response(null, { status: 404 });
  const { title, section, artKey, tags } = entry;
  const description = entry.description || "Mission control for your coding agents. Every agent, every project, one place.";

  const art = isBlogArt(entry.image)
    ? `data:image/jpeg;base64,${await readFile(join(process.cwd(), "assets/blog-art", blogArtSocialFile(entry.image)), "base64")}`
    : null;
  const motif = artKey && !art ? pickMotif(artKey, [...tags]) : null;
  const compact = Boolean(motif || art);
  const [primary, secondary] = pickPalette(artKey ?? "");
  const seed = hashString(artKey ?? "");

  const truncatedTitle = truncate(title, compact ? 64 : 80);
  const truncatedDescription = truncate(description, art ? 84 : compact ? 108 : 140);

  const [outfitRegular, outfitSemibold, outfitBold, monoRegular] = await Promise.all([
    readFile("assets/fonts/outfit-latin-400-normal.woff"),
    readFile("assets/fonts/outfit-latin-600-normal.woff"),
    readFile("assets/fonts/outfit-latin-700-normal.woff"),
    readFile("assets/fonts/jetbrains-mono-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#16181d",
          padding: art ? "72px 510px 72px 80px" : "72px 80px",
          fontFamily: "Outfit",
          color: "#f4f4f5",
          position: "relative",
        }}
      >
        {/* Fire/ember radial gradient — top-right */}
        {!art && (
          <div
            style={{
              position: "absolute",
              top: -200,
              right: -200,
              width: 800,
              height: 800,
              background:
                "radial-gradient(circle at center, rgba(224, 112, 64, 0.45) 0%, rgba(226, 144, 32, 0.25) 30%, rgba(22, 24, 29, 0) 70%)",
              display: "flex",
            }}
          />
        )}
        {/* Ember accent — bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -180,
            width: 700,
            height: 700,
            background:
              "radial-gradient(circle at center, rgba(255, 107, 53, 0.32) 0%, rgba(224, 112, 64, 0.16) 30%, rgba(22, 24, 29, 0) 70%)",
            display: "flex",
          }}
        />

        {/* Article print, full height on the right, faded into the card */}
        {art && (
          <div style={{ position: "absolute", right: 0, top: 0, width: 460, height: 630, display: "flex" }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
            <img src={art} alt="" width={460} height={630} />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 110,
                height: 630,
                background: "linear-gradient(90deg, #16181d 0%, rgba(22, 24, 29, 0) 100%)",
                display: "flex",
              }}
            />
          </div>
        )}

        {/* Per-post artwork — deterministic motif, right column */}
        {motif && (
          <div
            style={{
              position: "absolute",
              right: 76,
              top: 135,
              display: "flex",
              opacity: 0.95,
            }}
          >
            {renderMotif(motif, primary, secondary, seed)}
          </div>
        )}

        {/* Header — flame logo + wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <path
              d="M32 1 C32 1 10 24 10 42 C10 56 20 63 32 63 C44 63 54 56 54 42 C54 24 32 1 32 1Z"
              fill="#ff6b35"
            />
            <path
              d="M32 12 C32 12 16 32 16 44 C16 54 23 60 32 60 C41 60 48 54 48 44 C48 32 32 12 32 12Z"
              fill="#ffb347"
            />
            <path
              d="M32 23 C32 23 22 38 22 47 C22 54 26 58 32 58 C38 58 42 54 42 47 C42 38 32 23 32 23Z"
              fill="#fff5e6"
            />
          </svg>
          <span
            style={{
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: -0.5,
              color: "#fff5e6",
            }}
          >
            Watchfire
          </span>
        </div>

        {/* Main content — title block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            marginBottom: "auto",
            gap: 28,
            maxWidth: compact ? 640 : 980,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: 36,
                height: 4,
                borderRadius: 2,
                background:
                  "linear-gradient(90deg, #ff6b35 0%, #e07040 50%, #e29020 100%)",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: 24,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#e88050",
              }}
            >
              {section}
            </span>
          </div>
          <div
            style={{
              fontSize: compact
                ? truncatedTitle.length > 38
                  ? 56
                  : 68
                : truncatedTitle.length > 40
                  ? 76
                  : 92,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              color: "#fff5e6",
              display: "flex",
            }}
          >
            {truncatedTitle}
          </div>
          <div
            style={{
              fontSize: compact ? 26 : 30,
              fontWeight: 400,
              lineHeight: 1.35,
              color: "rgba(244, 244, 245, 0.72)",
              display: "flex",
            }}
          >
            {truncatedDescription}
          </div>
        </div>

        {/* Footer — divider + URL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(224, 112, 64, 0.25)",
            paddingTop: 24,
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: "rgba(244, 244, 245, 0.6)",
            }}
          >
            {artKey ? section : "Documentation"}
          </span>
          <span
            style={{
              fontFamily: "JetBrains Mono",
              fontSize: 24,
              fontWeight: 400,
              color: "#e29020",
            }}
          >
            watchfire.io
          </span>
        </div>
      </div>
    ),
    {
      ...SIZE,
      fonts: [
        { name: "Outfit", data: outfitRegular, weight: 400, style: "normal" },
        { name: "Outfit", data: outfitSemibold, weight: 600, style: "normal" },
        { name: "Outfit", data: outfitBold, weight: 700, style: "normal" },
        {
          name: "JetBrains Mono",
          data: monoRegular,
          weight: 400,
          style: "normal",
        },
      ],
    },
  );
}
