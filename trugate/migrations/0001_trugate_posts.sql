CREATE TABLE IF NOT EXISTS trugate_posts (
  id INTEGER PRIMARY KEY,
  legacy_id INTEGER UNIQUE,
  creation_key TEXT UNIQUE,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  tag TEXT NOT NULL,
  img TEXT NOT NULL,
  text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  revision INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX IF NOT EXISTS trugate_posts_public_date
  ON trugate_posts (status, date DESC, id DESC);

CREATE TRIGGER IF NOT EXISTS trugate_posts_capacity
BEFORE INSERT ON trugate_posts
WHEN (SELECT COUNT(*) FROM trugate_posts) >= 500
BEGIN
  SELECT RAISE(ABORT, 'TRUGATE_POST_LIMIT');
END;
