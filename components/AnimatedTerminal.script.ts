export type AnsiColor =
  | "fire"
  | "ember"
  | "flame"
  | "muted"
  | "green"
  | "red"
  | "blue"
  | "default";

export type OutputSegment = {
  text: string;
  color?: AnsiColor;
};

export type TerminalLine =
  | { type: "command"; text: string; pauseAfter?: number }
  | { type: "output"; segments: OutputSegment[]; pauseAfter?: number }
  | { type: "blank"; pauseAfter?: number };

// A session flow (v11, v12). Commands and output shapes follow the real CLI
// (internal/cli/session.go and pr.go in the watchfire repo): the
// "Session #NNNN started" block, the `session list` and `pr list` tables,
// and the one-line finish summary.
export const defaultScript: TerminalLine[] = [
  {
    type: "command",
    text: 'watchfire session new --detach "Fix the flaky retry test"',
  },
  {
    type: "output",
    segments: [
      { text: "Session #0043 started: ", color: "green" },
      { text: "Fix the flaky retry test" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "  Slot      ", color: "muted" },
      { text: "2", color: "ember" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "  Branch    ", color: "muted" },
      { text: "watchfire/0043-fix-the-flaky-retry-test", color: "fire" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "  Worktree  ", color: "muted" },
      { text: "~/acme/site/.watchfire/worktrees/0043" },
    ],
    pauseAfter: 450,
  },
  { type: "blank" },
  { type: "command", text: "watchfire session list" },
  {
    type: "output",
    segments: [
      { text: "SLOT  STATE            TASK    AGENT        TITLE", color: "muted" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "1     " },
      { text: "running          ", color: "fire" },
      { text: "-       ", color: "muted" },
      { text: "claude-code  " },
      { text: "Chat" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "2     " },
      { text: "running          ", color: "fire" },
      { text: "#0043   ", color: "muted" },
      { text: "claude-code  " },
      { text: "Fix the flaky retry test" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "3     " },
      { text: "running          ", color: "fire" },
      { text: "#0042   ", color: "muted" },
      { text: "codex        " },
      { text: "Wire up MDX search" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "-     " },
      { text: "ready to finish  ", color: "ember" },
      { text: "#0041   ", color: "muted" },
      { text: "claude-code  " },
      { text: "Add dark mode toggle" },
    ],
    pauseAfter: 600,
  },
  { type: "blank" },
  { type: "command", text: "watchfire session finish 41 --pr" },
  {
    type: "output",
    segments: [
      { text: "#0041: pull request opened", color: "green" },
      { text: " — ", color: "muted" },
      { text: "github.com/acme/site/pull/128", color: "blue" },
    ],
    pauseAfter: 500,
  },
  { type: "blank" },
  { type: "command", text: "watchfire pr list" },
  {
    type: "output",
    segments: [
      { text: "TASK    PR    STATE  CHECKS   REVIEW    TITLE", color: "muted" },
    ],
  },
  {
    type: "output",
    segments: [
      { text: "#0041   ", color: "muted" },
      { text: "#128  ", color: "fire" },
      { text: "open   " },
      { text: "passing  ", color: "green" },
      { text: "approved  ", color: "green" },
      { text: "Add dark mode toggle" },
    ],
    pauseAfter: 1400,
  },
];
