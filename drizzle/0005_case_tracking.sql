ALTER TABLE inquiries ADD COLUMN tracking_hash TEXT;
ALTER TABLE inquiries ADD COLUMN case_status TEXT NOT NULL DEFAULT 'received';
ALTER TABLE inquiries ADD COLUMN case_updated TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS inquiries_tracking_hash ON inquiries(tracking_hash);
CREATE TABLE IF NOT EXISTS wa_delivery_receipts (
  event_hash TEXT PRIMARY KEY,
  seen_ms INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS wa_delivery_receipts_seen ON wa_delivery_receipts(seen_ms);
