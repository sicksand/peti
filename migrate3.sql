CREATE TABLE IF NOT EXISTS agents (
  id TEXT PRIMARY KEY,
  account_id TEXT NOT NULL,
  name TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  last_seen INTEGER,
  revoked INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_agents_account ON agents(account_id);
ALTER TABLE snapshots ADD COLUMN agent_id TEXT;
CREATE TABLE IF NOT EXISTS blob_agents (
  account_id TEXT NOT NULL,
  sha TEXT NOT NULL,
  agent_id TEXT NOT NULL,
  PRIMARY KEY (account_id, sha, agent_id)
);
INSERT OR IGNORE INTO agents (id, account_id, name, token_hash, created_at)
  SELECT lower(hex(randomblob(8))), account_id, 'utama', hash, strftime('%s','now')
  FROM tokens WHERE revoked = 0;
