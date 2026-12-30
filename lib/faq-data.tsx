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
        Watchfire wraps any of those CLIs in a per-task git worktree, fed by
        structured task files, and can run your tests on the result before it
        merges. A project can run several agents side by side — each
        session in its own worktree — and every project on your machine runs
        concurrently, so you can spread work across repos, let it drain in
        parallel, and decide how each change lands: a pull request, a push, a
        local merge, or kept for review. The agent stays the same; the workflow around it
        gets safer and repeatable.
      </>
    ),
    answerText:
      "Watchfire wraps any of those CLIs in a per-task git worktree, fed by structured task files, and can run your tests on the result before it merges. A project can run several agents side by side — each session in its own worktree — and every project on your machine runs concurrently, so you can spread work across repos, let it drain in parallel, and decide how each change lands: a pull request, a push, a local merge, or kept for review. The agent stays the same; the workflow around it gets safer and repeatable.",
  },
  {
    question: "How does Watchfire compare to Aider, Cursor, or Devin?",
    answer: (
      <>
        Short version: those are agents (or in Cursor&rsquo;s case, an
        editor with an agent mode); Watchfire is an orchestrator that
        runs the coding-agent CLIs you already trust inside per-task
        git worktrees, with several sessions per project and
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
      "Short version: those are agents (or in Cursor's case, an editor with an agent mode); Watchfire is an orchestrator that runs the coding-agent CLIs you already trust inside per-task git worktrees, with several sessions per project and many projects running concurrently. See the full comparison at /docs/compare for tool-by-tool positioning.",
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
        Watchfire runs on your machine; the agent you choose talks to its own
        provider. By default an agent runs with your permissions and with its own
        approval prompts turned off. Turn on the sandbox, for one project or all of them,
        and on macOS and Linux it cannot read{" "}
        <code className="font-mono text-[0.9em]">~/.ssh</code>,{" "}
        <code className="font-mono text-[0.9em]">~/.aws</code> or{" "}
        <code className="font-mono text-[0.9em]">~/.gnupg</code>, and can write
        only to the project, temp folders and tool folders. It can still read
        most other files and use the network. The daemon only listens on your own machine and
        requires an access token.{" "}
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
      "Watchfire runs on your machine; the agent you choose talks to its own provider. By default an agent runs with your permissions and with its own approval prompts turned off. Turn on the sandbox, for one project or all of them, and on macOS and Linux it cannot read ~/.ssh, ~/.aws or ~/.gnupg, and can write only to the project, temp folders and tool folders. It can still read most other files and use the network. The daemon only listens on your own machine and requires an access token. Full sandboxing details live at /docs/concepts/sandboxing.",
  },
  {
    question: "What platforms does Watchfire run on?",
    answer: (
      <>
        macOS, Linux, and Windows. The optional sandbox works on macOS
        (Seatbelt) and Linux (Landlock or Bubblewrap). Windows has no sandbox
        yet, so prefer macOS or Linux for security-sensitive work.
      </>
    ),
    answerText:
      "macOS, Linux, and Windows. The optional sandbox works on macOS (Seatbelt) and Linux (Landlock or Bubblewrap). Windows has no sandbox yet, so prefer macOS or Linux for security-sensitive work.",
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
        Every finished task has a review: how its checks did and a highlighted
        diff, before and after the merge. Comment on lines to send it back, or
        undo the merge. Past sessions stay in History as conversations; Claude
        Code and Codex sessions can be resumed.{" "}
        <Link
          href="/docs/concepts/checks"
          className="text-fire-600 hover:underline dark:text-fire-300"
        >
          Checks and review
        </Link>{" "}
        ·{" "}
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
      "Every finished task has a review: how its checks did and a highlighted diff, before and after the merge. Comment on lines to send it back, or undo the merge. Past sessions stay in History as conversations; Claude Code and Codex sessions can be resumed. See /docs/concepts/checks, the GUI walkthrough at /docs/components/gui, and Insights & metrics at /docs/concepts/insights.",
  },
];
