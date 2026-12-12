CREATE TABLE IF NOT EXISTS oauth (provider TEXT NOT NULL, provider_id TEXT NOT NULL, account_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (provider, provider_id));
CREATE TABLE IF NOT EXISTS oauth_state (state TEXT PRIMARY KEY, provider TEXT NOT NULL, next TEXT, ts INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS idx_oauth_acct ON oauth(account_id);
