/**
 * Opportunity source orchestration.
 *
 * This is the single entry point used by both the hourly Worker cron and
 * an authenticated manual sync. Each source run is recorded independently:
 * a failure in one upstream must not hide successful imports from another.
 */
import { Hono } from "hono";
import { ingestDevpost } from "./devpost.ts";
import { ingestMlh } from "./mlh.ts";

type SyncResult = {
  fetched?: number;
  imported?: number;
  updated?: number;
  endpoint_ok?: boolean;
  problems?: string[];
  problem?: string;
};

type SyncDependencies = {
  devpost: (sql: any, opts: any) => Promise<SyncResult>;
  mlh: (sql: any, opts: any) => Promise<SyncResult>;
  now: () => number;
};

const defaults: SyncDependencies = {
  devpost: ingestDevpost,
  mlh: ingestMlh,
  now: () => Date.now(),
};

function recordRun(sql: any, source: string, startedAt: number, finishedAt: number, result: SyncResult | null, error = "") {
  const status = error ? "failed" : result?.endpoint_ok === false ? "degraded" : "ok";
  const details = result ? JSON.stringify(result) : "{}";
  sql.exec(
    `INSERT INTO source_sync_runs
      (source, status, fetched, imported, updated, started_at, finished_at, error, details_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    source, status, Number(result?.fetched || 0), Number(result?.imported || 0),
    Number(result?.updated || 0), startedAt, finishedAt,
    error || (result?.endpoint_ok === false
      ? String(result.problem || result.problems?.join("; ") || "Upstream source did not complete")
      : ""), details
  ).toArray();
  return { source, status, fetched: Number(result?.fetched || 0),
    imported: Number(result?.imported || 0), updated: Number(result?.updated || 0),
    error: error || (result?.endpoint_ok === false
      ? String(result.problem || result.problems?.join("; ") || "Upstream source did not complete")
      : "") };
}

export function registerOpportunitySyncRoutes(
  app: Hono,
  sql: any,
  dependencies: SyncDependencies = defaults,
): void {
  app.get("/api/opportunities/sources", (c) => {
    const runs = sql.exec(
      `SELECT source, status, fetched, imported, updated, started_at, finished_at, error
       FROM source_sync_runs ORDER BY finished_at DESC LIMIT 50`
    ).toArray();
    return c.json({
      sources: [
        { id: "devpost", mode: "automated", cadence: "hourly", caveat: "Uses an undocumented Devpost listing endpoint; upstream changes are recorded as degraded." },
        { id: "mlh", mode: "automated", cadence: "hourly", caveat: "Reads MLH season pages for the current and next calendar year." },
        { id: "aws-builder-center", mode: "manual", cadence: "operator-review", caveat: "Use official AWS Builder Center listings and verify each competition's rules; no stable public feed is configured." },
        { id: "kiro", mode: "devpost-plus-manual", cadence: "hourly-plus-review", caveat: "Kiro-tagged Devpost listings can be discovered through Devpost; standalone Kiro announcements require manual capture." },
        { id: "hackerearth", mode: "manual", cadence: "unsupported", caveat: "No stable public listing feed has been established; not represented as monitored." },
      ],
      runs,
    });
  });

  app.post("/api/opportunities/sync", async (c) => {
    const now = dependencies.now();
    const existingLock = sql.exec(
      "SELECT locked_at FROM opportunity_sync_locks WHERE lock_id = 'global'"
    ).toArray();
    if (existingLock.length && now - Number(existingLock[0].locked_at) < 30 * 60 * 1000) {
      return c.json({ ok: false, status: "already_running", locked_at: existingLock[0].locked_at }, 409);
    }
    sql.exec(
      `INSERT INTO opportunity_sync_locks (lock_id, locked_at) VALUES ('global', ?)
       ON CONFLICT(lock_id) DO UPDATE SET locked_at = excluded.locked_at`, now
    ).toArray();

    const results: any[] = [];
    const run = async (source: string, operation: () => Promise<SyncResult>) => {
      const startedAt = dependencies.now();
      try {
        const result = await operation();
        results.push(recordRun(sql, source, startedAt, dependencies.now(), result));
      } catch (err) {
        results.push(recordRun(sql, source, startedAt, dependencies.now(), null,
          err instanceof Error ? err.message : String(err)));
      }
    };

    try {
      await run("devpost", () => dependencies.devpost(sql, { pages: 8 }));
      const year = new Date(dependencies.now()).getUTCFullYear();
      // Include the next season so late-year discovery does not stop at the
      // current calendar year.
      await run("mlh:" + year, () => dependencies.mlh(sql, { season: String(year) }));
      await run("mlh:" + (year + 1), () => dependencies.mlh(sql, { season: String(year + 1) }));
    } finally {
      sql.exec("DELETE FROM opportunity_sync_locks WHERE lock_id = 'global'").toArray();
    }

    const ok = results.every((item) => item.status === "ok");
    return c.json({ ok, status: ok ? "complete" : "partial", results }, ok ? 200 : 207);
  });
}
