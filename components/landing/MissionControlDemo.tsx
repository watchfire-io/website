"use client";

import { useEffect, useState } from "react";

type Phase = 0 | 1 | 2 | 3 | 4;

const PHASE_MS: Record<Phase, number> = {
  0: 3600,
  1: 3400,
  2: 2600,
  3: 3400,
  4: 4400,
};

const STEPS: { label: string; hint: string; phases: Phase[] }[] = [
  { label: "Run", hint: "Four agents, one repo", phases: [0] },
  { label: "Step in", hint: "One needs you", phases: [1, 2] },
  { label: "Finish", hint: "Pick how it lands", phases: [3] },
  { label: "Follow", hint: "Pull request, checks green", phases: [4] },
];

type RowState = "running" | "needs" | "ready" | "pr";

function StateBadge({ state }: { state: RowState }) {
  const map: Record<RowState, { text: string; cls: string }> = {
    running: {
      text: "running",
      cls: "border-fire-500/30 bg-fire-500/10 text-fire-300",
    },
    needs: {
      text: "needs you",
      cls: "border-ember-400/60 bg-ember-400/20 text-ember-400 mc-pulse",
    },
    ready: {
      text: "finish…",
      cls: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    },
    pr: {
      text: "PR #128",
      cls: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    },
  };
  const s = map[state];
  return (
    <span
      className={`shrink-0 rounded-full border px-1.5 py-px font-mono text-[9px] leading-4 transition-colors duration-300 sm:text-[10px] ${s.cls}`}
    >
      {s.text}
    </span>
  );
}

function Dot({ state }: { state: RowState }) {
  const cls =
    state === "needs"
      ? "bg-ember-400"
      : state === "running"
        ? "bg-fire-500"
        : "bg-emerald-400";
  return (
    <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
      {state !== "pr" && (
        <span
          className={`absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none ${cls}`}
        />
      )}
      <span className={`relative inline-block h-1.5 w-1.5 rounded-full ${cls}`} />
    </span>
  );
}

function Row({
  title,
  meta,
  state,
  selected,
}: {
  title: string;
  meta: string;
  state: RowState;
  selected: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2 rounded-md border px-2 py-1.5 transition-colors duration-300 ${
        selected
          ? "border-fire-500/50 bg-fire-500/[0.08]"
          : "border-transparent"
      }`}
    >
      <Dot state={state} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] font-medium text-zinc-100 sm:text-xs">
          {title}
        </div>
        <div className="truncate font-mono text-[9px] text-zinc-500 sm:text-[10px]">
          {meta}
        </div>
      </div>
      <StateBadge state={state} />
    </div>
  );
}

function GroupLabel({ children }: { children: string }) {
  return (
    <div className="px-2 pb-1 pt-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-600">
      {children}
    </div>
  );
}

function Line({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`mc-line ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function TerminalBody({ phase }: { phase: Phase }) {
  if (phase === 0) {
    return (
      <div key="p0" className="space-y-1.5">
        <Line>
          <span className="text-fire-400">&gt;</span>{" "}
          <span className="text-zinc-100">
            the retry test fails one run in five
          </span>
        </Line>
        <Line delay={500} className="text-zinc-500">
          Read ×2 · Grep
        </Line>
        <Line delay={1100} className="text-zinc-300">
          The backoff timer is not reset between attempts.
        </Line>
        <Line delay={1700} className="text-zinc-500">
          Edit <span className="text-zinc-300">src/net/retry.ts</span>
        </Line>
        <Line delay={2300} className="text-zinc-500">
          Bash <span className="text-zinc-300">npm test -- retry</span>
          <span className="terminal-cursor ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-fire-500" />
        </Line>
      </div>
    );
  }
  if (phase === 1 || phase === 2) {
    const approved = phase === 2;
    return (
      <div key="p1" className="space-y-2">
        <Line className="text-zinc-500">
          Edit <span className="text-zinc-300">db/migrations/014_search.sql</span>
        </Line>
        <Line delay={250}>
          <div
            className={`rounded-md border p-2.5 transition-colors duration-300 ${
              approved
                ? "border-emerald-400/40 bg-emerald-400/[0.06]"
                : "border-ember-400/60 bg-ember-400/[0.07]"
            }`}
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-ember-400">
              Bash command
            </div>
            <div className="mt-1 text-zinc-100">npm run db:migrate</div>
            <div className="mt-2 text-zinc-400">Do you want to proceed?</div>
            <div className="mt-1 space-y-0.5">
              <div
                className={
                  approved
                    ? "rounded bg-emerald-400/15 px-1 text-emerald-300"
                    : "px-1 text-zinc-200"
                }
              >
                ❯ 1. Yes
              </div>
              <div className="px-1 text-zinc-500">
                {"  "}2. Yes, and don&rsquo;t ask again
              </div>
              <div className="px-1 text-zinc-500">{"  "}3. No</div>
            </div>
          </div>
        </Line>
        {approved && (
          <Line className="text-emerald-300">
            ✓ Approved from Telegram
          </Line>
        )}
      </div>
    );
  }
  if (phase === 3) {
    return (
      <div key="p3" className="space-y-1.5">
        <Line className="text-zinc-300">
          Dark mode toggle is in, with the preference saved per user.
        </Line>
        <Line delay={300} className="text-zinc-500">
          Bash <span className="text-zinc-300">npm test</span>{" "}
          <span className="text-emerald-300">214 passed</span>
        </Line>
        <Line delay={600} className="text-zinc-500">
          12 files changed{" "}
          <span className="text-emerald-300">+214</span>{" "}
          <span className="text-red-400">−38</span>
        </Line>
        <Line delay={900} className="text-emerald-300">
          ✓ Task done. Waiting for a finish action.
        </Line>
      </div>
    );
  }
  return (
    <div key="p4" className="space-y-2">
      <Line>
        <div className="rounded-md border border-zinc-700/80 bg-zinc-900/60 p-2.5">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-1.5 py-px text-[10px] text-emerald-300">
              Open
            </span>
            <span className="truncate text-zinc-100">
              Add dark mode toggle <span className="text-zinc-500">#128</span>
            </span>
          </div>
          <div className="mt-1 truncate text-[10px] text-zinc-500">
            watchfire/41-dark-mode-toggle → main
          </div>
          <div className="mt-2 space-y-1">
            <div className="mc-line flex items-center gap-2" style={{ animationDelay: "500ms" }}>
              <span className="text-emerald-300">✓</span>
              <span className="text-zinc-300">lint</span>
            </div>
            <div className="mc-line flex items-center gap-2" style={{ animationDelay: "1300ms" }}>
              <span className="text-emerald-300">✓</span>
              <span className="text-zinc-300">unit tests</span>
            </div>
            <div className="mc-line flex items-center gap-2" style={{ animationDelay: "2100ms" }}>
              <span className="text-emerald-300">✓</span>
              <span className="text-zinc-300">build</span>
            </div>
          </div>
        </div>
      </Line>
      <Line delay={2700} className="text-emerald-300">
        ✓ Checks passing. Watchfire will tell you when it merges.
      </Line>
    </div>
  );
}

export default function MissionControlDemo() {
  const [phase, setPhase] = useState<Phase>(0);
  const [auto, setAuto] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(
      () => setPhase((p) => ((p + 1) % 5) as Phase),
      PHASE_MS[phase],
    );
    return () => clearTimeout(t);
  }, [phase, auto]);

  const searchState: RowState = phase === 1 ? "needs" : "running";
  const darkState: RowState = phase === 3 ? "ready" : phase === 4 ? "pr" : "running";
  const selected = phase === 0 ? "flaky" : phase <= 2 ? "search" : "dark";
  const needsCount = phase === 1 ? 1 : 0;

  const header =
    selected === "flaky"
      ? { title: "Fix flaky retry loop", meta: "claude-code · watchfire/43-fix-flaky-retry" }
      : selected === "search"
        ? { title: "#42 Search index", meta: "claude-code · watchfire/42-search-index" }
        : { title: "#41 Dark mode toggle", meta: "gemini · watchfire/41-dark-mode-toggle" };

  const activeStep = STEPS.findIndex((s) => s.phases.includes(phase));

  return (
    <div className="relative">
      {/* Glow under the window */}
      <div
        className="pointer-events-none absolute -inset-x-10 -bottom-10 top-1/3 -z-10 rounded-[50%] bg-fire-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div
        role="img"
        aria-label="Animated preview of the Watchfire app: four agent sessions run side by side in one project, one asks for approval and is answered from a phone, another finishes and becomes a pull request whose checks pass."
        className="overflow-hidden rounded-xl border border-zinc-700/70 bg-[#16181d] text-left shadow-[0_30px_120px_-20px_rgba(224,112,64,0.35),0_0_0_1px_rgba(255,255,255,0.03)]"
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-zinc-800 bg-[#1a1d24] px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[10px] text-zinc-500">
            Watchfire — website
          </span>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-4 border-b border-zinc-800 px-3 text-[11px] sm:gap-5 sm:text-xs">
          <span className="flex items-center gap-1.5 border-b-2 border-fire-500 py-2 font-medium text-fire-300">
            Sessions
            <span
              className={`rounded-full px-1.5 text-[10px] leading-4 transition-colors duration-300 ${
                needsCount
                  ? "bg-ember-400/25 text-ember-400"
                  : "bg-fire-500/15 text-fire-300"
              }`}
            >
              4
            </span>
          </span>
          <span className="py-2 text-zinc-500">Tasks</span>
          <span className="py-2 text-zinc-500">Definition</span>
          <span className="hidden py-2 text-zinc-500 sm:inline">Insights</span>
          <span className="hidden py-2 text-zinc-500 sm:inline">Worktrees</span>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-1.5 border-b border-zinc-800 px-3 py-2 text-[10px] sm:text-[11px]">
          <span className="rounded-md bg-gradient-to-br from-fire-500 to-ember-500 px-2 py-1 font-semibold text-white">
            + New session
          </span>
          <span className="rounded-md border border-zinc-700 px-2 py-1 text-zinc-400">
            Wildfire
          </span>
          <span className="hidden rounded-md border border-zinc-700 px-2 py-1 text-zinc-400 sm:inline">
            Plan
          </span>
          <span className="rounded-md border border-zinc-700 px-2 py-1 text-zinc-400">
            Run All <span className="text-fire-300">×3</span>
          </span>
          {/* Toast */}
          <span
            className={`ml-auto hidden items-center gap-1.5 rounded-md border border-ember-400/50 bg-ember-400/10 px-2 py-1 text-ember-400 transition-all duration-300 md:flex ${
              phase === 1 ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember-400" />
            Search index is waiting for your approval
          </span>
        </div>

        {/* Body */}
        <div className="grid sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
          {/* Session list */}
          <div className="border-b border-zinc-800 p-1.5 sm:border-b-0 sm:border-r">
            <GroupLabel>Interactive</GroupLabel>
            <div className="hidden sm:block">
              <Row
                title="Chat"
                meta="claude-code · main checkout"
                state="running"
                selected={false}
              />
            </div>
            <Row
              title="Fix flaky retry loop"
              meta="claude-code · slot 2"
              state="running"
              selected={selected === "flaky"}
            />
            <GroupLabel>Automated</GroupLabel>
            <Row
              title="#42 Search index"
              meta="claude-code · slot 3"
              state={searchState}
              selected={selected === "search"}
            />
            <Row
              title="#41 Dark mode toggle"
              meta="gemini · slot 4"
              state={darkState}
              selected={selected === "dark"}
            />
            <div className="hidden sm:block">
              <GroupLabel>History</GroupLabel>
              <div className="flex items-center gap-2 px-2 py-1 text-[11px] text-zinc-500">
                <span>✓</span>
                <span className="flex-1 truncate">Chat (resumed 2×)</span>
                <span className="font-mono text-[9px]">2h ago</span>
              </div>
              <div className="flex items-center gap-2 px-2 py-1 text-[11px] text-zinc-500">
                <span>✓</span>
                <span className="flex-1 truncate">#40 OG images</span>
                <span className="font-mono text-[9px]">1d ago</span>
              </div>
            </div>
          </div>

          {/* Terminal */}
          <div className="relative flex min-h-[15.5rem] flex-col sm:min-h-[19rem]">
            <div className="flex items-center gap-2 border-b border-zinc-800 px-3 py-2">
              <div className="min-w-0 flex-1">
                <div className="truncate text-xs font-semibold text-zinc-100">
                  {header.title}
                </div>
                <div className="truncate font-mono text-[10px] text-zinc-500">
                  {header.meta}
                </div>
              </div>
              <span className="rounded-md border border-zinc-700 px-2 py-0.5 text-[10px] text-zinc-400">
                Stop
              </span>
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] transition-colors duration-300 ${
                  phase === 3
                    ? "border-fire-500 bg-fire-500/15 text-fire-300"
                    : "border-zinc-700 text-zinc-400"
                }`}
              >
                Finish…
              </span>
            </div>
            <div className="flex-1 p-3 font-mono text-[10.5px] leading-relaxed sm:text-[11.5px]">
              <TerminalBody phase={phase} />
            </div>

            {/* Finish menu */}
            <div
              className={`absolute right-3 top-11 w-44 rounded-lg border border-zinc-700 bg-[#22262f] p-1 text-[11px] shadow-2xl transition-all duration-300 ${
                phase === 3
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              }`}
              aria-hidden="true"
            >
              <div className="rounded-md bg-fire-500/20 px-2 py-1.5 font-medium text-fire-200">
                Open pull request
              </div>
              <div className="px-2 py-1.5 text-zinc-400">Push</div>
              <div className="px-2 py-1.5 text-zinc-400">Merge</div>
              <div className="px-2 py-1.5 text-zinc-400">Keep branch</div>
              <div className="px-2 py-1.5 text-zinc-500">Discard</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stepper */}
      <div className="mx-auto mt-6 grid max-w-3xl grid-cols-4 gap-2 sm:gap-3">
        {STEPS.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => {
              setAuto(false);
              setPhase(s.phases[0]);
            }}
            aria-pressed={i === activeStep}
            className="group text-left"
          >
            <span className="block h-0.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <span
                className={`block h-full rounded-full bg-gradient-to-r from-fire-500 to-ember-500 transition-all duration-500 ${
                  i <= activeStep ? "w-full" : "w-0"
                }`}
              />
            </span>
            <span
              className={`mt-2 block text-xs font-semibold transition-colors sm:text-sm ${
                i === activeStep
                  ? "text-zinc-900 dark:text-white"
                  : "text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300"
              }`}
            >
              {s.label}
            </span>
            <span className="hidden text-xs text-zinc-500 sm:block">
              {s.hint}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
