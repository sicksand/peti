ALTER TABLE accounts ADD COLUMN email_optout INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS emails (
  account_id TEXT NOT NULL, kind TEXT NOT NULL, sent_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, kind)
);
CREATE INDEX IF NOT EXISTS idx_emails_kind ON emails(kind, sent_at);
