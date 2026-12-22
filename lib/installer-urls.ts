export interface InstallerUrls {
  mac: string;
  windows: string;
  linuxAppImage: string;
  linuxDeb: string;
}

// Keep release discovery out of the page render, even across new releases.
export async function getInstallerUrls(): Promise<InstallerUrls> {
  return {
    mac: "/download/mac",
    windows: "/download/windows",
    linuxAppImage: "/download/linuxAppImage",
    linuxDeb: "/download/linuxDeb",
  };
}

/** Backward-compatible helper — returns just the macOS DMG URL. */
export async function getDmgUrl(): Promise<string> {
  const urls = await getInstallerUrls();
  return urls.mac;
}
