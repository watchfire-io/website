import type { ReactNode } from "react";

export type TrustPillarIcon =
  | "HardDrive"
  | "ShieldCheck"
  | "GitBranch"
  | "Unlock";

export interface TrustPillar {
  title: string;
  body: string;
  icon: TrustPillarIcon;
}

export const trustPillars: TrustPillar[] = [
  {
    title: "Local-first by default",
    body: "The daemon, your tasks, and your secrets live on your machine. Watchfire doesn't proxy your code through our servers — there is no Watchfire backend for it to go to. Besides your agent backend's own traffic and the integrations you configure, release builds send anonymous usage events and check GitHub for updates; see the privacy page.",
    icon: "HardDrive",
  },
  {
    title: "A sandbox you can turn on",
    body: "You choose for each project whether its agents run in the operating system's sandbox — Seatbelt on macOS, Landlock or Bubblewrap on Linux. It is off by default: without it, agents run with your permissions and with their own approval prompts turned off. With it, credential directories (~/.ssh, ~/.aws, ~/.gnupg) and files (~/.netrc, ~/.npmrc) are blocked by the operating system. There is no sandbox on Windows.",
    icon: "ShieldCheck",
  },
  {
    title: "Isolated git worktrees",
    body: "Each task gets its own git worktree on its own branch, so its changes stay off your checked-out branch until they are merged. Give the project checks and its work merges only once it passes them. What happens next is your setting: auto-merge (on by default), or a finish action that opens a pull request, pushes, or waits for you.",
    icon: "GitBranch",
  },
  {
    title: "Open source, auditable",
    body: "The daemon, CLI/TUI, and GUI are Apache-2.0 licensed and live on GitHub. Every sandbox profile, signature verifier, and secret-handling path is open for review — and reviewed.",
    icon: "Unlock",
  },
];

export interface ThreatItem {
  text: string;
}

export const threatsInScope: ThreatItem[] = [
  {
    text: "With the sandbox on: an agent reading credentials in ~/.ssh, ~/.aws, ~/.gnupg, ~/.netrc, or ~/.npmrc.",
  },
  {
    text: "With the sandbox on: an agent planting a .git/hooks payload that runs the next time you commit (macOS).",
  },
  {
    text: "Another machine or a web page calling the daemon. It listens on 127.0.0.1 only, requires a token that is new at every start, and refuses other web origins.",
  },
  {
    text: "A forged inbound webhook impersonating Slack, Discord, or GitHub to drive the daemon.",
  },
  {
    text: "A replayed inbound delivery executing the same slash command twice.",
  },
  {
    text: "With the sandbox on: an agent writing outside the project directory, temp folders, and the tool folders it is allowed.",
  },
];

export const threatsOutOfScope: ThreatItem[] = [
  {
    text: "Agents running without the sandbox, which is the default. They have your user's full permissions, and Watchfire starts them with their own approval prompts turned off.",
  },
  {
    text: "The agent's reasoning itself. If a task prompt tells the agent to delete files in its worktree, it will.",
  },
  {
    text: "A malicious model provider you've configured. Watchfire trusts the backend you point it at.",
  },
  {
    text: "A locally-privileged user who can attach a debugger or read the OS keyring directly.",
  },
  {
    text: "Everything else a sandboxed agent can read. Only the listed credential paths are denied (plus personal folders on macOS); other secrets in your home folder are readable, and the network is open.",
  },
  {
    text: "Linux hosts with neither Landlock nor Bubblewrap. There is no sandbox to use: with it on, agents do not start; with it off, they run with your user's full permissions.",
  },
  {
    text: "An agent using the daemon, sandboxed or not. It could ask the daemon to start another agent without a sandbox. The access token keeps other machines and web pages out, not agents: they run as you and may read it, because they use the watchfire CLI.",
  },
  {
    text: "Windows hosts. The sandbox is not implemented there, so agents run with your user's full permissions, and do not start if you turn the sandbox on.",
  },
];

export type SandboxAccessLevel =
  | "read-write"
  | "read-only"
  | "blocked"
  | "allowed";

export interface SandboxBoundary {
  resource: string;
  detail: string;
  level: SandboxAccessLevel;
}

export const sandboxBoundaries: SandboxBoundary[] = [
  {
    resource: "Project directory",
    detail: "The project, including the task's worktree and its task file",
    level: "read-write",
  },
  {
    resource: "/tmp and tool caches",
    detail: "Scratch space, ~/.npm, ~/.cache, ~/.cargo, ~/go, the agent's own config and, on macOS, ~/Library/Application Support and the keychain folder",
    level: "read-write",
  },
  {
    resource: "Rest of the filesystem",
    detail: "Readable, including other config files that may hold secrets",
    level: "read-only",
  },
  {
    resource: "Network",
    detail: "Full outbound access — your backend needs to call its model provider",
    level: "allowed",
  },
  {
    resource: "~/.ssh, ~/.aws, ~/.gnupg",
    detail: "SSH keys, cloud credentials, GPG keys",
    level: "blocked",
  },
  {
    resource: "~/.netrc, ~/.npmrc",
    detail: "HTTP and npm registry credentials",
    level: "blocked",
  },
  {
    resource: "~/Desktop, ~/Documents, ~/Downloads",
    detail: "Blocked on macOS only, with Music, Movies and Pictures. Readable on Linux",
    level: "blocked",
  },
  {
    resource: ".env files and .git/hooks",
    detail: "Readable. Write-protected on macOS only",
    level: "read-only",
  },
];

export interface SecurityFaqItem {
  question: string;
  answer: ReactNode;
  answerText: string;
}
