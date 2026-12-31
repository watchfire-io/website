// The TUI (v11, v12): tabs across the top (Sessions, Tasks, Definition, Settings),
// the Sessions tab's three groups on the left — Interactive, Automated,
// History — and the selected session's terminal on the right.
export default function TuiPreviewSvg({
  className,
  viewBox = "0 0 400 280",
}: {
  className?: string;
  /** Crop to "40 62 320 188" to drop the window chrome when the host draws its own. */
  viewBox?: string;
}) {
  const mono = "JetBrains Mono, monospace";
  return (
    <svg viewBox={viewBox} fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="co-cli-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22262f" />
          <stop offset="100%" stopColor="#14161b" />
        </linearGradient>
        <linearGradient id="co-cli-chrome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d3140" />
          <stop offset="100%" stopColor="#22262f" />
        </linearGradient>
        <linearGradient id="co-cli-highlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <pattern id="co-cli-grid" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#2d3140" strokeWidth="0.5" opacity="0.4" />
        </pattern>
      </defs>

      {/* Window */}
      <rect x="40" y="30" width="320" height="220" rx="12" fill="url(#co-cli-bg)" stroke="#2d3140" strokeWidth="1" />
      <rect x="40" y="30" width="320" height="220" rx="12" fill="url(#co-cli-grid)" opacity="0.5" />
      <rect x="40" y="30" width="320" height="220" rx="12" fill="none" stroke="url(#co-cli-highlight)" strokeWidth="1" />

      {/* Title bar */}
      <rect x="40" y="30" width="320" height="32" rx="12" fill="url(#co-cli-chrome)" />
      <rect x="40" y="50" width="320" height="12" fill="#22262f" />
      <line x1="40" y1="62" x2="360" y2="62" stroke="#2d3140" strokeWidth="0.5" />
      <circle cx="56" cy="46" r="4" fill="#ff5f57" opacity="0.8" />
      <circle cx="70" cy="46" r="4" fill="#ffbd2e" opacity="0.8" />
      <circle cx="84" cy="46" r="4" fill="#28c940" opacity="0.8" />
      <text x="200" y="50" fontSize="10" fontFamily="monospace" fill="#71717a" textAnchor="middle">watchfire - tui</text>

      {/* Header line: project, tabs, branch, agent badge */}
      <circle cx="53" cy="73" r="2.5" fill="#e29020" />
      <text x="59" y="75.5" fontSize="7" fontFamily={mono} fontWeight="700" fill="#fafafa">website</text>
      <text x="96" y="75.5" fontSize="7" fontFamily={mono} fontWeight="700" fill="#f0a070">Sessions</text>
      <line x1="96" y1="78.5" x2="130" y2="78.5" stroke="#e07040" strokeWidth="1" />
      <text x="134" y="75.5" fontSize="7" fontFamily={mono} fill="#3f3f46">|</text>
      <text x="141" y="75.5" fontSize="7" fontFamily={mono} fill="#71717a">Tasks</text>
      <text x="165" y="75.5" fontSize="7" fontFamily={mono} fill="#3f3f46">|</text>
      <text x="172" y="75.5" fontSize="7" fontFamily={mono} fill="#71717a">Definition</text>
      <text x="217" y="75.5" fontSize="7" fontFamily={mono} fill="#3f3f46">|</text>
      <text x="224" y="75.5" fontSize="7" fontFamily={mono} fill="#71717a">Settings</text>
      <text x="268" y="75.5" fontSize="7" fontFamily={mono} fill="#52525b">main</text>
      <text x="352" y="75.5" fontSize="7" fontFamily={mono} fill="#f0a070" textAnchor="end">● Chat</text>
      <line x1="40" y1="84" x2="360" y2="84" stroke="#2d3140" strokeWidth="0.5" />

      {/* Split pane divider */}
      <line x1="176" y1="84" x2="176" y2="232" stroke="#2d3140" strokeWidth="1" />

      {/* ── Left pane: the Sessions tab ── */}
      <text x="50" y="96" fontSize="6.5" fontFamily={mono} fill="#e07040" letterSpacing="0.6">Interactive (2)</text>

      {/* Project chat */}
      <circle cx="54" cy="107" r="2.5" fill="#e07040" className="co-pulse" />
      <text x="61" y="109.5" fontSize="7" fontFamily={mono} fill="#a1a1aa">Chat</text>
      <text x="170" y="109.5" fontSize="6" fontFamily={mono} fill="#52525b" textAnchor="end">main</text>

      {/* Selected: a hand-started session in its own worktree */}
      <rect x="46" y="114" width="126" height="14" rx="3" fill="#e07040" opacity="0.14" />
      <rect x="46" y="114" width="2.5" height="14" rx="1.25" fill="#e07040" />
      <circle cx="54" cy="121" r="3" fill="none" stroke="#e07040" strokeWidth="1.2" strokeDasharray="5 3" className="co-spin" />
      <text x="61" y="123.5" fontSize="7" fontFamily={mono} fill="#fafafa">Fix flaky retry</text>
      <text x="170" y="123.5" fontSize="6" fontFamily={mono} fill="#f0a070" textAnchor="end">slot 2</text>

      <text x="50" y="142" fontSize="6.5" fontFamily={mono} fill="#e07040" letterSpacing="0.6">Automated (2)</text>

      <circle cx="54" cy="153" r="2.5" fill="#e07040" className="co-pulse co-pulse-b" />
      <text x="61" y="155.5" fontSize="7" fontFamily={mono} fill="#a1a1aa">#0042 Search index</text>
      <text x="170" y="155.5" fontSize="6" fontFamily={mono} fill="#52525b" textAnchor="end">slot 3</text>

      {/* Finished work waiting for a finish action */}
      <circle cx="54" cy="167" r="2.5" fill="#e29020" />
      <text x="61" y="169.5" fontSize="7" fontFamily={mono} fill="#a1a1aa">#0041 Dark mode</text>
      <text x="170" y="169.5" fontSize="6" fontFamily={mono} fill="#e29020" textAnchor="end">finish…</text>

      <text x="50" y="188" fontSize="6.5" fontFamily={mono} fill="#e07040" letterSpacing="0.6">History (12)</text>

      <text x="52" y="201.5" fontSize="7" fontFamily={mono} fill="#52525b">✓</text>
      <text x="61" y="201.5" fontSize="7" fontFamily={mono} fill="#71717a">Chat (resumed)</text>
      <text x="170" y="201.5" fontSize="6" fontFamily={mono} fill="#52525b" textAnchor="end">2h</text>

      <text x="52" y="215.5" fontSize="7" fontFamily={mono} fill="#52525b">✓</text>
      <text x="61" y="215.5" fontSize="7" fontFamily={mono} fill="#71717a">#0040 OG images</text>
      <text x="170" y="215.5" fontSize="6" fontFamily={mono} fill="#52525b" textAnchor="end">1d</text>

      {/* ── Right pane: the selected session's terminal ── */}
      <text x="186" y="96" fontSize="6.5" fontFamily={mono} fill="#e07040" letterSpacing="0.6">Fix flaky retry</text>
      <text x="352" y="96" fontSize="6" fontFamily={mono} fill="#52525b" textAnchor="end">slot 2 · claude-code</text>

      <rect x="186" y="106" width="44" height="3" rx="1.5" fill="#52525b" />
      <rect x="186" y="116" width="150" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="126" width="110" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="136" width="130" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="150" width="56" height="3" rx="1.5" fill="#22c55e" />
      <rect x="246" y="150" width="80" height="3" rx="1.5" fill="#71717a" />
      <rect x="186" y="160" width="124" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="170" width="84" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="184" width="40" height="3" rx="1.5" fill="#f0a070" />
      <rect x="186" y="194" width="104" height="3" rx="1.5" fill="#a1a1aa" />
      <rect x="186" y="210" width="7" height="10" rx="1" fill="#e07040" className="co-caret" />

      {/* Status bar */}
      <line x1="40" y1="232" x2="360" y2="232" stroke="#2d3140" strokeWidth="0.5" />
      <circle cx="54" cy="241" r="2.5" fill="#22c55e" />
      <text x="61" y="243.5" fontSize="7" fontFamily={mono} fill="#a1a1aa">connected</text>
      <text x="352" y="243.5" fontSize="7" fontFamily={mono} fill="#52525b" textAnchor="end">enter attach · n new · r resume · Ctrl+h help</text>

      <style>{`
        .co-spin { animation: co-spin 1.4s linear infinite; transform-origin: 54px 121px; }
        .co-caret { animation: co-caret 1s steps(2) infinite; }
        .co-pulse { animation: co-pulse 2.4s ease-in-out infinite; }
        .co-pulse-b { animation-delay: -1.2s; }
        @keyframes co-spin { to { transform: rotate(360deg); } }
        @keyframes co-caret { 50% { opacity: 0.3; } }
        @keyframes co-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
        @media (prefers-reduced-motion: reduce) {
          .co-spin, .co-caret, .co-pulse { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
