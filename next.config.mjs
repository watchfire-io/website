import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/api/og", destination: "/og-image.png", permanent: false },
      { source: "/docs/commands/status", destination: "/docs/commands/session", permanent: true },
      { source: "/roadmap", destination: "/changelog", permanent: false },
      { source: "/docs/roadmap", destination: "/docs/changelog", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        // Iframe-friendly: allow third parties to embed /embed/stats.
        source: "/embed/stats",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "X-Frame-Options", value: "ALLOWALL" },
        ],
      },
    ];
  },
};

export default withMDX(config);
