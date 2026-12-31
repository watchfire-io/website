import Link from "next/link";
import { isValidElement, type ReactNode } from "react";

export type FaqAnswer = ReactNode;

export interface FaqEntry {
  id: string;
  question: string;
  answer: FaqAnswer;
}

export interface FaqCategory {
  id: string;
  title: string;
  description?: string;
  entries: FaqEntry[];
}

// Walks a ReactNode tree and concatenates string/number children. Used to derive
// the plain-text `acceptedAnswer.text` for FAQPage JSON-LD; non-children props
// (e.g. href) are intentionally not included.
export function reactNodeToText(node: FaqAnswer): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(reactNodeToText).join("");
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode } | null;
    return props?.children ? reactNodeToText(props.children) : "";
  }
  return "";
}

const linkClass = "text-fire-600 underline-offset-2 hover:underline dark:text-fire-400";
const codeClass = "font-mono text-[0.9em]";

export const faqCategories: FaqCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    description:
      "Install, prerequisites, and the first hour of using Watchfire.",
    entries: [
      {
        id: "prerequisites",
        question: "What do I need installed before running Watchfire?",
        answer: (
          <>
            Two things: a supported OS (macOS, Linux, or Windows) and at least
            one agent CLI you&rsquo;ve signed into &mdash; Claude Code, OpenAI
            Codex, opencode, Gemini CLI, GitHub Copilot CLI, or Cursor Agent.
            Watchfire does not bundle a model; it drives whichever CLI you
            already use. Sign in through that CLI&rsquo;s normal flow first,
            then point Watchfire at it.{" "}
            <Link href="/docs/installation" className={linkClass}>
              Installation guide
            </Link>
            .
          </>
        ),
      },
      {
        id: "install-macos",
        question: "How do I install Watchfire on macOS?",
        answer: (
          <>
            The recommended path is Homebrew. Run{" "}
            <code className={codeClass}>brew tap watchfire-io/tap</code> then{" "}
            <code className={codeClass}>
              brew install --cask watchfire-io/tap/watchfire
            </code>{" "}
            for the GUI + CLI, or{" "}
            <code className={codeClass}>
              brew install watchfire-io/tap/watchfire
            </code>{" "}
            for just the CLI and daemon. A Universal{" "}
            <code className={codeClass}>.dmg</code> is also available from
            GitHub Releases.{" "}
            <Link href="/docs/installation" className={linkClass}>
              Full install instructions
            </Link>
            .
          </>
        ),
      },
      {
        id: "install-linux",
        question: "How do I install Watchfire on Linux?",
        answer: (
          <>
            Use the AppImage or <code className={codeClass}>.deb</code> from
            GitHub Releases for the full GUI + CLI, or run the install script
            for just the CLI and daemon:{" "}
            <code className={codeClass}>
              curl -fsSL
              https://raw.githubusercontent.com/watchfire-io/watchfire/main/scripts/install.sh
              | bash
            </code>
            . If you turn the optional sandbox on, Watchfire picks the backend
            &mdash; Landlock on kernel 5.13+, Bubblewrap on older kernels.{" "}
            <Link href="/docs/installation#linux" className={linkClass}>
              Linux install details
            </Link>
            .
          </>
        ),
      },
      {
        id: "install-windows",
        question: "Does Watchfire work on Windows?",
        answer: (
          <>
            Yes &mdash; the <code className={codeClass}>.exe</code> installer
            bundles the GUI, CLI, and daemon. Use 12.1 or later: agents could
            not start on Windows before that. There are two caveats. A
            project&rsquo;s setup command is skipped there, and the optional OS sandbox exists only on macOS and Linux. On Windows
            agents run with your permissions, and do not start if you turn the
            sandbox on, so for security-sensitive work prefer macOS or a recent Linux kernel. See{" "}
            <Link href="/security" className={linkClass}>
              /security
            </Link>{" "}
            for the platform matrix.
          </>
        ),
      },
      {
        id: "first-project",
        question: "How do I start my first Watchfire project?",
        answer: (
          <>
            Inside a repo you already use, run{" "}
            <code className={codeClass}>watchfire init</code>. That creates a{" "}
            <code className={codeClass}>.watchfire/</code> directory with a{" "}
            <code className={codeClass}>project.yaml</code>, adds the directory
            to <code className={codeClass}>.gitignore</code>, and asks for a name, an
            agent, and whether to run it in a sandbox. Then add a task with{" "}
            <code className={codeClass}>watchfire task add</code> or let{" "}
            <code className={codeClass}>watchfire wildfire</code> generate
            them.{" "}
            <Link href="/docs/quickstart" className={linkClass}>
              Quick start walkthrough
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    id: "how-it-works",
    title: "How it works",
    description:
      "The runtime model: daemon, clients, agent modes, worktrees, and the sandbox.",
    entries: [
      {
        id: "daemon-vs-clients",
        question:
          "What’s the difference between the daemon, the CLI, the TUI, and the GUI?",
        answer: (
          <>
            The daemon (<code className={codeClass}>watchfired</code>) is the
            single orchestrator: it spawns agent PTYs, manages git worktrees,
            tracks task state, and serves gRPC on{" "}
            <code className={codeClass}>127.0.0.1</code>, to clients that hold its
            access token. The CLI, TUI, and GUI are all
            thin clients that talk to that daemon &mdash; they show different
            UIs over the same state, so you can mix them on the same machine
            and they stay in sync.{" "}
            <Link href="/docs/concepts/architecture" className={linkClass}>
              Architecture overview
            </Link>
            .
          </>
        ),
      },
      {
        id: "agent-modes",
        question:
          "What are Chat, Task, Start All, and Wildfire mode, and when do I pick which?",
        answer: (
          <>
            Chat is an interactive session for exploration. Task runs one
            specific task from the task list. Start All runs every ready task
            &mdash; one after another, or in several parallel sessions with{" "}
            <code className={codeClass}>watchfire run all --parallel N</code>.
            Wildfire is the autonomous loop &mdash; it executes
            ready tasks, refines drafts, and generates new tasks from the
            project definition until you stop it or nothing is left to do. Use Chat for prototyping,
            Task or Start All when you&rsquo;ve written tasks yourself, and
            Wildfire for longer hands-off runs.{" "}
            <Link href="/docs/concepts/agent-modes" className={linkClass}>
              Agent modes reference
            </Link>
            .
          </>
        ),
      },
      {
        id: "worktrees",
        question: "How do git worktrees keep tasks isolated?",
        answer: (
          <>
            Every task runs in its own worktree under{" "}
            <code className={codeClass}>.watchfire/worktrees/&lt;n&gt;/</code>{" "}
            on a dedicated{" "}
            <code className={codeClass}>watchfire/&lt;n&gt;</code> branch.
            That means parallel tasks never touch each other&rsquo;s files,
            nothing reaches{" "}
            <code className={codeClass}>main</code> until it is merged, and a finished
            task can be reviewed like any other branch before that.{" "}
            <Link href="/docs/concepts/worktrees" className={linkClass}>
              Worktree isolation
            </Link>
            .
          </>
        ),
      },
      {
        id: "sandbox",
        question: "What does the sandbox actually block?",
        answer: (
          <>
            The sandbox is optional and off by default: without it, agents run
            with your permissions. Turn it on with{" "}
            <code className={codeClass}>watchfire sandbox on</code> and every
            agent process in the project runs inside a platform sandbox
            &mdash; Seatbelt (
            <code className={codeClass}>sandbox-exec</code>) on macOS, Landlock
            on Linux 5.13+ with Bubblewrap as a fallback &mdash; that denies
            read and write access to{" "}
            <code className={codeClass}>~/.ssh</code>,{" "}
            <code className={codeClass}>~/.aws</code>,{" "}
            <code className={codeClass}>~/.gnupg</code>,{" "}
            <code className={codeClass}>~/.netrc</code> and{" "}
            <code className={codeClass}>~/.npmrc</code>. On macOS,{" "}
            <code className={codeClass}>.env</code> files and{" "}
            <code className={codeClass}>.git/hooks</code> are also
            write-protected, and personal folders are blocked. Everything else
            stays readable, and the network is open. If the sandbox is on and
            Linux has neither Landlock nor Bubblewrap, agents do not start, and
            Watchfire says why.{" "}
            <Link href="/docs/concepts/sandboxing" className={linkClass}>
              Sandboxing details
            </Link>
            .
          </>
        ),
      },
      {
        id: "auto-merge",
        question: "When does Watchfire merge a task branch into my main branch?",
        answer: (
          <>
            When the agent marks the task done and{" "}
            <code className={codeClass}>auto_merge</code> is on for the project,
            which is the default. The work goes into the branch you have checked
            out. Give the project checks and only work that passed them is
            merged. Work the agent reports as failed is never merged by itself; it
            waits for you in the Inbox. If auto-merge is off, the work waits on its branch for you to
            review and merge. By default Watchfire commits your uncommitted
            changes when a task starts. The merge at the end leaves edits you
            made since alone, and is refused if it would touch a file you are
            editing. To decide about each merge yourself, use{" "}
            <code className={codeClass}>watchfire workflow --finish ask</code>.
            Since v11 a project can set such a{" "}
            <em>finish action</em> with{" "}
            <code className={codeClass}>watchfire workflow</code> &mdash; open
            a pull request, push, merge, keep the branch, or wait for you to
            decide &mdash; and Watchfire never falls back to a local merge when
            a pull request or push fails.{" "}
            <Link href="/docs/commands/workflow" className={linkClass}>
              Workflow settings
            </Link>
            .
          </>
        ),
      },
      {
        id: "sessions",
        question: "Can a project run more than one agent at once?",
        answer: (
          <>
            Yes. A <em>session</em> is an agent at work in a project, and a
            session you start by hand runs next to whatever the project is
            already doing &mdash; in its own worktree and branch, or directly
            in the main checkout. Run All can also work through the queue in
            parallel. Up to 16 agents per project; Wildfire stays single-lane.
            When a worktree session ends you choose what happens to its work:
            pull request, push, merge, keep, or discard.{" "}
            <Link href="/docs/concepts/sessions" className={linkClass}>
              Sessions
            </Link>
            .
          </>
        ),
      },
      {
        id: "checks",
        question: "Can Watchfire test the work before it merges?",
        answer: (
          <>
            Yes. Give the project checks, such as{" "}
            <code className={codeClass}>npm test</code>, with{" "}
            <code className={codeClass}>watchfire checks suggest --apply</code>.
            A finished task is brought up to date with the branch it lands on,
            checked in its own worktree, and merged only if everything passes.
            When something fails, the agent gets the output and up to three
            attempts to fix it; then the task waits for you and the run goes on
            with the next one. A project without checks merges what the agent
            reports as done, untested.{" "}
            <Link href="/docs/concepts/checks" className={linkClass}>
              Checks
            </Link>
            .
          </>
        ),
      },
      {
        id: "inbox-review",
        question: "How do I see what needs me, and review it?",
        answer: (
          <>
            The Inbox lists it for every project: agents with a question, work
            that did not pass, and results you have not looked at. It is a page
            in the app, <code className={codeClass}>v</code> in the TUI and{" "}
            <code className={codeClass}>watchfire inbox</code> on the command
            line. A review shows the checks and the diff; comment on lines and
            send them back to an agent, undo the merge, or start your app on
            the task&rsquo;s work.{" "}
            <Link href="/docs/commands/review" className={linkClass}>
              Reviewing work
            </Link>
            .
          </>
        ),
      },
      {
        id: "file-watching",
        question:
          "Does Watchfire react when I edit task files outside the GUI/TUI?",
        answer: (
          <>
            Yes. The daemon watches{" "}
            <code className={codeClass}>.watchfire/tasks/</code> and reacts to
            edits in real time &mdash; change a task from{" "}
            <code className={codeClass}>draft</code> to{" "}
            <code className={codeClass}>ready</code> in your editor
            and every client shows it, and a running Run All or Wildfire picks
            it up. This is how the YAML-as-source-of-truth design holds together regardless
            of which client you use.
          </>
        ),
      },
    ],
  },
  {
    id: "tasks-and-projects",
    title: "Tasks & projects",
    description:
      "How task files, project definitions, and generated tasks fit together.",
    entries: [
      {
        id: "task-yaml-schema",
        question: "What does a task YAML file look like?",
        answer: (
          <>
            A task is a small YAML file at{" "}
            <code className={codeClass}>
              .watchfire/tasks/&lt;n&gt;.yaml
            </code>{" "}
            with at minimum a title, a prompt, acceptance criteria, and a
            status. The daemon fills in IDs, timestamps, and outcome fields
            after a run completes. Files are plain text by design &mdash; you
            can edit them in your editor, diff them with git, and treat them
            like any other source-controlled artefact (even though{" "}
            <code className={codeClass}>.watchfire/</code> is gitignored by
            default).{" "}
            <Link
              href="/docs/concepts/projects-and-tasks"
              className={linkClass}
            >
              Project and task schemas
            </Link>
            .
          </>
        ),
      },
      {
        id: "task-lifecycle",
        question: "What do the task statuses (draft, ready, done) mean?",
        answer: (
          <>
            <code className={codeClass}>draft</code> means &ldquo;don&rsquo;t
            run me yet&rdquo; &mdash; safe to edit. Flipping a task to{" "}
            <code className={codeClass}>ready</code> says it can be
            executed; it waits in the queue until you run it, or Start All or
            Wildfire gets to it. <code className={codeClass}>done</code>{" "}
            marks completion &mdash; check the{" "}
            <code className={codeClass}>success</code> flag to see whether it
            finished or bailed.
          </>
        ),
      },
      {
        id: "project-definition",
        question: "What is a project definition, and do I need one?",
        answer: (
          <>
            The definition is a free-form description of what the project is
            and how the agent should approach it &mdash; tech stack, layout
            conventions, code style, gotchas. The daemon injects it into the
            agent&rsquo;s system prompt at launch. You don&rsquo;t need to
            write one yourself: <code className={codeClass}>watchfire
            generate</code> will draft it for you by reading the
            repo, and you can keep editing it after.
          </>
        ),
      },
      {
        id: "generated-tasks",
        question: "Where do generated tasks come from?",
        answer: (
          <>
            <code className={codeClass}>watchfire plan</code> (and the
            generate phase of <code className={codeClass}>wildfire</code>)
            asks the agent to propose tasks from the project definition. They
            are created as <code className={codeClass}>ready</code>. After{" "}
            <code className={codeClass}>plan</code> nothing runs until you start
            it, so you can read them, edit them and delete the bad ones first.
            Wildfire runs the tasks it generates without waiting for you.
          </>
        ),
      },
      {
        id: "wildfire-loop",
        question: "What does Wildfire mode loop through?",
        answer: (
          <>
            Wildfire alternates between three phases until you stop it or it
            has no new tasks to add: <strong>execute</strong> any ready tasks,{" "}
            <strong>refine</strong> draft tasks (sharpening the prompt and
            acceptance criteria), and <strong>generate</strong> new
            tasks from the definition, which it then runs. It&rsquo;s the closest Watchfire gets
            to &ldquo;set it and walk away,&rdquo; and with
            checks set, work that does not pass is not merged: a stuck task
            waits for you while the loop goes on.{" "}
            <Link href="/docs/commands/wildfire" className={linkClass}>
              Wildfire command reference
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    id: "agents-and-models",
    title: "Agents & models",
    description:
      "Which CLIs Watchfire drives, how auth works, and how to mix and match.",
    entries: [
      {
        id: "supported-agents",
        question: "Which agent CLIs does Watchfire support today?",
        answer: (
          <>
            Six: Claude Code (Anthropic), OpenAI Codex CLI, opencode, Gemini
            CLI (Google), GitHub Copilot CLI, and Cursor Agent CLI (the
            headless one, distinct from the in-editor agent). Each one keeps
            its own auth and config, and Watchfire sets up per-session homes
            so sessions stay isolated from each other.{" "}
            <Link
              href="/docs/concepts/supported-agents"
              className={linkClass}
            >
              Supported agents reference
            </Link>
            .
          </>
        ),
      },
      {
        id: "multiple-agents",
        question: "Can I use different agents for different projects?",
        answer: (
          <>
            Yes &mdash; the default agent is a per-project setting in{" "}
            <code className={codeClass}>project.yaml</code>. One project can
            use Claude Code, another Codex, another opencode. The daemon
            handles them concurrently, so a slow Codex session won&rsquo;t
            block a Claude Code session in another repo.
          </>
        ),
      },
      {
        id: "api-keys",
        question: "Where do my agent’s API keys go?",
        answer: (
          <>
            Wherever that agent CLI normally keeps them &mdash; Watchfire
            doesn&rsquo;t store or relay model credentials. Sign in once
            through the agent&rsquo;s own login flow (e.g.{" "}
            <code className={codeClass}>claude</code> CLI login,{" "}
            <code className={codeClass}>codex</code> login,{" "}
            <code className={codeClass}>gh auth login</code>), and Watchfire
            reuses that setup from{" "}
            <code className={codeClass}>~/.claude/</code>,{" "}
            <code className={codeClass}>~/.codex/</code>,{" "}
            <code className={codeClass}>~/.config/opencode/</code>, etc.{" "}
            <Link href="/security" className={linkClass}>
              Security model
            </Link>
            .
          </>
        ),
      },
      {
        id: "switch-agent",
        question: "Can I switch a project to a different agent later?",
        answer: (
          <>
            Yes &mdash; change{" "}
            <code className={codeClass}>default_agent</code> in{" "}
            <code className={codeClass}>project.yaml</code> (or in
            the project&rsquo;s settings in the app or the TUI) and new
            sessions will use the new backend. In-flight sessions keep running
            on their original backend until they finish.
          </>
        ),
      },
      {
        id: "byom",
        question: "Can I bring my own model?",
        answer: (
          <>
            Indirectly &mdash; through the agent CLI. opencode is the most
            flexible here: you point it at any provider it supports and
            Watchfire drives opencode normally. Claude Code, Codex, Gemini
            CLI, and Copilot CLI are tied to their vendor&rsquo;s models.
          </>
        ),
      },
    ],
  },
  {
    id: "security-and-privacy",
    title: "Security & privacy",
    description: "What stays on your machine and what an agent can reach.",
    entries: [
      {
        id: "data-leaves-machine",
        question: "Does anything I do in Watchfire leave my machine?",
        answer: (
          <>
            Nothing of your code, prompts or task content goes to Watchfire
            &mdash; the daemon and every client run locally with no
            Watchfire-operated server in the path. Release builds do send anonymous usage events (event
            names, the Watchfire version and a random installation ID) and
            check GitHub for updates. The agent backend you configure still sends
            code and prompts to its own model provider, exactly the way it would if you ran it directly;
            that traffic is between you and that vendor.{" "}
            <Link href="/privacy" className={linkClass}>
              Privacy
            </Link>{" "}
            ·{" "}
            <Link href="/security" className={linkClass}>
              Security
            </Link>
            .
          </>
        ),
      },
      {
        id: "secrets-storage",
        question: "Where does Watchfire store integration secrets?",
        answer: (
          <>
            In your OS keyring &mdash; Keychain on macOS, Secret Service on
            Linux, Credential Manager on Windows &mdash; with a clearly-flagged
            file-store fallback for hosts without a keyring backend. The{" "}
            <code className={codeClass}>IntegrationsService.Save</code> gRPC
            is write-only on the wire: clients can replace secrets but never
            read existing values back over RPC.{" "}
            <Link
              href="/blog/2026-05-19-where-watchfire-keeps-your-secrets"
              className={linkClass}
            >
              Where Watchfire keeps your secrets
            </Link>
            .
          </>
        ),
      },
      {
        id: "instructions-md",
        question: "How do I give agents API keys for external services?",
        answer: (
          <>
            Put them in{" "}
            <code className={codeClass}>
              .watchfire/secrets/instructions.md
            </code>{" "}
            &mdash; a Markdown file the agent sees read-only via its system
            prompt. The directory is gitignored by default; it&rsquo;s your
            file, not ours. Use it for &ldquo;the production database URL is
            X,&rdquo; &ldquo;run migrations against this Stripe test key,&rdquo;
            and similar setup notes.{" "}
            <Link href="/docs/concepts/secrets" className={linkClass}>
              Secrets &amp; setup instructions
            </Link>
            .
          </>
        ),
      },
      {
        id: "ssh-access",
        question: "Can the agent read my SSH keys?",
        answer: (
          <>
            Yes, unless you turn the sandbox on. It is off by default, and
            without it an agent runs with your permissions and with its own
            approval prompts turned off. With it, on macOS and Linux, the operating system
            denies read and write access to <code className={codeClass}>~/.ssh</code>,{" "}
            <code className={codeClass}>~/.aws</code>,{" "}
            <code className={codeClass}>~/.gnupg</code>,{" "}
            <code className={codeClass}>~/.netrc</code>, and{" "}
            <code className={codeClass}>~/.npmrc</code>. Turn it on for a
            project with <code className={codeClass}>watchfire sandbox on</code>.
            Projects from before v12 keep the setting they had, which was on
            unless you changed it, where the system has a sandbox.
          </>
        ),
      },
      {
        id: "windows-sandbox",
        question: "Why is there no sandbox on Windows?",
        answer: (
          <>
            The sandbox is not implemented on Windows, so agents run with
            your permissions there, and do not start if you turn the sandbox
            on. For security-sensitive work prefer macOS or a recent Linux kernel.
            This is called out plainly in the install docs and on{" "}
            <Link href="/security" className={linkClass}>
              /security
            </Link>
            .
          </>
        ),
      },
      {
        id: "rogue-agent",
        question: "What stops a rogue agent from doing something destructive?",
        answer: (
          <>
            By default, little: an agent has your permissions, and its own
            approval prompts are turned off. Turn the sandbox on (macOS and Linux) and it cannot read
            the main credential folders or write outside the project,{" "}
            <code className={codeClass}>/tmp</code> and tool folders. It can still
            read other files and use the network. What always
            holds is the worktree: commits land on a{" "}
            <code className={codeClass}>watchfire/&lt;n&gt;</code> branch, not on
            your checked-out branch. Auto-merge is on by default, so set checks
            the work must pass, or turn it off or use the{" "}
            <code className={codeClass}>ask</code> or{" "}
            <code className={codeClass}>pr</code> finish action if you want
            to review before anything lands. Restart protection stops
            chaining when the same task restarts three times without
            completing.{" "}
            <Link href="/security" className={linkClass}>
              Threat model
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    id: "comparisons",
    title: "Comparisons",
    description:
      "How Watchfire compares to other tools in the agent-coding space.",
    entries: [
      {
        id: "vs-aider",
        question: "How does Watchfire compare to Aider?",
        answer: (
          <>
            Aider is itself an agent &mdash; a tight conversational
            pair-programming CLI. Watchfire is an orchestrator that runs the
            agent CLI you already trust (including options Aider doesn&rsquo;t
            replace) inside a per-task worktree, with an optional sandbox. Pick
            Aider for a single turn-shaped conversation; pick Watchfire for
            task-shaped, isolated, parallel work.{" "}
            <Link href="/compare/aider" className={linkClass}>
              Watchfire vs Aider
            </Link>
            .
          </>
        ),
      },
      {
        id: "vs-raw-cli",
        question:
          "Why not just run Claude Code or Codex directly, without Watchfire?",
        answer: (
          <>
            You can &mdash; and you should, for one-off prompts in a repo
            you already have open. Watchfire adds three things over
            the raw CLI: per-task git worktrees so nothing reaches{" "}
            <code className={codeClass}>main</code> until it is merged, checks that finished work
            must pass before it merges, and several agents per project across
            many projects from one daemon. An OS sandbox is there if you turn
            it on.{" "}
            <Link href="/compare/raw-cli" className={linkClass}>
              Watchfire vs raw CLI
            </Link>
            .
          </>
        ),
      },
      {
        id: "vs-cursor",
        question: "How does Watchfire compare to Cursor’s agent mode?",
        answer: (
          <>
            Cursor&rsquo;s agent mode lives inside the editor &mdash; great
            for short edits you watch happen. Watchfire is terminal-first and
            task-shaped: a written prompt, a worktree, a transcript you can
            review later. The two coexist; Cursor&rsquo;s headless{" "}
            <code className={codeClass}>cursor-agent</code> CLI is also a
            Watchfire backend, so you can orchestrate Cursor&rsquo;s models
            in the worktree-isolated flow.{" "}
            <Link href="/compare/cursor-agents" className={linkClass}>
              Watchfire vs Cursor agents
            </Link>
            .
          </>
        ),
      },
      {
        id: "vs-devin",
        question:
          "How does Watchfire compare to Devin and other cloud autonomous agents?",
        answer: (
          <>
            Devin-style products are vendor-hosted: the agent runs on their
            infrastructure. Watchfire is the local
            equivalent &mdash; your laptop is the runtime, the worktrees live on your disk, and you choose the agent CLI on the other
            end. Pick a cloud agent for hands-off hosted tickets; pick
            Watchfire when you want the runtime and the repository to stay on
            your machine.{" "}
            <Link href="/compare/devin" className={linkClass}>
              Watchfire vs Devin
            </Link>
            .
          </>
        ),
      },
      {
        id: "vs-copilot-workspace",
        question: "How does Watchfire compare to GitHub Copilot Workspace?",
        answer: (
          <>
            Copilot Workspace is hosted, plan-first, and tightly coupled to
            GitHub &mdash; issues in, PRs out. Watchfire runs on your machine,
            keeps the code local, and lets you choose the agent and model
            freely (including GitHub Copilot CLI as one of the backends). Pick
            Copilot Workspace if your workflow is github.com-centric and you
            want hosted execution; pick Watchfire for local-first, multi-agent
            orchestration.{" "}
            <Link href="/compare/copilot-workspace" className={linkClass}>
              Watchfire vs Copilot Workspace
            </Link>
            .
          </>
        ),
      },
    ],
  },
  {
    id: "pricing-and-licensing",
    title: "Pricing & licensing",
    description: "Cost, license, and what “open source” means here.",
    entries: [
      {
        id: "cost",
        question: "How much does Watchfire cost?",
        answer: (
          <>
            Watchfire itself is free. You pay whatever your chosen agent
            CLI&rsquo;s model costs &mdash; the Claude API for Claude Code,
            the OpenAI API for Codex, etc. There is no subscription, no
            per-task fee, no seat licence, and no Watchfire-operated server
            charging in the background.
          </>
        ),
      },
      {
        id: "license",
        question: "What’s the license?",
        answer: (
          <>
            Apache License 2.0 for the daemon, CLI/TUI, and GUI. Full source
            and the LICENSE file live at{" "}
            <a
              href="https://github.com/watchfire-io/watchfire"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              github.com/watchfire-io/watchfire
            </a>
            .
          </>
        ),
      },
      {
        id: "commercial-use",
        question: "Can I use Watchfire commercially?",
        answer: (
          <>
            Yes &mdash; Apache 2.0 explicitly permits commercial use,
            modification, distribution, and patent grants. Use it in your
            company, your products, your client work, your closed-source
            repos. Read the full LICENSE if you want the legal version, but
            the short version is: there&rsquo;s no commercial-use carve-out.
          </>
        ),
      },
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description:
      "The failure modes that come up most often, and where to look first.",
    entries: [
      {
        id: "daemon-wont-start",
        question:
          "The daemon won&rsquo;t start &mdash; what should I check first?",
        answer: (
          <>
            Run <code className={codeClass}>watchfired --foreground</code> so
            stderr lands in your terminal. Two common culprits: another
            process is already on{" "}
            <code className={codeClass}>127.0.0.1:8765</code> (set a different{" "}
            <code className={codeClass}>ListenAddr</code> or stop the conflict),
            or a stale{" "}
            <code className={codeClass}>~/.watchfire/daemon.yaml</code> with a
            live-but-unrelated PID (delete it and re-run{" "}
            <code className={codeClass}>watchfire daemon start</code>).{" "}
            <Link
              href="/docs/troubleshooting#daemon-wont-start"
              className={linkClass}
            >
              Full daemon-startup runbook
            </Link>
            .
          </>
        ),
      },
      {
        id: "cli-cant-connect",
        question:
          "`watchfire task list` returns &lsquo;connection refused&rsquo; &mdash; how do I fix it?",
        answer: (
          <>
            Run <code className={codeClass}>watchfire daemon status</code>{" "}
            first. If it reports the daemon isn&rsquo;t running, start it with{" "}
            <code className={codeClass}>watchfire daemon start</code>. If it
            reports a PID but the CLI still can&rsquo;t connect, the recorded
            PID is stale &mdash; run{" "}
            <code className={codeClass}>watchfire daemon stop</code> then{" "}
            <code className={codeClass}>watchfire daemon start</code> to clear
            it.{" "}
            <Link
              href="/docs/troubleshooting#clitui-cant-connect-to-daemon"
              className={linkClass}
            >
              Connection-refused runbook
            </Link>
            .
          </>
        ),
      },
      {
        id: "gui-no-daemon",
        question: "The GUI says ‘no daemon’ — what now?",
        answer: (
          <>
            The GUI launches <code className={codeClass}>watchfired</code>{" "}
            itself by walking <code className={codeClass}>PATH</code> and then
            a couple of standard install locations. If none resolve, the GUI
            surfaces the connection error. Check{" "}
            <code className={codeClass}>which watchfired</code> from a normal
            terminal; if nothing comes back, reinstall (Homebrew is the easy
            path on macOS). If the binary exists, start the daemon manually
            before opening the app.{" "}
            <Link
              href="/docs/troubleshooting#gui-shows-no-daemon"
              className={linkClass}
            >
              GUI runbook
            </Link>
            .
          </>
        ),
      },
      {
        id: "stuck-tasks",
        question:
          "A task is stuck in &lsquo;in progress&rsquo; after a crash &mdash; how do I recover?",
        answer: (
          <>
            Usually you don&rsquo;t have to. Since v12 the next daemon merges
            work that was finished, and continues Run All, Wildfire and single
            tasks where they were. It leaves a run alone if you stopped it, if
            it was interrupted more than an hour ago, or if it was interrupted
            three times in a row. Then look under{" "}
            <code className={codeClass}>
              .watchfire/worktrees/&lt;n&gt;
            </code>{" "}
            for partial work and run the task again, or set{" "}
            <code className={codeClass}>success: false</code> with a{" "}
            <code className={codeClass}>failure_reason</code> if the run is
            unrecoverable.{" "}
            <Link
              href="/docs/troubleshooting#tasks-stuck-after-a-crash"
              className={linkClass}
            >
              Stuck-task runbook
            </Link>
            .
          </>
        ),
      },
      {
        id: "worktree-merge-failed",
        question: "A worktree won’t merge cleanly — what should I do?",
        answer: (
          <>
            In a project with checks, the agent gets the conflicting files and
            up to three attempts to fix them; after that the task waits in your
            Inbox and the run goes on. Without checks, Watchfire keeps the
            worktree and branch and leaves the conflict to you: merge
            the branch from your main checkout and resolve it there.{" "}
            <Link
              href="/docs/troubleshooting#worktree-wont-merge"
              className={linkClass}
            >
              Merge-failure runbook
            </Link>
            .
          </>
        ),
      },
      {
        id: "wildfire-runs-forever",
        question: "Wildfire mode never stops — how do I cap it?",
        answer: (
          <>
            Wildfire keeps generating and executing while there are ready
            tasks (or drafts to refine, or definition gaps to fill). There
            is no iteration limit to set: stop it from the TUI, the GUI or
            Telegram. Restart protection
            already caps obvious runaway loops, but Wildfire&rsquo;s job is
            to keep working &mdash; you tell it when to stop.{" "}
            <Link
              href="/docs/troubleshooting#wildfire-mode-runs-forever"
              className={linkClass}
            >
              Wildfire-loop runbook
            </Link>
            .
          </>
        ),
      },
    ],
  },
];
