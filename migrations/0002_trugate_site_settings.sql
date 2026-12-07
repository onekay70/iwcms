CREATE TABLE IF NOT EXISTS trugate_site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  ss INTEGER NOT NULL CHECK (ss IN (0, 1)),
  idle INTEGER NOT NULL CHECK (idle BETWEEN 3 AND 3600),
  type TEXT NOT NULL CHECK (type IN ('stars', 'logo', 'clock'))
);
