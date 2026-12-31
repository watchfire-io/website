import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { CodeCopyButton } from "@/components/CodeCopyButton";

/** Closing "try it" block for pages that would otherwise end without a way in. */
export default function TryWatchfire({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="try-watchfire"
      className={`print-hide rounded-2xl border border-fire-500/30 bg-gradient-to-br from-fire-500/10 to-ember-500/5 p-6 sm:p-8 ${className}`}
    >
      <h2
        id="try-watchfire"
        className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
      >
        Try it on one small task
      </h2>
      <p className="mt-2 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        Watchfire is free, open source, and runs on your machine with the coding
        agent you already use.
      </p>
      <div className="mt-5">
        <CodeCopyButton
          code="brew install watchfire-io/tap/watchfire"
          language="bash"
          ariaLabel="Copy install command"
        />
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href="/docs/installation"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-br from-fire-500 to-ember-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:from-fire-400 hover:to-ember-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fire-500/60"
        >
          <Download className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          Download for macOS, Linux, or Windows
        </Link>
        <Link
          href="/docs/quickstart"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-fire-600 hover:underline dark:text-fire-400"
        >
          Quickstart
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
}
