interface GuiLayoutSvgProps {
  className?: string;
  preserveAspectRatio?: string;
  titleId?: string;
  descId?: string;
}

export default function GuiLayoutSvg({
  className,
  preserveAspectRatio = "xMidYMid meet",
  titleId = "gui-layout-title",
  descId = "gui-layout-desc",
}: GuiLayoutSvgProps) {
  return (
    <svg
      viewBox="0 0 800 460"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
    >
      <title id={titleId}>Watchfire.app project window layout</title>
      <desc id={descId}>
        A schematic of a Watchfire project window: one row of tabs — Sessions,
        Tasks, Definition, Insights, Worktrees — opened on Sessions, with the
        toolbar that starts sessions, the session list grouped into
        Interactive, Automated and History on the left, the selected
        session&apos;s terminal on the right, and the integrated terminal
        footer at the bottom.
      </desc>
      <defs>
        <linearGradient id={`${titleId}-window`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22262f" />
          <stop offset="100%" stopColor="#16181d" />
        </linearGradient>
        <linearGradient id={`${titleId}-accent`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e07040" />
          <stop offset="100%" stopColor="#e29020" />
        </linearGradient>
        <linearGradient id={`${titleId}-highlight`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* App window (one project = one window) */}
      <rect x="20" y="20" width="760" height="420" rx="14" fill={`url(#${titleId}-window)`} stroke="#2d3140" strokeWidth="1" />
      <rect x="20" y="20" width="760" height="420" rx="14" fill={`url(#${titleId}-highlight)`} />

      {/* Title bar — window titled with the project name */}
      <rect x="20" y="20" width="760" height="32" rx="14" fill="#1c1f26" />
      <rect x="20" y="40" width="760" height="12" fill="#1c1f26" />
      <line x1="20" y1="52" x2="780" y2="52" stroke="#2d3140" strokeWidth="0.5" />
      <circle cx="42" cy="36" r="5" fill="#ff5f57" opacity="0.85" />
      <circle cx="58" cy="36" r="5" fill="#ffbd2e" opacity="0.85" />
      <circle cx="74" cy="36" r="5" fill="#28c940" opacity="0.85" />
      <text x="400" y="40" fontSize="11" fontFamily="Outfit, system-ui, sans-serif" fill="#a1a1aa" textAnchor="middle">website</text>

      {/* ── Tab row: Sessions · Tasks · Definition · Insights · Worktrees ── */}
      <g fontFamily="Outfit, system-ui, sans-serif">
        <rect x="38" y="62" width="86" height="24" rx="6" fill="#22262f" stroke="#2d3140" strokeWidth="1" />
        <text x="50" y="78" fontSize="11" fill="#fafafa" fontWeight="600">Sessions</text>
        {/* Sessions running or waiting to be finished */}
        <rect x="98" y="67" width="18" height="14" rx="7" fill="#e29020" fillOpacity="0.22" />
        <text x="107" y="77.5" fontSize="9" fill="#e29020" fontWeight="600" textAnchor="middle">4</text>
        <rect x="38" y="90" width="86" height="2" rx="1" fill={`url(#${titleId}-accent)`} />
        <text x="142" y="78" fontSize="11" fill="#71717a">Tasks</text>
        <text x="188" y="78" fontSize="11" fill="#71717a">Definition</text>
        <text x="256" y="78" fontSize="11" fill="#71717a">Insights</text>
        <text x="312" y="78" fontSize="11" fill="#71717a">Worktrees</text>

        {/* Secrets · Trash · Settings as icons */}
        <rect x="700" y="68" width="12" height="12" rx="3" fill="none" stroke="#52525b" strokeWidth="1.2" />
        <rect x="722" y="68" width="12" height="12" rx="3" fill="none" stroke="#52525b" strokeWidth="1.2" />
        <circle cx="750" cy="74" r="6" fill="none" stroke="#52525b" strokeWidth="1.2" />
      </g>
      <line x1="20" y1="96" x2="780" y2="96" stroke="#2d3140" strokeWidth="0.5" />

      {/* ── Toolbar: start a session of either type ── */}
      <g fontFamily="Outfit, system-ui, sans-serif">
        <rect x="38" y="106" width="98" height="24" rx="6" fill={`url(#${titleId}-accent)`} />
        <text x="87" y="122" fontSize="10" fill="#16181d" fontWeight="600" textAnchor="middle">+ New session</text>
        <rect x="146" y="106" width="64" height="24" rx="6" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="178" y="122" fontSize="10" fill="#a1a1aa" textAnchor="middle">Wildfire</text>
        <rect x="218" y="106" width="68" height="24" rx="6" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="252" y="122" fontSize="10" fill="#a1a1aa" textAnchor="middle">Generate</text>
        <rect x="294" y="106" width="46" height="24" rx="6" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="317" y="122" fontSize="10" fill="#a1a1aa" textAnchor="middle">Plan</text>
        <rect x="348" y="106" width="92" height="24" rx="6" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="380" y="122" fontSize="10" fill="#a1a1aa" textAnchor="middle">Run All</text>
        {/* Lanes control next to Run All */}
        <line x1="412" y1="110" x2="412" y2="126" stroke="#2d3140" strokeWidth="1" />
        <text x="426" y="122" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#f0a070" textAnchor="middle">×3</text>
      </g>
      <line x1="20" y1="140" x2="780" y2="140" stroke="#2d3140" strokeWidth="0.5" />

      {/* ── Session list (left) ── */}
      <line x1="300" y1="140" x2="300" y2="404" stroke="#2d3140" strokeWidth="1" />
      <g fontFamily="Outfit, system-ui, sans-serif">
        <text x="38" y="160" fontSize="9" fill="#71717a" letterSpacing="1.4">INTERACTIVE</text>

        {/* The project's chat is the first row */}
        <circle cx="46" cy="178" r="4" fill="#e07040" />
        <text x="58" y="182" fontSize="11" fill="#d4d4d8">Chat</text>
        <text x="286" y="182" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#52525b" textAnchor="end">main checkout</text>

        {/* Selected: a hand-started session in its own worktree */}
        <rect x="30" y="192" width="262" height="38" rx="6" fill="#e07040" fillOpacity="0.12" stroke="#e07040" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="30" y="192" width="3" height="38" rx="1.5" fill="#e07040" />
        <circle cx="46" cy="205" r="4" fill="#e07040" className="gui-run-dot" />
        <text x="58" y="209" fontSize="11" fill="#fafafa" fontWeight="600">Fix flaky retry loop</text>
        <text x="58" y="223" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#f0a070">⎇ watchfire/43-fix-flaky-retry · slot 2</text>

        <text x="38" y="252" fontSize="9" fill="#71717a" letterSpacing="1.4">AUTOMATED</text>

        <circle cx="46" cy="270" r="4" fill="#e07040" className="gui-run-dot gui-run-dot-b" />
        <text x="58" y="274" fontSize="11" fill="#d4d4d8">#0042 Search index</text>
        <text x="286" y="274" fontSize="9" fill="#52525b" textAnchor="end">slot 3</text>

        {/* Finished work waiting for a finish action */}
        <circle cx="46" cy="296" r="4" fill="#e29020" />
        <text x="58" y="300" fontSize="11" fill="#d4d4d8">#0041 Dark mode</text>
        <rect x="236" y="287" width="50" height="18" rx="9" fill="#e29020" fillOpacity="0.18" stroke="#e29020" strokeOpacity="0.5" strokeWidth="1" />
        <text x="261" y="299.5" fontSize="9" fill="#e29020" fontWeight="600" textAnchor="middle">Finish…</text>

        <text x="38" y="328" fontSize="9" fill="#71717a" letterSpacing="1.4">HISTORY</text>

        <text x="42" y="350" fontSize="10" fill="#52525b">✓</text>
        <text x="58" y="350" fontSize="11" fill="#71717a">Chat (resumed)</text>
        <rect x="236" y="338" width="50" height="18" rx="9" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="261" y="350.5" fontSize="9" fill="#a1a1aa" textAnchor="middle">Resume</text>

        <text x="42" y="376" fontSize="10" fill="#52525b">✓</text>
        <text x="58" y="376" fontSize="11" fill="#71717a">#0040 OG images</text>
        <text x="286" y="376" fontSize="9" fill="#52525b" textAnchor="end">1d ago</text>
      </g>

      {/* ── The selected session's terminal (right) ── */}
      <g fontFamily="Outfit, system-ui, sans-serif">
        <text x="318" y="164" fontSize="12" fill="#fafafa" fontWeight="600">Fix flaky retry loop</text>
        <text x="318" y="179" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#71717a">Claude Code · watchfire/43-fix-flaky-retry</text>

        <rect x="650" y="152" width="46" height="22" rx="6" fill="none" stroke="#2d3140" strokeWidth="1" />
        <text x="673" y="167" fontSize="10" fill="#a1a1aa" textAnchor="middle">Stop</text>
        <rect x="704" y="152" width="58" height="22" rx="6" fill="none" stroke="#e07040" strokeOpacity="0.5" strokeWidth="1" />
        <text x="733" y="167" fontSize="10" fill="#f0a070" textAnchor="middle">Finish…</text>

        <rect x="318" y="190" width="444" height="200" rx="8" fill="#0f1115" stroke="#2d3140" strokeWidth="1" />
        <text x="332" y="212" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#e07040">&gt; <tspan fill="#d4d4d8">the retry test fails one run in five</tspan></text>

        <rect x="332" y="228" width="250" height="3" rx="1.5" fill="#a1a1aa" />
        <rect x="332" y="240" width="262" height="3" rx="1.5" fill="#71717a" />
        <rect x="332" y="252" width="180" height="3" rx="1.5" fill="#a1a1aa" />

        <text x="332" y="276" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#71717a">Read ×2 · Edit · Bash</text>

        <rect x="332" y="290" width="120" height="3" rx="1.5" fill="#22c55e" />
        <rect x="458" y="290" width="130" height="3" rx="1.5" fill="#71717a" />
        <rect x="332" y="302" width="250" height="3" rx="1.5" fill="#a1a1aa" />
        <rect x="332" y="314" width="140" height="3" rx="1.5" fill="#f0a070" />

        <rect x="332" y="334" width="6" height="3" rx="1.5" fill="#e07040" />
        <rect x="344" y="331" width="8" height="9" rx="1" fill="#e07040" className="gui-caret" />

        {/* Finish menu — what happens to the branch */}
        <rect x="610" y="204" width="138" height="112" rx="8" fill="#1a1d24" stroke="#2d3140" strokeWidth="1" />
        <text x="624" y="222" fontSize="8.5" fill="#71717a" letterSpacing="1.2">FINISH</text>
        <rect x="616" y="229" width="126" height="18" rx="4" fill="#e07040" fillOpacity="0.16" />
        <text x="626" y="241.5" fontSize="10" fill="#f0a070">Open pull request</text>
        <text x="626" y="260" fontSize="10" fill="#a1a1aa">Push</text>
        <text x="626" y="276" fontSize="10" fill="#a1a1aa">Merge</text>
        <text x="626" y="292" fontSize="10" fill="#a1a1aa">Keep branch</text>
        <text x="626" y="308" fontSize="10" fill="#71717a">Discard</text>
      </g>

      {/* Integrated terminal footer */}
      <line x1="20" y1="404" x2="780" y2="404" stroke="#2d3140" strokeWidth="0.5" />
      <rect x="24" y="404" width="752" height="34" fill="#0f1115" />
      <g fontFamily="JetBrains Mono, monospace">
        <text x="38" y="426" fontSize="11" fill="#71717a">⌃</text>
        <text x="52" y="426" fontSize="11" fill="#a1a1aa">Terminal</text>
        <text x="762" y="426" fontSize="10" fill="#52525b" textAnchor="end">⌘`</text>
      </g>
      <style>{`
        .gui-caret { animation: gui-caret-blink 1.1s steps(2) infinite; }
        .gui-run-dot { animation: gui-run-dot 2.4s ease-in-out infinite; }
        .gui-run-dot-b { animation-delay: -1.2s; }
        @keyframes gui-caret-blink { 50% { opacity: 0.25; } }
        @keyframes gui-run-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }
        @media (prefers-reduced-motion: reduce) {
          .gui-caret, .gui-run-dot { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
