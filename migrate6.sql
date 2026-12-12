ALTER TABLE accounts ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0;
ALTER TABLE accounts ADD COLUMN frozen INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS admin_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT, who TEXT NOT NULL, action TEXT NOT NULL,
  target TEXT, meta TEXT, ts INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS plans (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, price_cents INTEGER NOT NULL,
  period TEXT NOT NULL, quota_bytes INTEGER NOT NULL, retention_days INTEGER NOT NULL,
  max_object_bytes INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 1, sort INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO plans (id,name,price_cents,period,quota_bytes,retention_days,max_object_bytes,active,sort) VALUES
 ('free','Free',0,'-',1073741824,7,26214400,1,0),
 ('y1','Simpan',1500,'tahun',10737418240,365,209715200,1,1),
 ('pro','Pro',4500,'tahun',53687091200,365,2097152000,1,2),
 ('worm','WORM 7 tahun',39900,'sekali',536870912000,2555,2147483648,1,3);
