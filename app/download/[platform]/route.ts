const REPO = "watchfire-io/watchfire";
const RELEASES_FALLBACK = `https://github.com/${REPO}/releases/latest`;

const LATEST_MAC_URL = `https://github.com/${REPO}/releases/latest/download/latest-mac.yml`;
const LATEST_WIN_URL = `https://github.com/${REPO}/releases/latest/download/latest.yml`;
const LATEST_LINUX_URL = `https://github.com/${REPO}/releases/latest/download/latest-linux.yml`;

async function fetchInstallerUrl(
  manifestUrl: string,
  extPattern: RegExp
): Promise<{ version: string; url: string } | null> {
  try {
    const res = await fetch(manifestUrl, { cache: "no-store" });
    if (!res.ok) return null;
    const yaml = await res.text();

    const versionMatch = yaml.match(/^version:\s*(.+)$/m);
    if (!versionMatch) return null;
    const version = versionMatch[1].trim();

    const urlMatch = yaml.match(
      new RegExp(`url:\\s*(.*${extPattern.source})\\s*$`, "m")
    );
    if (!urlMatch) return null;
    const filename = urlMatch[1].trim();

    return {
      version,
      url: `https://github.com/${REPO}/releases/download/v${version}/${filename}`,
    };
  } catch {
    return null;
  }
}

const platforms = {
  mac: [LATEST_MAC_URL, /\.dmg/],
  windows: [LATEST_WIN_URL, /\.exe/],
  linuxAppImage: [LATEST_LINUX_URL, /\.AppImage/],
  linuxDeb: [LATEST_LINUX_URL, /\.deb/],
} as const;

export async function GET(_request: Request, context: { params: Promise<{ platform: string }> }) {
  const { platform } = await context.params;
  if (!Object.hasOwn(platforms, platform)) return new Response(null, { status: 404 });

  const [manifest, pattern] = platforms[platform as keyof typeof platforms];
  const installer = await fetchInstallerUrl(manifest, pattern);
  return new Response(null, {
    status: 307,
    headers: {
      Location: installer?.url ?? RELEASES_FALLBACK,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "Vercel-CDN-Cache-Control": installer ? "max-age=900" : "max-age=60",
    },
  });
}
