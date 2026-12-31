import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  ChartColumn,
  CircleX,
  Flame,
  GitBranch,
  Hourglass,
  Inbox,
  Layers,
  Plug,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { ReactNode } from "react";

const eyebrowCls =
  "inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600 backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-400";
const gradientCls =
  "bg-gradient-to-r from-fire-400 to-ember-500 bg-clip-text text-transparent";

/* -------------------------------------------------------------------------- */
/* The problem                                                                 */
/* -------------------------------------------------------------------------- */

const pains = [
  {
    Icon: Layers,
    title: "“Which tab was that?”",
    body: "Six terminals, six agents, and no idea which one finished ten minutes ago.",
  },
  {
    Icon: CircleX,
    title: "“Done!” It wasn’t.",
    body: "The agent said it was finished. The tests were red, and three more tasks were built on top.",
  },
  {
    Icon: Hourglass,
    title: "Waiting on you since lunch",
    body: "An agent stopped to ask you a question. Nobody noticed. The afternoon is gone.",
  },
];

export function Problem() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <span className={eyebrowCls}>The problem</span>
        <h2 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
          One agent is easy.
          <br />
          <span className={gradientCls}>Ten is a job.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          The agents can write the code. What eats your day now is everything
          around them.
        </p>

        <div className="mt-14 grid gap-4 text-left sm:grid-cols-3">
          {pains.map(({ Icon, title, body }) => (
            <div
              key={title}
              data-stagger
              className="rounded-2xl border border-zinc-200 bg-white/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <Icon
                className="h-5 w-5 text-zinc-400 dark:text-zinc-500"
                strokeWidth={2}
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xl font-medium text-zinc-800 dark:text-zinc-200 sm:text-2xl">
          Watchfire is the control room you were about to build yourself.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Three acts: Run, Step in, Land                                              */
/* -------------------------------------------------------------------------- */

function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-fire-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-2xl border border-zinc-700/70 bg-[#16181d] p-4 shadow-2xl sm:p-5">
        {children}
      </div>
    </div>
  );
}

const lanes = [
  {
    title: "Fix flaky retry loop",
    agent: "claude-code",
    branch: "watchfire/0043-fix-flaky-retry",
    width: "72%",
  },
  {
    title: "#42 Search index",
    agent: "claude-code",
    branch: "watchfire/0042-search-index",
    width: "48%",
  },
  {
    title: "#41 Dark mode toggle",
    agent: "gemini",
    branch: "watchfire/0041-dark-mode-toggle",
    width: "88%",
  },
  {
    title: "#44 Rate-limit the API",
    agent: "codex",
    branch: "watchfire/0044-rate-limit-api",
    width: "30%",
  },
];

function RunVisual() {
  return (
    <Panel>
      <div className="flex items-center justify-between pb-3">
        <span className="font-mono text-[11px] text-zinc-500">
          website · 4 sessions
        </span>
        <span className="rounded-md border border-zinc-700 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
          Run All <span className="text-fire-300">×3</span>
        </span>
      </div>
      <div className="space-y-2.5">
        {lanes.map((l, i) => (
          <div
            key={l.title}
            className="rounded-lg border border-zinc-800 bg-[#1a1d24] p-3"
          >
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-fire-500/60 motion-reduce:animate-none" />
                <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-fire-500" />
              </span>
              <span className="flex-1 truncate text-sm font-medium text-zinc-100">
                {l.title}
              </span>
              <span className="font-mono text-[10px] text-zinc-500">
                slot {i + 1}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 truncate font-mono text-[10px] text-zinc-500">
              <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{l.branch}</span>
              <span className="text-zinc-700">·</span>
              <span className="shrink-0 text-zinc-400">{l.agent}</span>
            </div>
            <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="shine h-full rounded-full bg-gradient-to-r from-fire-500 to-ember-500"
                style={{ width: l.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function StepInVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] bg-ember-500/15 blur-3xl"
        aria-hidden="true"
      />
      {/* Phone */}
      <div className="rounded-[2.2rem] border border-zinc-700 bg-[#0f1115] p-2 shadow-2xl">
        <div className="overflow-hidden rounded-[1.7rem] bg-[#16181d]">
          <div className="flex items-center gap-2.5 border-b border-zinc-800 bg-[#1a1d24] px-4 pb-3 pt-6">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-fire-500 to-ember-500">
              <Flame className="h-4 w-4 text-white" aria-hidden="true" />
            </span>
            <div>
              <div className="text-sm font-semibold text-zinc-100">
                Watchfire
              </div>
              <div className="text-[10px] text-zinc-500">bot</div>
            </div>
          </div>
          <div className="space-y-2.5 p-3 pb-5">
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#22262f] p-3 text-[12px] leading-relaxed text-zinc-200">
              <div className="font-semibold text-ember-400">
                ⏸ Waiting for your answer
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                website · #42 Search index
              </div>
              <div className="mt-2 rounded-md bg-black/40 px-2 py-1.5 text-[11px] text-zinc-100">
                Which search index should I use?
              </div>
              <div className="mt-2 grid gap-1.5">
                <span className="mc-pulse rounded-lg border border-emerald-400/50 bg-emerald-400/15 py-1.5 text-center text-[12px] font-medium text-emerald-300">
                  1. Postgres full-text
                </span>
                <span className="rounded-lg border border-zinc-700 py-1.5 text-center text-[12px] text-zinc-400">
                  2. SQLite FTS5
                </span>
                <span className="rounded-lg border border-zinc-700 py-1.5 text-center text-[12px] text-zinc-400">
                  3. Type something
                </span>
              </div>
            </div>
            <div className="ml-auto w-fit rounded-2xl rounded-tr-sm bg-fire-500/90 px-3 py-1.5 text-[12px] text-white">
              /answer 1
            </div>
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#22262f] px-3 py-2 text-[12px] text-zinc-200">
              ✅ Postgres full-text — answered by @you
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const checkRuns = [
  {
    label: "First try",
    checks: [
      { name: "lint", ok: true, note: "4.1s" },
      { name: "test", ok: false, note: "2 failing" },
    ],
  },
  {
    label: "After 1 fix",
    checks: [
      { name: "lint", ok: true, note: "4.0s" },
      { name: "test", ok: true, note: "31.6s" },
    ],
  },
];

function LandVisual() {
  const [first, second] = checkRuns.map((run) => (
    <div
      key={run.label}
      className="rounded-lg border border-zinc-800 bg-[#1a1d24] p-3 font-mono text-[11px]"
    >
      <div className="mb-2 text-[10px] uppercase tracking-wider text-zinc-500">
        {run.label}
      </div>
      <div className="space-y-1.5">
        {run.checks.map((c) => (
          <div key={c.name} className="flex items-center gap-2">
            <span className={c.ok ? "text-emerald-300" : "text-red-400"}>
              {c.ok ? "✓" : "✕"}
            </span>
            <span className="text-zinc-300">{c.name}</span>
            <span className="ml-auto text-zinc-500">{c.note}</span>
          </div>
        ))}
      </div>
    </div>
  ));

  return (
    <Panel>
      <div className="min-w-0 pb-4">
        <div className="truncate text-sm font-semibold text-zinc-100">
          Add search index <span className="text-zinc-500">#42</span>
        </div>
        <div className="truncate font-mono text-[10px] text-zinc-500">
          watchfire/0042-search-index → main
        </div>
      </div>

      {first}

      <div className="my-3 rounded-lg border border-fire-500/30 bg-fire-500/[0.06] p-3">
        <div className="text-xs font-medium text-fire-200">
          Sent back to the agent
        </div>
        <div className="mt-1.5 font-mono text-[10.5px] leading-relaxed text-zinc-400">
          <span className="text-fire-400">&gt;</span> search.test.ts: expected
          3 results, received 0
        </div>
      </div>

      {second}

      <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-400/[0.07] px-3 py-2.5 text-xs font-medium text-emerald-300">
        <span aria-hidden="true">✓</span>
        Merged into main
        <span className="ml-auto font-normal text-zinc-500">
          the commit that passed
        </span>
      </div>
    </Panel>
  );
}

const acts: {
  n: string;
  label: string;
  title: ReactNode;
  body: string;
  points: string[];
  href: string;
  cta: string;
  visual: ReactNode;
}[] = [
  {
    n: "01",
    label: "Run",
    title: (
      <>
        Start another.{" "}
        <span className={gradientCls}>Don&rsquo;t wait for the first.</span>
      </>
    ),
    body: "Each session works on its own branch in its own git worktree, so five agents in one repo are never editing the same working copy. Chat with one, hand a queue to three more, and keep typing.",
    points: [
      "Up to 16 agents per project, on any mix of backends",
      "Run All works through your queue in parallel lanes",
      "GitHub issues import into the queue as draft tasks",
    ],
    href: "/docs/concepts/sessions",
    cta: "How sessions work",
    visual: <RunVisual />,
  },
  {
    n: "02",
    label: "Step in",
    title: (
      <>
        It calls you.{" "}
        <span className={gradientCls}>You don&rsquo;t check on it.</span>
      </>
    ),
    body: "Watchfire spots the moment Claude Code stops to ask you something, flags it in the app and the terminal and, for a project's main agent, sends it to your phone. Tap an answer from the train and the agent carries on. A failed task or a finished run raises a notification too.",
    points: [
      "Answer Claude Code's questions from Telegram, with one tap",
      "A live terminal for every session, one click away",
      "Resume a past Claude Code or Codex conversation",
    ],
    href: "/docs/concepts/telegram",
    cta: "Watchfire on your phone",
    visual: <StepInVisual />,
  },
  {
    n: "03",
    label: "Land",
    title: (
      <>
        Done means it passed.{" "}
        <span className={gradientCls}>Not that it said so.</span>
      </>
    ),
    body: "Give a project its test command. Watchfire runs it on finished work, on top of the current branch, before anything merges. If it fails, the agent gets the output and up to three attempts to fix it. If it still fails, the task waits for you and the run moves on.",
    points: [
      "Finds your test, lint and build commands for you",
      "Comment on the diff to send work back, or undo a merge",
      "Or land it as a pull request, with follow-ups when CI goes red",
    ],
    href: "/docs/concepts/checks",
    cta: "How checks work",
    visual: <LandVisual />,
  },
];

export function Acts() {
  return (
    <section className="relative px-6 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-28 sm:space-y-40">
        {acts.map((act, i) => (
          <div
            key={act.n}
            className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-medium text-fire-500 dark:text-fire-400">
                  {act.n}
                </span>
                <span className="h-px w-10 bg-gradient-to-r from-fire-500 to-transparent" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  {act.label}
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                {act.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                {act.body}
              </p>
              <ul className="mt-6 space-y-2.5">
                {act.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fire-500" />
                    {p}
                  </li>
                ))}
              </ul>
              <Link
                href={act.href}
                className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-fire-600 hover:text-fire-500 dark:text-fire-400 dark:hover:text-fire-300"
              >
                {act.cta}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>{act.visual}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Everything else                                                             */
/* -------------------------------------------------------------------------- */

const extras = [
  {
    Icon: Flame,
    title: "Hand over the backlog",
    body: "Wildfire runs your ready tasks, refines the drafts and writes new ones from your project definition, until it has nothing left to add.",
    href: "/docs/concepts/agent-modes",
  },
  {
    Icon: ShieldCheck,
    title: "A sandbox when you want one",
    body: "It’s off by default, and agents run with your permissions. Turn it on and, on macOS and Linux, they can’t read ~/.ssh, ~/.aws or ~/.gnupg.",
    href: "/docs/concepts/sandboxing",
  },
  {
    Icon: Inbox,
    title: "One inbox for every repo",
    body: "Questions, failed checks and results to review, from all your projects in one list. Empty means nothing needs you.",
    href: "/docs/concepts/checks#inbox",
  },
  {
    Icon: RefreshCw,
    title: "Runs that survive the night",
    body: "After a restart, a crash or a usage limit, automated runs pick up where they stopped. One stuck task doesn’t end the run.",
    href: "/docs/concepts/agent-modes",
  },
  {
    Icon: ChartColumn,
    title: "Know what they shipped",
    body: "Sessions run, lines changed, agent time and Claude Code and Codex tokens, per project and across all of them.",
    href: "/docs/concepts/insights",
  },
  {
    Icon: Plug,
    title: "Let an agent run the agents",
    body: "A 25-tool MCP server lets an outer agent create tasks, start and stop sessions, and review the diffs.",
    href: "/docs/components/mcp-server",
  },
];

export function Extras() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className={eyebrowCls}>Also in the box</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            The rest of the{" "}
            <span className={gradientCls}>control room</span>
          </h2>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extras.map(({ Icon, title, body, href }) => (
            <Link
              key={title}
              href={href}
              data-stagger
              className="card-hover group rounded-2xl border border-zinc-200 bg-white/70 p-6 hover:border-fire-500/60 hover:shadow-[0_0_20px_rgba(224,112,64,0.3)] dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-fire-500/30 bg-fire-500/10">
                <Icon
                  className="h-5 w-5 text-fire-600 dark:text-fire-400"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {body}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Surfaces strip                                                              */
/* -------------------------------------------------------------------------- */

const surfaces = [
  { name: "Desktop app", detail: "macOS, Linux, Windows", href: "/docs/components/gui" },
  { name: "Terminal", detail: "TUI and CLI", href: "/docs/components/cli" },
  { name: "Phone", detail: "Telegram", href: "/docs/concepts/telegram" },
  { name: "Other agents", detail: "MCP server", href: "/docs/components/mcp-server" },
];

export function Surfaces() {
  return (
    <section className="relative px-6 pb-8 pt-4">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-5 rounded-2xl border border-zinc-200 bg-white/60 px-6 py-6 dark:border-zinc-800 dark:bg-zinc-900/40 lg:flex-row lg:justify-between">
        <p className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <BellRing
            className="h-4 w-4 text-fire-500"
            strokeWidth={2}
            aria-hidden="true"
          />
          One control room, wherever you are
        </p>
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {surfaces.map((s) => (
            <li key={s.name}>
              <Link href={s.href} className="group block text-center lg:text-left">
                <span className="block text-sm font-semibold text-zinc-900 group-hover:text-fire-600 dark:text-white dark:group-hover:text-fire-400">
                  {s.name}
                </span>
                <span className="block text-xs text-zinc-500">{s.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
