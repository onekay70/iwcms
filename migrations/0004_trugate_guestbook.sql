CREATE TABLE IF NOT EXISTS trugate_guestbook (
 id TEXT PRIMARY KEY NOT NULL,
 name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 40),
 message TEXT NOT NULL CHECK (length(trim(message)) BETWEEN 1 AND 240),
 status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
 created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
 revision INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS trugate_guestbook_status
 ON trugate_guestbook(status, created_at DESC, id DESC);
