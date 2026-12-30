export type GlossaryCategory =
  | "modes"
  | "concepts"
  | "components"
  | "lifecycle"
  | "config";

export interface GlossaryEntry {
  slug: string;
  term: string;
  aliases?: string[];
  category: GlossaryCategory;
  definition: string;
  seeAlso?: string[];
  docsHref?: string;
}

export interface GlossaryCategoryMeta {
  id: GlossaryCategory;
  title: string;
  description: string;
}

export const glossaryCategories: GlossaryCategoryMeta[] = [
  {
    id: "modes",
    title: "Modes",
    description:
      "The six ways an agent can be run against a project — from a single interactive chat to an autonomous loop that generates its own work.",
  },
  {
    id: "concepts",
    title: "Concepts",
    description:
      "The building blocks: projects, tasks, the worktrees they run in, the checks they pass, and the agent backend Watchfire happens to be driving.",
  },
  {
    id: "components",
    title: "Components",
    description:
      "The three pieces of software you actually run — one daemon, plus the CLI/TUI and GUI clients that talk to it.",
  },
  {
    id: "lifecycle",
    title: "Lifecycle",
    description:
      "Task status, outcome flags, and the auto-merge settings that decide what happens when a run finishes.",
  },
  {
    id: "config",
    title: "Config",
    description:
      "The YAML files and definition text Watchfire reads from `.watchfire/` to know what to build and how.",
  },
];

export const glossary: GlossaryEntry[] = [
  // ---------- Modes ----------
  {
    slug: "chat-mode",
    term: "Chat mode",
    aliases: ["chat", "interactive mode"],
    category: "modes",
    definition:
      "An interactive session with the agent — closer to a normal coding-CLI conversation than a task run. No task file, no automatic merge: useful for exploring a codebase, prototyping, or asking the agent a one-off question inside a project's worktree.",
    seeAlso: ["task-mode", "agent-backend"],
    docsHref: "/docs/concepts/agent-modes",
  },
  {
    slug: "task-mode",
    term: "Task mode",
    aliases: ["task run", "task execution"],
    category: "modes",
    definition:
      "Runs one specific task from `.watchfire/tasks/` in an isolated git worktree. The agent reads the task's prompt and acceptance criteria, makes changes, commits, and updates the task file when done. This is the unit Watchfire is built around.",
    seeAlso: ["task", "worktree", "ready", "done"],
    docsHref: "/docs/concepts/agent-modes",
  },
  {
    slug: "start-all",
    term: "Start All",
    aliases: ["start-all", "run all ready tasks"],
    category: "modes",
    definition:
      "Runs every task currently in `ready` status — one after another by default, or in several sessions at once with `watchfire run all --parallel N`. Each task gets its own worktree and its own agent process. In a project with checks, a task that does not pass waits for you and only holds back the tasks that depend on it.",
    seeAlso: ["task-mode", "ready", "wildfire"],
    docsHref: "/docs/concepts/agent-modes",
  },
  {
    slug: "wildfire",
    term: "Wildfire mode",
    aliases: ["wildfire", "autonomous mode", "wildfire loop"],
    category: "modes",
    definition:
      "The autonomous loop. Wildfire alternates between executing ready tasks, refining drafts, and generating new draft tasks from the project definition until you stop it. It continues after a daemon restart or a usage limit, and with checks set, only work that passed is merged.",
    seeAlso: ["generate-tasks", "generate-definition", "draft", "definition"],
    docsHref: "/docs/commands/wildfire",
  },
  {
    slug: "generate-definition",
    term: "Generate definition",
    aliases: ["definition generate", "watchfire definition generate"],
    category: "modes",
    definition:
      "Asks the agent to draft a project definition by reading the repo — tech stack, layout conventions, code style, gotchas. The output lands in `.watchfire/project.yaml` under `definition:` and you can keep editing it afterwards.",
    seeAlso: ["definition", "project-yaml"],
    docsHref: "/docs/concepts/agent-modes",
  },
  {
    slug: "generate-tasks",
    term: "Generate tasks",
    aliases: ["task generate", "watchfire generate"],
    category: "modes",
    definition:
      "Asks the agent to propose new tasks against the project definition. Generated tasks land as `draft` YAML files so you can read, edit, and promote the good ones — Watchfire never silently executes a task it generated itself.",
    seeAlso: ["wildfire", "draft", "task"],
    docsHref: "/docs/concepts/agent-modes",
  },

  // ---------- Concepts ----------
  {
    slug: "project",
    term: "Project",
    aliases: ["watchfire project"],
    category: "concepts",
    definition:
      "A repo Watchfire knows about. Created by running `watchfire init`, which adds a `.watchfire/` directory with a `project.yaml`, a `tasks/` folder, and a `worktrees/` parent. Projects are independent — one machine can manage many in parallel.",
    seeAlso: ["project-yaml", "task", "worktree"],
    docsHref: "/docs/concepts/projects-and-tasks",
  },
  {
    slug: "task",
    term: "Task",
    aliases: ["task file", "task yaml"],
    category: "concepts",
    definition:
      "A unit of work described as a small YAML file at `.watchfire/tasks/<n>.yaml`. Contains a title, prompt, acceptance criteria, and status. Tasks are plain text by design — editable in your editor, diffable in git, runnable by any client.",
    seeAlso: ["task-yaml", "draft", "ready", "done"],
    docsHref: "/docs/concepts/projects-and-tasks",
  },
  {
    slug: "worktree",
    term: "Worktree",
    aliases: ["git worktree", "task worktree"],
    category: "concepts",
    definition:
      "Each task or session gets its own git worktree under `.watchfire/worktrees/` on a dedicated branch (`watchfire/<n>` by default). Parallel sessions never touch each other's files, a failed run never pollutes `main`, and finished work can be reviewed like any other branch before it is merged, pushed, or opened as a pull request.",
    seeAlso: ["checks", "sandbox", "session", "managed-workspace", "finish-action", "task-mode"],
    docsHref: "/docs/concepts/worktrees",
  },
  {
    slug: "session",
    term: "Session",
    aliases: ["agent session", "interactive session", "automated session"],
    category: "concepts",
    definition:
      "An agent at work in a project. Interactive sessions are the ones you talk to — the project's chat and sessions you start by hand with a prompt. Automated sessions run by themselves — Wildfire, Run All, single task runs, Generate and Plan. A session you start by hand runs next to whatever the project is already doing, in its own worktree or in the main checkout. Up to 16 agents per project.",
    seeAlso: ["worktree", "finish-action", "conversation", "chat-mode"],
    docsHref: "/docs/concepts/sessions",
  },
  {
    slug: "finish-action",
    term: "Finish action",
    aliases: ["finish", "finish_action"],
    category: "concepts",
    definition:
      "What happens to a session's or task's branch when the work is done: `ask` (wait for you), `pr`, `push`, `merge`, `keep_branch`, `keep_worktree`, or `discard`. Set per project with `watchfire workflow` or per task; a hand-started worktree session defaults to `ask`. If a pull request or push cannot be completed the work stays where it is — it is never merged locally instead.",
    seeAlso: ["session", "auto-merge", "follow-up"],
    docsHref: "/docs/commands/workflow",
  },
  {
    slug: "managed-workspace",
    term: "Managed workspace",
    aliases: ["branch template", "worktree root"],
    category: "concepts",
    definition:
      "A worktree whose branch name comes from a template (`watchfire/{number}-{slug}` by default), with an optional base ref such as `upstream/main`, an optional location outside the repository, and a setup command that runs once per worktree before the agent. The branch and worktree are recorded on the task the first time it runs and never recomputed.",
    seeAlso: ["worktree", "finish-action", "work-repository"],
    docsHref: "/docs/concepts/worktrees",
  },
  {
    slug: "follow-up",
    term: "Follow-up",
    aliases: ["pr fix", "follow-up session"],
    category: "concepts",
    definition:
      "A session opened on a pull request's own branch, with the failing checks and review feedback as its prompt. Started by a person — \"Follow up\" in the GUI or TUI, or `watchfire pr fix <n>` — never automatically; finishing it with push updates the pull request.",
    seeAlso: ["session", "finish-action"],
    docsHref: "/docs/commands/pr",
  },
  {
    slug: "conversation",
    term: "Conversation",
    aliases: ["session history", "resume"],
    category: "concepts",
    definition:
      "Every session belongs to a conversation with its own ID; a resumed session joins the conversation it continues. History lists one row per conversation, with tokens and time summed, and a past conversation can be resumed in the folder it ran in.",
    seeAlso: ["session"],
    docsHref: "/docs/concepts/sessions",
  },
  {
    slug: "work-repository",
    term: "Work repository",
    aliases: ["work repo", "--work-repo"],
    category: "concepts",
    definition:
      "A project set up with `watchfire init --work-repo` for a repository you do not own. Nothing is committed and `.watchfire/` is hidden through the local git exclude file, worktrees live outside the repository, and work finishes by opening a pull request.",
    seeAlso: ["managed-workspace", "finish-action", "project"],
    docsHref: "/docs/commands/init",
  },
  {
    slug: "checks",
    term: "Checks",
    aliases: ["verified merge", "repairs", "reviewer", "watchfire checks"],
    category: "concepts",
    definition:
      "Commands finished work must pass before it lands, such as `npm test`. Watchfire brings the task's branch up to date with its target, runs them in the task's worktree and merges exactly the commit that passed. On a failure or a conflict the agent gets the output and up to three attempts to repair it; then the task waits for you and the run goes on. Optionally a second agent, the reviewer, reads the diff against the acceptance criteria.",
    seeAlso: ["inbox", "review", "auto-merge", "finish-action"],
    docsHref: "/docs/concepts/checks",
  },
  {
    slug: "inbox",
    term: "Inbox",
    aliases: ["watchfire inbox", "needs you"],
    category: "concepts",
    definition:
      "What waits for you in every project: agents that ask something, work that did not pass its checks or could not be merged, and results you have not looked at. A page in the app, `v` in the TUI, `watchfire inbox` on the command line.",
    seeAlso: ["review", "checks"],
    docsHref: "/docs/commands/inbox",
  },
  {
    slug: "review",
    term: "Review",
    aliases: ["watchfire review", "undo merge", "request changes"],
    category: "concepts",
    definition:
      "One page about a task's work: how its checks did, and the diff. Mark it reviewed, comment on lines and send them back to an agent, undo its merge with a new commit, merge anyway, discard, or start your app on it.",
    seeAlso: ["inbox", "checks", "follow-up"],
    docsHref: "/docs/commands/review",
  },
  {
    slug: "depends-on",
    term: "depends_on",
    aliases: ["task dependencies"],
    category: "lifecycle",
    definition:
      "A list of task numbers on a task. Start All and Wildfire do not start it until those tasks have landed; starting it by hand ignores the list. Generate and Plan can set it.",
    seeAlso: ["ready", "start-all", "checks"],
    docsHref: "/docs/concepts/projects-and-tasks",
  },
  {
    slug: "sandbox",
    term: "Sandbox",
    aliases: ["seatbelt", "sandbox-exec", "landlock", "bubblewrap"],
    category: "concepts",
    definition:
      "Optional kernel-level isolation for agent processes: Seatbelt (`sandbox-exec`) on macOS, Landlock on Linux 5.13+, Bubblewrap as a fallback. It denies access to `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.netrc` and `~/.npmrc`, and limits writes to the project, temp and tool folders; other files stay readable and the network is open. Off by default since v12: without it, agents run with your permissions. Turn it on per project with `watchfire sandbox on`, or globally.",
    seeAlso: ["worktree", "agent-backend"],
    docsHref: "/docs/concepts/sandboxing",
  },
  {
    slug: "beacon",
    term: "Beacon",
    aliases: ["watchfire beacon"],
    category: "concepts",
    definition:
      "The signal a task emits to mark itself complete — concretely, the moment its YAML file flips to `status: done`. The daemon watches `.watchfire/tasks/` and reacts to that change: if `auto_merge` is on and `success: true`, the worktree's branch is merged into the default branch.",
    seeAlso: ["done", "auto-merge", "success"],
  },
  {
    slug: "pty",
    term: "PTY",
    aliases: ["pseudo-terminal", "pseudo terminal"],
    category: "concepts",
    definition:
      "Pseudo-terminal. Every agent backend is itself a CLI, so Watchfire spawns it inside a PTY — that's what lets terminal-UI agents render normally, lets the daemon capture the live transcript, and lets the TUI and GUI replay output without re-running the agent.",
    seeAlso: ["agent-backend", "daemon"],
  },
  {
    slug: "agent-backend",
    term: "Agent backend",
    aliases: ["agent CLI", "backend", "agent"],
    category: "concepts",
    definition:
      "The coding agent CLI Watchfire is driving — Claude Code, OpenAI Codex, opencode, Gemini CLI, GitHub Copilot CLI, or Cursor Agent. Watchfire doesn't bundle a model; pick a backend per project in `project.yaml` and Watchfire reuses that CLI's existing auth.",
    seeAlso: ["chat-mode", "task-mode"],
    docsHref: "/docs/concepts/supported-agents",
  },

  // ---------- Components ----------
  {
    slug: "daemon",
    term: "Daemon (watchfired)",
    aliases: ["watchfired", "watchfire daemon"],
    category: "components",
    definition:
      "The single orchestrator process. Spawns agent PTYs, manages git worktrees, watches task files, tracks status, and serves gRPC on `127.0.0.1` to clients that present its access token. Its address and token are in `~/.watchfire/daemon.yaml`; start with `watchfire daemon start` or `watchfired --foreground` for live logs.",
    seeAlso: ["cli", "gui", "pty"],
    docsHref: "/docs/components/daemon",
  },
  {
    slug: "cli",
    term: "CLI / TUI (watchfire)",
    aliases: ["watchfire CLI", "watchfire TUI", "tui"],
    category: "components",
    definition:
      "The `watchfire` binary — a thin gRPC client to the daemon that doubles as an interactive Bubbletea-based TUI. The CLI form is for scripts and one-off commands; the TUI is the keyboard-driven dashboard for running sessions and tasks and monitoring agents.",
    seeAlso: ["daemon", "gui"],
    docsHref: "/docs/components/cli",
  },
  {
    slug: "gui",
    term: "GUI (Watchfire.app)",
    aliases: ["watchfire gui", "watchfire desktop", "watchfire app"],
    category: "components",
    definition:
      "The Electron desktop client. Home, Inbox, Sessions and Insights cover all projects; each project has a window of its own with four tabs — Work, Review, Plan and Settings — and there is a system tray. Shares state with the CLI/TUI through the same daemon — open both at once and they stay in sync.",
    seeAlso: ["daemon", "cli"],
    docsHref: "/docs/components/gui",
  },

  // ---------- Lifecycle ----------
  {
    slug: "draft",
    term: "draft",
    aliases: ["status: draft"],
    category: "lifecycle",
    definition:
      "A task status meaning \"don't run me yet.\" Drafts are safe to edit. Wildfire's refine phase improves drafts before promoting them, and generated tasks always land as drafts so you can review them before flipping to `ready`.",
    seeAlso: ["ready", "generate-tasks", "wildfire"],
  },
  {
    slug: "ready",
    term: "ready",
    aliases: ["status: ready"],
    category: "lifecycle",
    definition:
      "A task status meaning \"safe to execute.\" Ready tasks sit in the queue until Task mode, Start All, or Wildfire runs them. One with `depends_on` is held back from runs until the tasks it needs have landed.",
    seeAlso: ["draft", "start-all", "depends-on"],
  },
  {
    slug: "done",
    term: "done",
    aliases: ["status: done", "completed task"],
    category: "lifecycle",
    definition:
      "A task status set by the agent when a run finishes — successfully or not. Read the `success` flag to know which. The daemon's file watcher reacts to `done` to trigger auto-merge or, on failure, to keep the worktree around for inspection.",
    seeAlso: ["success", "failure-reason", "auto-merge", "beacon"],
  },
  {
    slug: "success",
    term: "success",
    aliases: ["success: true", "success: false"],
    category: "lifecycle",
    definition:
      "Boolean outcome flag on a completed task. `true` means the agent finished the work; `false` means it bailed, was blocked, or hit something it couldn't recover from. Pair `success: false` with a non-empty `failure_reason`.",
    seeAlso: ["done", "failure-reason"],
  },
  {
    slug: "failure-reason",
    term: "failure_reason",
    aliases: ["failureReason"],
    category: "lifecycle",
    definition:
      "Free-text field on a task that explains why `success` is `false`. Show it in reviews so a human knows whether to retry, redefine, or drop the task entirely. Always empty for successful tasks.",
    seeAlso: ["success", "done"],
  },
  {
    slug: "auto-merge",
    term: "auto_merge",
    aliases: ["auto merge", "automerge"],
    category: "lifecycle",
    definition:
      "Per-project setting that decides whether a successful task's branch is merged into the default branch automatically. With it off, the worktree lands on `watchfire/<n>` and waits for you to merge by hand. It applies when the project sets no finish action; a finish action takes over when one is set. If the project has checks, the work has to pass them first.",
    seeAlso: ["auto-delete-branch", "finish-action", "worktree", "done"],
  },
  {
    slug: "auto-delete-branch",
    term: "auto_delete_branch",
    aliases: ["branch cleanup"],
    category: "lifecycle",
    definition:
      "Per-project setting that decides whether the `watchfire/<n>` branch and its worktree are deleted after a successful auto-merge. Convenient for hands-off runs; turn it off if you want to keep the branch history for review.",
    seeAlso: ["auto-merge", "worktree"],
  },

  // ---------- Config ----------
  {
    slug: "project-yaml",
    term: "project.yaml",
    aliases: ["project config", "project file"],
    category: "config",
    definition:
      "The per-project config file at `.watchfire/project.yaml`. Holds the project id, name, default branch, default agent backend, sandbox settings, auto-merge toggles, the optional workflow settings (finish action, branch template, base ref, worktree root, setup command, parallel lanes), the checks finished work must pass, the next-task counter, and the project definition. Edit it in place or via `watchfire settings` and `watchfire workflow`.",
    seeAlso: ["task-yaml", "definition", "next-task-number", "agent-backend"],
    docsHref: "/docs/concepts/projects-and-tasks",
  },
  {
    slug: "task-yaml",
    term: "task.yaml",
    aliases: ["task config", "task.yaml schema"],
    category: "config",
    definition:
      "An individual task file at `.watchfire/tasks/<n>.yaml`. At minimum it has `title`, `prompt`, `acceptance_criteria`, and `status`. The daemon fills in IDs and timestamps after a run; never write timestamps as empty strings — leave the fields off and let the daemon populate them.",
    seeAlso: ["task", "draft", "ready", "done"],
    docsHref: "/docs/concepts/projects-and-tasks",
  },
  {
    slug: "next-task-number",
    term: "next_task_number",
    aliases: ["task counter"],
    category: "config",
    definition:
      "Monotonic counter in `project.yaml` used to name the next task file (`.watchfire/tasks/0157.yaml`, `0158.yaml`, …). Watchfire bumps it whenever it creates a task; agents creating tasks autonomously read this counter to pick their next filename.",
    seeAlso: ["task-yaml", "project-yaml"],
  },
  {
    slug: "definition",
    term: "definition",
    aliases: ["project definition"],
    category: "config",
    definition:
      "Free-form description of what the project is and how the agent should approach it — stack, conventions, gotchas. The daemon injects it into the agent's system prompt at launch. You can write it yourself or run `watchfire definition generate` and edit the draft.",
    seeAlso: ["generate-definition", "project-yaml"],
  },
];

export function groupedGlossary(): {
  category: GlossaryCategoryMeta;
  entries: GlossaryEntry[];
}[] {
  return glossaryCategories.map((category) => ({
    category,
    entries: glossary.filter((entry) => entry.category === category.id),
  }));
}

export function findGlossaryEntry(slug: string): GlossaryEntry | undefined {
  return glossary.find((entry) => entry.slug === slug);
}
