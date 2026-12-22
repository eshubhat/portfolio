
CREATE TABLE IF NOT EXISTS visitors (
    visitor_hash TEXT PRIMARY KEY,
    first_seen_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS daily_visits (
    visitor_hash TEXT NOT NULL,
    visit_date TEXT NOT NULL,
    visited_at INTEGER NOT NULL,

    PRIMARY KEY (visitor_hash, visit_date),

    FOREIGN KEY (visitor_hash)
        REFERENCES visitors(visitor_hash)
);

CREATE INDEX IF NOT EXISTS idx_daily_visits_date
ON daily_visits(visit_date);
