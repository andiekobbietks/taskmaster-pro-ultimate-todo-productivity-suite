import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { Hono } from "hono";
import { SCHEMA } from "../src/schema.ts";
import { makeSql } from "./do-sql.mjs";
import { registerOpportunitySyncRoutes } from "../src/opportunity-sync-routes.ts";
import { evaluateEligibility } from "../src/hackathons.ts";
import { ingestDevpost } from "../src/devpost.ts";
import { DEFAULT_PROFILE } from "../src/profile.ts";

const db = new DatabaseSync(":memory:");
for (const statement of SCHEMA) db.exec(statement);
const sql = makeSql(db);
let clock = Date.UTC(2027, 0, 3);
const seasons = [];
const app = new Hono();
registerOpportunitySyncRoutes(app, sql, {
  now: () => clock++,
  devpost: async (_sql, opts) => {
    assert.equal(opts.pages, 8);
    return { fetched: 41, imported: 4, updated: 37, endpoint_ok: true };
  },
  mlh: async (_sql, opts) => {
    seasons.push(opts.season);
    return { fetched: 3, imported: 1, updated: 2, endpoint_ok: true, problems: [] };
  },
});

const sync = await app.request("/api/opportunities/sync", { method: "POST" });
assert.equal(sync.status, 200);
const body = await sync.json();
assert.equal(body.ok, true);
assert.equal(body.results.length, 3);
assert.deepEqual(seasons, ["2027", "2028"]);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM source_sync_runs").get().n, 3);

const health = await app.request("/api/opportunities/sources");
assert.equal(health.status, 200);
const healthBody = await health.json();
assert.equal(healthBody.runs.length, 3);
assert.equal(healthBody.sources.find((s) => s.id === "hackerearth").mode, "manual");

db.prepare("INSERT INTO opportunity_sync_locks (lock_id, locked_at) VALUES ('global', ?)").run(clock);
const locked = await app.request("/api/opportunities/sync", { method: "POST" });
assert.equal(locked.status, 409);
db.prepare("DELETE FROM opportunity_sync_locks WHERE lock_id = 'global'").run();

const degradedApp = new Hono();
registerOpportunitySyncRoutes(degradedApp, sql, {
  now: () => clock++,
  devpost: async () => ({ fetched: 0, imported: 0, updated: 0, endpoint_ok: false, problem: "upstream changed" }),
  mlh: async () => { throw new Error("upstream unavailable"); },
});
const degraded = await degradedApp.request("/api/opportunities/sync", { method: "POST" });
assert.equal(degraded.status, 207);
const degradedBody = await degraded.json();
assert.equal(degradedBody.ok, false);
assert.equal(degradedBody.results[0].status, "degraded");
assert.equal(degradedBody.results[1].status, "failed");
assert.equal(degradedBody.results[2].status, "failed");
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM opportunity_sync_locks").get().n, 0);

const unrestricted = evaluateEligibility(
  { eligibility_type: "unrestricted", regions: ["Global"] }, DEFAULT_PROFILE
);
assert.equal(unrestricted.eligible, true);
assert.equal(unrestricted.status, "eligible");

const inviteOnly = evaluateEligibility(
  { eligibility_type: "invite_only", regions: ["Global"] }, DEFAULT_PROFILE
);
assert.equal(inviteOnly.eligible, false);
assert.equal(inviteOnly.status, "needs_review");
assert.equal(inviteOnly.review_required, true);

const unclassified = evaluateEligibility({}, DEFAULT_PROFILE);
assert.equal(unclassified.eligible, false);
assert.equal(unclassified.status, "needs_review");

const restricted = evaluateEligibility(
  { eligibility_type: "citizenship", citizenships: ["US"] }, DEFAULT_PROFILE
);
assert.equal(restricted.eligible, false);
assert.equal(restricted.status, "ineligible");

const conflictingGlobal = evaluateEligibility(
  { eligibility_type: "citizenship", citizenships: ["US"], regions: ["Global"] },
  DEFAULT_PROFILE
);
assert.equal(conflictingGlobal.eligible, false);
assert.equal(conflictingGlobal.status, "ineligible");

const incompleteRestriction = evaluateEligibility(
  { eligibility_type: "citizenship", regions: ["Global"] },
  DEFAULT_PROFILE
);
assert.equal(incompleteRestriction.eligible, false);
assert.equal(incompleteRestriction.status, "needs_review");


const staleId = "hack-devpost-stale";
sql.exec(
  `INSERT INTO hackathons
    (id, name, platform, url, eligibility_json, status, notes, created_at, updated_at)
   VALUES (?, ?, 'devpost', ?, '{}', 'open', ?, ?, ?)`,
  staleId, "Stale opportunity", "https://devpost.com/hackathons/stale",
  JSON.stringify({ source: "devpost-api" }), clock, clock
).toArray();
const currentItem = {
  id: 991234,
  title: "Current opportunity",
  url: "https://devpost.com/hackathons/current-opportunity",
  open_state: "open",
  prize_amount: "$1,000",
  displayed_location: { location: "Online" },
  prizes_counts: "$1,000",
  time_left_to_submission: 72,
  featured: false,
  themes: [],
  registrations_count: 10,
  organization_name: "Test sponsor",
  invite_only: false,
  eligibility_requirement_invite_only_description: "",
  winners_announced: false,
  submission_period_dates: "Jan 05 - Jan 20, 2027",
};
let page = 0;
const devpostResult = await ingestDevpost(sql, {
  pages: 2,
  fetchImpl: async () => {
    page++;
    return new Response(JSON.stringify({ hackathons: page === 1 ? [currentItem] : [] }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});
assert.equal(devpostResult.endpoint_ok, true);
assert.equal(devpostResult.imported, 1);
assert.equal(devpostResult.reconciled_closed, 1);
assert.equal(sql.exec("SELECT status FROM hackathons WHERE id = ?", staleId).one().status, "closed");
assert.equal(sql.exec("SELECT status FROM hackathons WHERE id = ?", "hack-devpost-991234").one().status, "open");

const emptyStaleId = "hack-devpost-empty-snapshot";
sql.exec(
  `INSERT INTO hackathons
    (id, name, platform, url, eligibility_json, status, notes, created_at, updated_at)
   VALUES (?, ?, 'devpost', ?, '{}', 'open', ?, ?, ?)`,
  emptyStaleId, "Keep on empty snapshot", "https://devpost.com/hackathons/keep",
  JSON.stringify({ source: "devpost-api" }), clock, clock
).toArray();
const emptyResult = await ingestDevpost(sql, {
  pages: 2,
  fetchImpl: async () => new Response(JSON.stringify({ hackathons: [] }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  }),
});
assert.equal(emptyResult.endpoint_ok, true);
assert.equal(emptyResult.reconciled_closed, 0);
assert.equal(sql.exec("SELECT status FROM hackathons WHERE id = ?", emptyStaleId).one().status, "open");

console.log("Opportunity sync and eligibility stability checks passed.");
