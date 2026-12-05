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
    title: "Sandboxed agent runs",
    body: "On macOS and Linux every agent process is wrapped in a platform-native sandbox — Seatbelt on macOS, Landlock or Bubblewrap on Linux. Credential directories (~/.ssh, ~/.aws, ~/.gnupg) and files (~/.netrc, ~/.npmrc) are blocked by the operating system, not by an honor system. On Windows agents run unsandboxed.",
    icon: "ShieldCheck",
  },
  {
    title: "Isolated git worktrees",
    body: "Each task gets its own git worktree on its own branch, so its changes stay off your checked-out branch until they are merged. What happens next is your setting: auto-merge (on by default), or a finish action that opens a pull request, pushes, or waits for you.",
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
    text: "An agent reading or exfiltrating credentials in ~/.ssh, ~/.aws, ~/.gnupg, ~/.netrc, or ~/.npmrc.",
  },
  {
    text: "An agent planting a .git/hooks payload that runs the next time you commit (enforced on macOS).",
  },
  {
    text: "A forged inbound webhook impersonating Slack, Discord, or GitHub to drive the daemon.",
  },
  {
    text: "A replayed inbound delivery executing the same slash command twice.",
  },
  {
    text: "An agent writing outside the project directory, /tmp, and its tool caches.",
  },
];

export const threatsOutOfScope: ThreatItem[] = [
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
    text: "A network attacker who can intercept loopback traffic on a multi-user machine.",
  },
  {
    text: "Windows hosts. The sandbox is not yet implemented there — agents run with your user's full permissions.",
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
    detail: "Scratch space plus ~/.npm, ~/.cache, ~/.cargo, ~/go and similar",
    level: "read-write",
  },
  {
    resource: "Rest of the filesystem",
    detail: "Read-only access for compilers, language servers, and lookups",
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
    detail: "Personal directories outside the project (macOS)",
    level: "blocked",
  },
  {
    resource: ".env files and .git/hooks",
    detail: "Write-protected on macOS (Seatbelt regex denies); still readable",
    level: "blocked",
  },
];

export interface SecurityFaqItem {
  question: string;
  answer: ReactNode;
  answerText: string;
}
