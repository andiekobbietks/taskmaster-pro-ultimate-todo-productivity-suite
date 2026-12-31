/**
 * sync-hackathons.mjs — run the same durable source orchestration used by
 * the hourly Worker cron.
 *
 * Usage:
 *   node scripts/sync-hackathons.mjs --api http://localhost:8787
 *
 * The server owns source selection, pagination, locking, health history and
 * partial-failure reporting. This CLI is intentionally a thin client.
 */

async function sync(apiBase, token) {
  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  if (token) headers.Authorization = "Bearer " + token;
  const response = await fetch(apiBase.replace(/\/$/, "") + "/api/opportunities/sync", {
    method: "POST",
    headers,
    body: "{}",
  });
  const text = await response.text();
  let body;
  try { body = JSON.parse(text); } catch { body = { raw: text }; }
  console.log(JSON.stringify(body, null, 2));
  if (!response.ok && response.status !== 207) {
    throw new Error("Opportunity sync failed with HTTP " + response.status);
  }
  if (body?.ok === false) {
    throw new Error("Opportunity sync completed with degraded sources; inspect /api/opportunities/sources");
  }
  return body;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const apiIdx = args.indexOf("--api");
  const apiBase = apiIdx >= 0 ? args[apiIdx + 1] : "http://localhost:8787";
  const tokenIdx = args.indexOf("--token");
  const token = tokenIdx >= 0 ? args[tokenIdx + 1] : process.env.API_TOKEN || "";
  sync(apiBase, token).catch((err) => {
    console.error("Opportunity sync failed:", err);
    process.exit(1);
  });
}
