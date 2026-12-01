CREATE TABLE guard (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until_ms INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE auth (id INTEGER PRIMARY KEY, seed TEXT, active INTEGER DEFAULT 0, hash TEXT, salt TEXT, last_step INTEGER DEFAULT -1);
