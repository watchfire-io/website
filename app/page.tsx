import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import DownloadInstall from "@/components/DownloadInstall";
import GitHubStars from "@/components/GitHubStars";
import AgentBackends from "@/components/AgentBackends";
import RecentBlogPosts from "@/components/RecentBlogPosts";
import FAQ from "@/components/FAQ";
import FAQJsonLd from "@/components/FAQJsonLd";
import FinalCTAServer from "@/components/FinalCTAServer";
import ScrollReveal from "@/components/ScrollReveal";
import MissionControlDemo from "@/components/landing/MissionControlDemo";
import { Acts, Extras, Problem, Surfaces } from "@/components/landing/Sections";
import SignupCTA from "@/components/SignupCTA";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteDescription } from "@/lib/site";

export const metadata: Metadata = {
  description: siteDescription,
};

const divider = (
  <div className="h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent opacity-70 dark:via-zinc-800" />
);

const backends = [
  "Claude Code",
  "Codex",
  "opencode",
  "Gemini CLI",
  "Copilot CLI",
  "Cursor",
];

export default async function Home() {
  return (
    <>
    <Header />
    <main id="main-content" className="pt-16">
    {/* Hero */}
    <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <div
        className="glow-blob glow-blob-fire pointer-events-none -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 18%, rgba(224,112,64,0.14) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="hero-entrance relative mx-auto max-w-6xl text-center">
        <div className="flex flex-wrap justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-fire-500/30 bg-fire-500/10 px-3 py-1 text-xs font-medium text-fire-600 shadow-[0_0_20px_rgba(224,112,64,0.15)] backdrop-blur-sm dark:border-fire-400/40 dark:bg-fire-400/10 dark:text-fire-300 sm:text-sm">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-fire-500/60 motion-reduce:animate-none dark:bg-fire-400/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-fire-500 dark:bg-fire-400" />
            </span>
            v11.0.0 — Hearth
          </span>
          <Link
            href="/blog/2026-12-05-hearth-11-0-many-agents-one-fire"
            className="group inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 backdrop-blur-sm transition-colors hover:border-fire-500/50 hover:text-fire-600 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-fire-400/50 dark:hover:text-fire-300 sm:text-sm"
          >
            New: several agents, side by side
            <svg className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
          </Link>
        </div>

        <h1 className="mx-auto mt-7 max-w-5xl text-[2.6rem] font-bold leading-[1.02] tracking-tight text-zinc-900 dark:text-white sm:text-7xl lg:text-[5.5rem]">
          Mission control for{" "}
          <span className="bg-gradient-to-r from-fire-400 via-fire-500 to-ember-500 bg-clip-text pb-2 text-transparent sm:block">
            your coding agents.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-xl">
          Stop babysitting terminal tabs. Run your agents side by side, step in
          the moment one needs you, and land every piece of work as a pull
          request&nbsp;&mdash; from the app, the terminal, or your phone.
        </p>

        <div className="mt-8 flex flex-col items-center">
          <Suspense>
            <DownloadInstall />
          </Suspense>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
          <Link
            href="/docs/quickstart"
            className="group inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-fire-600 dark:text-zinc-300 dark:hover:text-fire-300"
          >
            Quickstart
            <svg className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
          </Link>
          <Link
            href="/tour"
            className="group inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-fire-600 dark:text-zinc-300 dark:hover:text-fire-300"
          >
            Take the tour
            <svg className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
          </Link>
          <Suspense
            fallback={
              <a
                href="https://github.com/watchfire-io/watchfire"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-white/70 px-5 py-2.5 text-sm font-medium text-zinc-700 shadow-sm backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-300"
              >
                Star on GitHub
              </a>
            }
          >
            <GitHubStars />
          </Suspense>
        </div>

        <div className="mt-14 sm:mt-20">
          <MissionControlDemo />
        </div>

        <div className="mt-14 sm:mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Bring the agents you already use
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-base font-medium text-zinc-500 dark:text-zinc-400 sm:text-lg">
            {backends.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-zinc-500">
            Free and open source. Runs on your machine.
          </p>
        </div>
      </div>
    </section>

    {divider}

    <ScrollReveal staggerChildren>
      <Problem />
    </ScrollReveal>

    <Acts />

    <Surfaces />

    <ScrollReveal staggerChildren>
      <Extras />
    </ScrollReveal>

    {divider}

    <ScrollReveal staggerChildren>
      <AgentBackends />
    </ScrollReveal>

    {divider}

    <FAQJsonLd />
    <ScrollReveal>
      <FAQ />
    </ScrollReveal>

    {divider}

    <ScrollReveal>
      <RecentBlogPosts />
    </ScrollReveal>

    {divider}

    <ScrollReveal>
      <FinalCTAServer />
    </ScrollReveal>

    {divider}

    <ScrollReveal>
      <SignupCTA />
    </ScrollReveal>
    </main>
    <Footer />
    </>
  );
}
