import Link from "next/link";

export type FAQItem = {
  question: string;
  answer: React.ReactNode;
  answerText: string;
  defaultOpen?: boolean;
};

export const faqItems: FAQItem[] = [
  {
    question:
      "How is this different from running Claude Code, Codex, or another agent directly?",
    defaultOpen: true,
    answer: (
      <>
        Watchfire wraps any of those CLIs in a per-task git worktree and a
        platform sandbox, fed by structured task files and reviewed through clean
        transcripts. A project can run several agents side by side — each
        session in its own worktree — and every project on your machine runs
        concurrently, so you can spread work across repos, let it drain in
        parallel, and decide how each change lands: a pull request, a push, a
        local merge, or kept for review. The agent stays the same; the workflow around it
        gets safer and repeatable.
      </>
    ),
    answerText:
      "Watchfire wraps any of those CLIs in a per-task git worktree and a platform sandbox, fed by structured task files and reviewed through clean transcripts. A project can run several agents side by side — each session in its own worktree — and every project on your machine runs concurrently, so you can spread work across repos, let it drain in parallel, and decide how each change lands: a pull request, a push, a local merge, or kept for review. The agent stays the same; the workflow around it gets safer and repeatable.",
  },
  {
    question: "How does Watchfire compare to Aider, Cursor, or Devin?",
    answer: (
      <>
        Short version: those are agents (or in Cursor&rsquo;s case, an
        editor with an agent mode); Watchfire is an orchestrator that
        runs the coding-agent CLIs you already trust inside sandboxed
        per-task git worktrees, with several sessions per project and
        many projects running concurrently.{" "}
        <Link
          href="/docs/compare"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          See the full comparison
        </Link>{" "}
        for tool-by-tool positioning.
      </>
    ),
    answerText:
      "Short version: those are agents (or in Cursor's case, an editor with an agent mode); Watchfire is an orchestrator that runs the coding-agent CLIs you already trust inside sandboxed per-task git worktrees, with several sessions per project and many projects running concurrently. See the full comparison at /docs/compare for tool-by-tool positioning.",
  },
  {
    question: "Which agent backends are supported?",
    answer: (
      <>
        Claude Code, OpenAI Codex, opencode, Gemini CLI, GitHub Copilot CLI,
        and Cursor Agent today. Backends are pluggable, so you can mix and
        match across tasks or switch any time.{" "}
        <Link
          href="/docs/concepts/supported-agents"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          See the supported-agents reference
        </Link>{" "}
        for install paths and per-backend notes.
      </>
    ),
    answerText:
      "Claude Code, OpenAI Codex, opencode, Gemini CLI, GitHub Copilot CLI, and Cursor Agent today. Backends are pluggable, so you can mix and match across tasks or switch any time. The supported-agents reference at /docs/concepts/supported-agents lists install paths and per-backend notes.",
  },
  {
    question: "Is my code and are my credentials safe?",
    answer: (
      <>
        Every macOS and Linux session runs inside a platform-native sandbox —
        Seatbelt (<code className="font-mono text-[0.9em]">sandbox-exec</code>)
        on macOS, Landlock (kernel 5.13+) with a Bubblewrap fallback on Linux —
        with{" "}
        <code className="font-mono text-[0.9em]">~/.ssh</code>,{" "}
        <code className="font-mono text-[0.9em]">~/.aws</code> and{" "}
        <code className="font-mono text-[0.9em]">~/.gnupg</code> blocked by
        default; on macOS,{" "}
        <code className="font-mono text-[0.9em]">.env</code> files and{" "}
        <code className="font-mono text-[0.9em]">.git/hooks</code> are also
        write-protected. Restart protection stops chaining when the same task
        restarts three times without completing.{" "}
        <Link
          href="/docs/concepts/sandboxing"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          Full sandboxing details
        </Link>
        .
      </>
    ),
    answerText:
      "Every macOS and Linux session runs inside a platform-native sandbox — Seatbelt (sandbox-exec) on macOS, Landlock (kernel 5.13+) with a Bubblewrap fallback on Linux — with ~/.ssh, ~/.aws and ~/.gnupg blocked by default; on macOS, .env files and .git/hooks are also write-protected. Restart protection stops chaining when the same task restarts three times without completing. Full sandboxing details live at /docs/concepts/sandboxing.",
  },
  {
    question: "What platforms does Watchfire run on?",
    answer: (
      <>
        macOS, Linux, and Windows. Sandboxing is enforced on macOS (Seatbelt)
        and Linux (Landlock or Bubblewrap); Windows currently runs agents
        unsandboxed, so prefer macOS or a recent Linux kernel for security-
        sensitive work.
      </>
    ),
    answerText:
      "macOS, Linux, and Windows. Sandboxing is enforced on macOS (Seatbelt) and Linux (Landlock or Bubblewrap); Windows currently runs agents unsandboxed, so prefer macOS or a recent Linux kernel for security-sensitive work.",
  },
  {
    question: "Is it free? Open source?",
    answer: (
      <>
        Yes — Watchfire is open source under the Apache License 2.0. The full
        source for the daemon, CLI/TUI, and GUI lives at{" "}
        <a
          href="https://github.com/watchfire-io/watchfire"
          target="_blank"
          rel="noopener noreferrer"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          github.com/watchfire-io/watchfire
        </a>
        .
      </>
    ),
    answerText:
      "Yes — Watchfire is open source under the Apache License 2.0. The full source for the daemon, CLI/TUI, and GUI lives at github.com/watchfire-io/watchfire.",
  },
  {
    question:
      "Do I need to use the GUI, or can I run everything from the terminal?",
    answer: (
      <>
        The CLI (<code className="font-mono text-[0.9em]">watchfire</code>) and
        the interactive TUI cover the whole workflow — sessions, tasks, finish
        actions and pull requests — and talk to the same daemon over gRPC. The Electron GUI is just another client; pick
        whichever fits your workflow, or use both side by side.
      </>
    ),
    answerText:
      "The CLI (watchfire) and the interactive TUI cover the whole workflow — sessions, tasks, finish actions and pull requests — and talk to the same daemon over gRPC. The Electron GUI is just another client; pick whichever fits your workflow, or use both side by side.",
  },
  {
    question:
      "Can Watchfire post to Slack or Discord, or open GitHub PRs automatically?",
    answer: (
      <>
        Yes. Watchfire ships outbound adapters for webhooks, Slack, Discord, and
        GitHub auto-PR, plus an inbound HTTP server with HMAC + Ed25519
        signature verification, OAuth bot tokens for Slack and Discord, per-IP
        rate limiting, GitHub Enterprise / GitLab / Bitbucket parity, Slack
        interactive buttons, and Discord guild auto-registration — so those
        services can drive the daemon back.{" "}
        <Link
          href="/docs/concepts/integrations"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          See the integrations docs
        </Link>
        .
      </>
    ),
    answerText:
      "Yes. Watchfire ships outbound adapters for webhooks, Slack, Discord, and GitHub auto-PR, plus an inbound HTTP server with HMAC + Ed25519 signature verification, OAuth bot tokens for Slack and Discord, per-IP rate limiting, GitHub Enterprise / GitLab / Bitbucket parity, Slack interactive buttons, and Discord guild auto-registration — so those services can drive the daemon back. The integrations docs live at /docs/concepts/integrations.",
  },
  {
    question: "How do I see what an agent actually did?",
    answer: (
      <>
        Every task has an inline file-by-file diff viewer that works pre-merge
        (against the merge base of{" "}
        <code className="font-mono text-[0.9em]">watchfire/&lt;n&gt;</code>) and
        post-merge (reconstructed from the merge commit), and a per-task
        Insights record captures duration and, for Claude Code, tokens. Past
        sessions stay in the Sessions tab&rsquo;s History, rendered as
        conversations; Claude Code sessions can be resumed.{" "}
        <Link
          href="/docs/components/gui"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          GUI walkthrough
        </Link>{" "}
        ·{" "}
        <Link
          href="/docs/concepts/insights"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          Insights &amp; metrics
        </Link>
        .
      </>
    ),
    answerText:
      "Every task has an inline file-by-file diff viewer that works pre-merge (against the merge base of watchfire/<n>) and post-merge (reconstructed from the merge commit), and a per-task Insights record captures duration and, for Claude Code, tokens. Past sessions stay in the Sessions tab's History, rendered as conversations; Claude Code sessions can be resumed. The GUI walkthrough lives at /docs/components/gui and Insights & metrics at /docs/concepts/insights.",
  },
];
