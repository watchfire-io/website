import {
  siteDescription,
  siteTagline,
  socialLinks,
  softwareVersion,
} from "@/lib/site";
import { agentBackends } from "@/lib/agent-backends";

export type Tagline = {
  length: "micro" | "short" | "long";
  label: string;
  caption: string;
  text: string;
};

export const taglines: readonly Tagline[] = [
  {
    length: "micro",
    label: "Micro",
    caption: "For a tweet, a chip, or a headline.",
    text: siteTagline,
  },
  {
    length: "short",
    label: "Short",
    caption: "For a deck slide or a meta description.",
    text: siteDescription,
  },
  {
    length: "long",
    label: "Long",
    caption: "For an article intro or a release-notes paragraph.",
    text: "Watchfire is mission control for your coding agents: every agent, every project, one place. Start sessions, watch them live, resume past conversations, and finish each one as a pull request — from the app, the terminal or your phone. Clear specs become scoped tasks, each run in its own git worktree and merged only once it passes your checks: better context in, better code out.",
  },
];

export const boilerplate =
  "Watchfire is open-source mission control for AI coding agents. It runs several agent sessions side by side per project — turning clear specs into scoped YAML tasks, or starting from a prompt — each in its own git worktree with a coding agent of your choice — Claude Code, OpenAI Codex, opencode, Gemini CLI, GitHub Copilot CLI, or Cursor Agent. Give a project checks, such as its test command, and finished work merges only once it passes them. Watchfire ships as a daemon, a CLI/TUI, and a desktop GUI, running on macOS, Linux, and Windows. It is free and open source under Apache-2.0; users pay their own model API costs.";

export type LogoAsset = {
  label: string;
  href: string;
  filename: string;
  /** Background that flatters this asset in a thumbnail. */
  surface: "dark" | "light";
  format: "SVG" | "PNG";
  note?: string;
};

/** Logos that already live in `public/`. Do not list anything that isn't there. */
export const logoAssets: readonly LogoAsset[] = [
  {
    label: "Flame logo — full bleed",
    href: "/logo.svg",
    filename: "watchfire-logo.svg",
    surface: "dark",
    format: "SVG",
    note: "Vector source, scales to any size.",
  },
  {
    label: "Favicon",
    href: "/favicon.svg",
    filename: "watchfire-favicon.svg",
    surface: "light",
    format: "SVG",
    note: "Compact mark — square crop.",
  },
  {
    label: "Banner — dark",
    href: "/banner-dark.png",
    filename: "watchfire-banner-dark.png",
    surface: "dark",
    format: "PNG",
    note: "Wide banner for dark layouts.",
  },
  {
    label: "Banner — light",
    href: "/banner-light.png",
    filename: "watchfire-banner-light.png",
    surface: "light",
    format: "PNG",
    note: "Wide banner for light layouts.",
  },
  {
    label: "Banner — app",
    href: "/banner-app.png",
    filename: "watchfire-banner-app.png",
    surface: "dark",
    format: "PNG",
    note: "Square / app-store-style banner.",
  },
  {
    label: "Social card (OG image)",
    href: "/og-image.png",
    filename: "watchfire-og-image.png",
    surface: "dark",
    format: "PNG",
    note: "Default Open Graph card, 1200×630.",
  },
];

export type PressScreenshot = {
  label: string;
  href: string;
  filename: string;
  caption: string;
};

/** GUI screenshots that live in `public/screenshots/`, captured on v11.0.0. The app was rearranged in v12; recapture them. */
export const pressScreenshots: readonly PressScreenshot[] = [
  {
    label: "Watchfire.app — sessions",
    href: "/screenshots/sessions.webp",
    filename: "watchfire-sessions.webp",
    caption: "Several agent sessions in one project, with the selected session's live terminal (v11).",
  },
  {
    label: "Watchfire.app — new session",
    href: "/screenshots/session-new.webp",
    filename: "watchfire-session-new.webp",
    caption: "Starting a session in a new worktree, an existing one, or the main checkout (v11).",
  },
  {
    label: "Watchfire.app — finish actions",
    href: "/screenshots/session-finish.webp",
    filename: "watchfire-session-finish.webp",
    caption: "Choosing how a session's work lands: pull request, push, merge, keep or discard (v11).",
  },
  {
    label: "Watchfire.app — session history",
    href: "/screenshots/session-history.webp",
    filename: "watchfire-session-history.webp",
    caption: "A past session as a readable conversation, ready to resume (v11).",
  },
  {
    label: "Watchfire.app — dashboard",
    href: "/screenshots/dashboard.webp",
    filename: "watchfire-dashboard.webp",
    caption: "Every project on one screen, with fleet insights (v11; Home replaces it in v12).",
  },
  {
    label: "Watchfire.app — insights",
    href: "/screenshots/insights.webp",
    filename: "watchfire-insights.webp",
    caption: "Sessions run, lines changed, tokens spent and agent time for one project (v11).",
  },
  {
    label: "Watchfire.app — task list",
    href: "/screenshots/task-list.webp",
    filename: "watchfire-task-list.webp",
    caption: "A project's task list with status badges (v11).",
  },
  {
    label: "Watchfire.app — project definition",
    href: "/screenshots/project-definition.webp",
    filename: "watchfire-project-definition.webp",
    caption: "Editing the project definition — the context every agent reads first (v11).",
  },
  {
    label: "Watchfire.app — project settings",
    href: "/screenshots/project-settings.webp",
    filename: "watchfire-project-settings.webp",
    caption: "Project settings, including the workflow options for how work finishes (v11).",
  },
  {
    label: "Watchfire.app — global settings",
    href: "/screenshots/global-settings.webp",
    filename: "watchfire-global-settings.webp",
    caption: "Global settings on the Integrations pane (v11).",
  },
  {
    label: "Watchfire.app — secrets",
    href: "/screenshots/project-secrets.webp",
    filename: "watchfire-project-secrets.webp",
    caption: "Per-project setup instructions for the services an agent needs (v11).",
  },
  {
    label: "Watchfire.app — trash",
    href: "/screenshots/project-trash.webp",
    filename: "watchfire-project-trash.webp",
    caption: "Recoverable trash for tasks the operator soft-deletes (v11).",
  },
];

export type Founder = {
  name: string;
  role: string;
  bio: string;
  links: { label: string; href: string }[];
};

/**
 * Founders and maintainers. Names, roles, and bio text mirror `/about` —
 * do not introduce new biographical claims here.
 */
export const founders: readonly Founder[] = [
  {
    name: "Nuno Coração",
    role: "Creator and maintainer",
    bio: "Nuno started Watchfire because he wanted to run coding agents without babysitting a terminal. He writes most of the daemon, the CLI/TUI, the GUI, and — in a properly recursive way — uses Watchfire to build Watchfire.",
    links: [
      { label: "GitHub", href: "https://github.com/nunocoracao" },
    ],
  },
];

/** Press contact. Reuses the most-public address already on the site. */
export const pressContact = {
  email: "info@watchfire.io",
  subject: "Press",
  discussionsUrl: `${socialLinks.github}/discussions`,
};

export type Fact = {
  label: string;
  value: string;
  detail?: string;
};

export const facts: readonly Fact[] = [
  {
    label: "Founded",
    value: "2025",
    detail: "Started in 2025 as Forge, in a different repository. The current repository dates from February 2026.",
  },
  {
    label: "License",
    value: "Apache-2.0",
    detail: "Free and open source. Users pay their own model API costs.",
  },
  {
    label: "Current version",
    value: `v${softwareVersion}`,
    detail: "See the changelog for the full release history.",
  },
  {
    label: "Pricing",
    value: "Free",
    detail: "No paid tier. Users pay their own model API.",
  },
  {
    label: "Supported agents",
    value: `${agentBackends.length} backends`,
    detail: agentBackends.map((a) => a.name).join(", ") + ".",
  },
  {
    label: "Platform",
    value: "macOS, Linux, Windows",
    detail:
      "Daemon, CLI/TUI, and GUI on all three. An optional sandbox uses Seatbelt on macOS and Landlock or Bubblewrap on Linux; there is none on Windows.",
  },
  {
    label: "Source",
    value: "GitHub",
    detail: socialLinks.github,
  },
];
