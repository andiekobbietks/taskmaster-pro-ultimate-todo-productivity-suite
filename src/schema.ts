/**
 * The database schema, in one place.
 *
 * It used to be written out three times: in the Durable Object's initDb,
 * in the route test suite and in the API test suite. They drifted - the
 * capture_jobs table existed in the app and in neither test - so the
 * statements live here and everyone runs the same list.
 *
 * The statements are plain SQL, so the same list works against the Durable
 * Object's storage and against a node:sqlite database.
 */
export const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS lists (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    color TEXT NOT NULL,
    icon TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
    )`,
  `CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT DEFAULT '',
    completed INTEGER DEFAULT 0,
    priority TEXT DEFAULT 'medium',
    due_date TEXT DEFAULT NULL,
    list_id TEXT DEFAULT 'inbox',
    tags TEXT DEFAULT '[]',
    is_pinned INTEGER DEFAULT 0,
    estimated_pomodoros INTEGER DEFAULT 1,
    pomodoro_count INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL,
    completed_at INTEGER DEFAULT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS hackathons (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    platform TEXT DEFAULT 'manual',
    url TEXT DEFAULT '',
    description TEXT DEFAULT '',
    prize TEXT DEFAULT '',
    start_date TEXT DEFAULT NULL,
    end_date TEXT DEFAULT NULL,
    registration_deadline TEXT DEFAULT NULL,
    submission_deadline TEXT DEFAULT NULL,
    eligibility_json TEXT DEFAULT '{}',
    status TEXT DEFAULT 'open',
    notes TEXT DEFAULT '',
    displayed_location TEXT DEFAULT '',
    prizes_counts TEXT DEFAULT '',
    time_left_to_submission INTEGER DEFAULT NULL,
    featured INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS hackathon_profile (
    id TEXT PRIMARY KEY,
    profile_json TEXT NOT NULL,
    updated_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS attachments (
    id TEXT PRIMARY KEY,
    ticket_id TEXT NOT NULL,
    filename TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    data BLOB NOT NULL,
    size INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    deleted_at INTEGER DEFAULT NULL,
    purge_at INTEGER DEFAULT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS archive_sources (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    api_key TEXT DEFAULT NULL,
    enabled INTEGER DEFAULT 1,
    base_url TEXT DEFAULT '',
    created_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS capacity (
    day_of_week INTEGER PRIMARY KEY,
    hours_available REAL NOT NULL DEFAULT 0,
    notes TEXT DEFAULT ''
    )`,
  `CREATE TABLE IF NOT EXISTS inbox (
    id TEXT PRIMARY KEY,
    sender TEXT NOT NULL,
    subject TEXT NOT NULL,
    received_at INTEGER NOT NULL,
    body_preview TEXT DEFAULT '',
    body_html TEXT DEFAULT '',
    has_attachments INTEGER DEFAULT 0,
    attachment_names TEXT DEFAULT '[]',
    is_platform INTEGER DEFAULT 0,
    platform TEXT DEFAULT NULL,
    ticket_id TEXT DEFAULT NULL,
    read INTEGER DEFAULT 0,
    processed INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL,
    match_confidence REAL DEFAULT 0,
    match_method TEXT DEFAULT 'none'
    )`,
  `CREATE TABLE IF NOT EXISTS capture_jobs (
    id TEXT PRIMARY KEY,
    source_url TEXT NOT NULL,
    name TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'queued',
    wacz_size INTEGER DEFAULT 0,
    extracted_json TEXT DEFAULT '{}',
    error TEXT DEFAULT '',
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS push_subscriptions (
    endpoint TEXT PRIMARY KEY,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    user_agent TEXT DEFAULT '',
    created_at INTEGER NOT NULL,
    last_ok INTEGER DEFAULT NULL,
    last_error TEXT DEFAULT '',
    failures INTEGER DEFAULT 0
    )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    ip TEXT PRIMARY KEY,
    count INTEGER DEFAULT 0,
    window_start INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS email_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    address TEXT NOT NULL UNIQUE,
    name TEXT DEFAULT '',
    active INTEGER DEFAULT 1,
    created_at INTEGER NOT NULL,
    last_sent INTEGER DEFAULT NULL,
    last_error TEXT DEFAULT ''
    )`,
  `CREATE TABLE IF NOT EXISTS email_deliveries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    address TEXT NOT NULL,
    subject TEXT NOT NULL,
    status TEXT NOT NULL,
    message_id TEXT DEFAULT NULL,
    error TEXT DEFAULT NULL,
    created_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS checkpoints (
    id TEXT PRIMARY KEY,
    tag TEXT NOT NULL,
    label TEXT DEFAULT '',
    kind TEXT DEFAULT 'manual',
    created_at INTEGER NOT NULL,
    payload TEXT NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS diagnostics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    level TEXT NOT NULL,
    source TEXT NOT NULL,
    message TEXT NOT NULL,
    payload TEXT DEFAULT '{}'
    )`,
  `CREATE TABLE IF NOT EXISTS source_sync_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL,
    status TEXT NOT NULL,
    fetched INTEGER NOT NULL DEFAULT 0,
    imported INTEGER NOT NULL DEFAULT 0,
    updated INTEGER NOT NULL DEFAULT 0,
    started_at INTEGER NOT NULL,
    finished_at INTEGER NOT NULL,
    error TEXT DEFAULT '',
    details_json TEXT DEFAULT '{}'
    )`,
  `CREATE INDEX IF NOT EXISTS idx_source_sync_runs_source_finished
    ON source_sync_runs(source, finished_at DESC)`,
  `CREATE TABLE IF NOT EXISTS opportunity_sync_locks (
    lock_id TEXT PRIMARY KEY,
    locked_at INTEGER NOT NULL
    )`,
  `CREATE TABLE IF NOT EXISTS audit_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts INTEGER NOT NULL,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    resource TEXT NOT NULL,
    resource_id TEXT DEFAULT '',
    details TEXT DEFAULT '{}',
    ip TEXT DEFAULT ''
    )`,
];

/**
 * Create every table that is not there yet.
 *
 * @param exec - Something with an exec(sql) method: the Durable Object's
 *   storage.sql, or a node:sqlite database.
 */
export function createSchema(exec: any): void {
  for (const statement of SCHEMA) {
    exec.exec(statement);
  }
  // Migrations for databases that predate a column. ALTER TABLE fails when
  // the column exists, and failing here would take the whole DO down, so
  // each one is tried and ignored in turn.
  for (const statement of MIGRATIONS) {
    try {
      exec.exec(statement);
    } catch {
      // Column already there.
    }
  }
}

const MIGRATIONS: string[] = [
  `ALTER TABLE attachments ADD COLUMN deleted_at INTEGER DEFAULT NULL`,
  `ALTER TABLE attachments ADD COLUMN purge_at INTEGER DEFAULT NULL`,
  `ALTER TABLE hackathons ADD COLUMN displayed_location TEXT DEFAULT ''`,
  `ALTER TABLE hackathons ADD COLUMN prizes_counts TEXT DEFAULT ''`,
  `ALTER TABLE hackathons ADD COLUMN time_left_to_submission INTEGER DEFAULT NULL`,
  `ALTER TABLE hackathons ADD COLUMN featured INTEGER DEFAULT 0`,
];
