// Numbers for /built-with-watchfire and /embed/stats.
//
// They come from lib/dogfood-data.json, a committed snapshot of this project's
// own task files. The files themselves are gitignored, so a Vercel build cannot
// read them. Refresh with `node scripts/dogfood-snapshot.mjs`.

import data from "./dogfood-data.json";

export type DogfoodTask = {
  taskNumber: number;
  title: string;
  createdAt: string;
};

export type DogfoodWeek = {
  // ISO date (UTC) of the Monday that starts this week, e.g. "2026-05-18".
  weekStart: string;
  // Short label for the chart axis (e.g. "05/18").
  label: string;
  count: number;
};

export type DogfoodSummary = {
  takenOn: string;
  successfulTasks: number;
  firstTaskDate: string | null;
  latestTaskDate: string | null;
  latestTasks: DogfoodTask[];
  // The first CHART_WEEKS weeks of the project.
  tasksPerWeek: DogfoodWeek[];
};

const CHART_WEEKS = 13;
const DAY_MS = 24 * 60 * 60 * 1000;

// Return the UTC time of the Monday that starts the week containing `day`.
function mondayOf(day: string): number {
  const t = Date.parse(day);
  return t - ((new Date(t).getUTCDay() + 6) % 7) * DAY_MS;
}

export function getDogfoodSummary(): DogfoodSummary {
  const days = Object.entries(data.tasksPerDay as Record<string, number>);
  const firstTaskDate = days[0]?.[0] ?? null;
  const tasksPerWeek: DogfoodWeek[] = [];

  if (firstTaskDate) {
    const start = mondayOf(firstTaskDate);
    for (let i = 0; i < CHART_WEEKS; i++) {
      const weekStart = new Date(start + i * 7 * DAY_MS).toISOString().slice(0, 10);
      tasksPerWeek.push({
        weekStart,
        label: weekStart.slice(5).replace("-", "/"),
        count: 0,
      });
    }
    for (const [day, count] of days) {
      const week = tasksPerWeek[(mondayOf(day) - start) / (7 * DAY_MS)];
      if (week) week.count += count;
    }
  }

  return {
    takenOn: data.takenOn,
    successfulTasks: data.shippedTasks,
    firstTaskDate,
    latestTaskDate: data.latestTasks[0]?.createdAt ?? null,
    latestTasks: data.latestTasks,
    tasksPerWeek,
  };
}

// Small inline helper — "today", "yesterday", "N days ago", "N weeks ago".
export function relativeFromIso(iso: string | null, now: Date = new Date()): string {
  if (!iso) return "";
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const startToday = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
  );
  const startThat = (() => {
    const d = new Date(t);
    return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
  })();
  const diffDays = Math.floor((startToday - startThat) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 14) return "1 week ago";
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 60) return "1 month ago";
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}

export function daysBetween(fromIso: string | null, to: Date = new Date()): number {
  if (!fromIso) return 0;
  const t = Date.parse(fromIso);
  if (!Number.isFinite(t)) return 0;
  const diff = to.getTime() - t;
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

export function truncate(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}
