# Peti

Backup untuk agent, melalui MCP. Fail naik ke R2, snapshot bertarikh luput, restore disahkan SHA-256.

Live: `https://peti.sanasini.link` · Worker: `peti-mcp.sicksand.workers.dev` · Bucket `peti-blobs` · D1 `peti-db`

## Pasang (MCP)

```json
{
  "mcpServers": {
    "peti": {
      "type": "http",
      "url": "https://peti.sanasini.link/mcp",
      "headers": { "Authorization": "Bearer pt_..." }
    }
  }
}
```

Token dicipta di sisi admin (belum ada signup awam):

```bash
curl -X POST https://peti.sanasini.link/v1/admin/account \
  -H "x-admin-key: $ADMIN_KEY" -H 'content-type: application/json' \
  -d '{"name":"agent-shafiq","label":"claude-code"}'
```

## Tool MCP

| Tool | Guna |
|---|---|
| `backup_put` | simpan satu fail (`content_base64` atau `url`), pulang sha256 |
| `backup_snapshot` | kunci senarai `{path, sha}` jadi snapshot |
| `backup_list` | senarai snapshot / blob |
| `backup_restore` | manifest + URL turun bertandatangan 15 minit, hash disemak masa pull |
| `backup_delete` | padam snapshot (blob hilang bila tiada rujukan) |
| `backup_usage` | kuota dan penggunaan |

## CLI (dogfood)

```bash
export PETI_URL=https://peti.sanasini.link
printf '{"token":"pt_..."}' > ~/.peti/config.json && chmod 600 ~/.peti/config.json
node cli/peti.mjs push /root/projek /root/log
node cli/peti.mjs list
node cli/peti.mjs pull <snapshot_id> /tmp/restore   # hash disemak setiap part
node cli/peti.mjs usage
```

Fail >18 MB dipecah automatik; isi sama tak dimuat naik dua kali (dedupe SHA-256).

## Had semasa (free)

1 GB · 25 MB/objek (CLI chunk melepasi ini) · versi 7 hari · 1 token.

## Operasi

```bash
# deploy
set -a; . /root/.cf_kopi_env; set +a; cd /root/peti && npx wrangler deploy
# GC manual (cron 03:17 UTC juga jalan)
curl -X POST https://peti.sanasini.link/v1/admin/gc -H "x-admin-key: $ADMIN_KEY"
# statistik
curl https://peti.sanasini.link/v1/admin/stats -H "x-admin-key: $ADMIN_KEY"
```

Rahsia: `/root/peti/.admin_key` (0600). Token ujian: `/root/peti/.test_token`.

## Nota nginx

Vhost `peti.sanasini.link` wajib `proxy_buffering off;` + `proxy_request_buffering off;`.
Tanpa buffering off, client `fetch` (node) putus socket pada respons ~18 MB walaupun curl boleh.

Signup awam: `POST /v1/signup` {name, email?} → token sekali papar (had 3 akaun/IP/hari). Halaman harga di `/`.

## i18n + legal

`/` = BM, `/en` = EN. Legal: `/privacy|terms|refunds|cookies|delete` dan `/en/...`. `hreflang` dua hala + canonical.
Padam akaun: `POST /v1/account/delete` (bearer) — uji: 2 blob hilang, baris akaun/token/blob dipadam.

## Belum ada

x402/Stripe/FPX, auto-tier IA selepas 30 hari, WORM lock, status page, `peti export`, emel token.
