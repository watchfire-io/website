// Refreshes lib/dogfood-data.json, the numbers behind /built-with-watchfire
// and /embed/stats. The task files live in .watchfire/, which is gitignored,
// so Vercel never sees them: run this locally and commit the result.
//
//   node scripts/dogfood-snapshot.mjs

import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const TASKS_DIR = ".watchfire/tasks";
// Tasks that shipped nothing: 181 only ran some checks.
const SKIP = new Set([181]);

function field(source, key) {
  const raw = new RegExp(`^${key}:[ \\t]*(.*)$`, "m").exec(source)?.[1].trim() ?? "";
  if (raw.startsWith("'")) return raw.slice(1, -1).replaceAll("''", "'");
  if (raw.startsWith('"')) return JSON.parse(raw);
  return raw;
}

const shipped = readdirSync(TASKS_DIR)
  .filter((name) => /^\d{4}\.yaml$/.test(name))
  .map((name) => readFileSync(`${TASKS_DIR}/${name}`, "utf8"))
  .filter((s) => field(s, "status") === "done" && field(s, "success") === "true")
  .map((s) => ({
    taskNumber: Number(field(s, "task_number")),
    title: field(s, "title"),
    createdAt: field(s, "created_at"),
  }))
  .filter((t) => !SKIP.has(t.taskNumber));

// Early tasks carry Go's zero date instead of a real one.
const dated = shipped
  .filter((t) => t.createdAt && !t.createdAt.startsWith("0001-"))
  .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt) || b.taskNumber - a.taskNumber);

const byDay = {};
for (const t of dated) {
  const day = t.createdAt.slice(0, 10);
  byDay[day] = (byDay[day] ?? 0) + 1;
}

const data = {
  takenOn: new Date().toISOString().slice(0, 10),
  shippedTasks: shipped.length,
  tasksPerDay: Object.fromEntries(Object.entries(byDay).sort()),
  latestTasks: dated.slice(0, 10),
};
writeFileSync("lib/dogfood-data.json", JSON.stringify(data, null, 2) + "\n");
console.log(`dogfood-snapshot: ${data.shippedTasks} shipped tasks`);
