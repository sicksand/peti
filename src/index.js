// Peti — MCP backup for agents. Single-file Worker.
import { landing, doc, SLUGS, payPage } from "./views.js";
import { profilePage } from "./dash.js";
import { adminPage, adminLoginPage } from "./admin2.js";
import { reminders, unsubPage, preview, testSend } from "./mail.js";
import { pairPage, loginPage } from "./auth.js";
import * as oauth from "./oauth.js";
const J = { "content-type": "application/json" };

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: J });
const err = (code, msg, extra = {}) => json({ error: code, message: msg, ...extra }, code === "quota_exceeded" ? 402 : code === "not_found" ? 404 : code === "unauthorized" ? 401 : code === "forbidden" ? 403 : 400);

const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (buf) => hex(await crypto.subtle.digest("SHA-256", buf));
const rand = () => hex(crypto.getRandomValues(new Uint8Array(16)));
const now = () => Math.floor(Date.now() / 1000);
const blobKey = (acct, sha) => `a/${acct}/${sha.slice(0, 2)}/${sha}`;

async function hmac(secret, msg) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg)));
}

async function signUrl(env, acct, sha, ttl = 900) {
  const e = now() + ttl;
  const k = await hmac(env.ADMIN_KEY, `${acct}:${sha}:${e}`);
  return `${env.BASE_URL}/v1/s/${acct}/${sha}?e=${e}&k=${k}`;
}

const b64u = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function pwHash(pw, saltHex) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16))), iterations: 100000 }, key, 256);
  return hex(bits);
}

const cookieOf = (req, name) => (req.headers.get("cookie") || "").split(";").map((c) => c.trim()).find((c) => c.startsWith(name + "="))?.slice(name.length + 1) || null;
const setSessionCookie = (id, max = 2592000) => `peti_s=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${max}`;

async function newSession(env, req, acctId) {
  const id = rand() + rand();
  await env.PETI_DB.prepare("INSERT INTO sessions (id, account_id, created_at, expires_at, ip, ua) VALUES (?,?,?,?,?,?)")
    .bind(await sha256(new TextEncoder().encode(id)), acctId, now(), now() + 2592000, req.headers.get("cf-connecting-ip") || null, (req.headers.get("user-agent") || "").slice(0, 120)).run();
  return id;
}

async function sessionAcct(request, env) {
  const c = cookieOf(request, "peti_s");
  if (!c) return null;
  const h = await sha256(new TextEncoder().encode(c));
  const row = await env.PETI_DB.prepare("SELECT a.* FROM sessions s JOIN accounts a ON a.id = s.account_id WHERE s.id = ? AND s.expires_at > ?").bind(h, now()).first();
  if (!row) return null;
  row.__owner = true;
  return row;
}

async function requireAdmin(request, env) {
  if ((request.headers.get("x-admin-key") || new URL(request.url).searchParams.get("k") || "") === env.ADMIN_KEY) return true;
  const a = await sessionAcct(request, env);
  return !!(a && a.is_admin);
}

const b64 = (s) => btoa(unescape(encodeURIComponent(s)));

const PAIR_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const pairCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8))).map((b) => PAIR_ALPHABET[b % PAIR_ALPHABET.length]).join("");

async function newPair(env, app) {
  const code = pairCode();
  await env.PETI_DB.prepare("INSERT INTO pairs (code, app, created_at, expires_at) VALUES (?,?,?,?)").bind(code, (app || "agent").slice(0, 40), now(), now() + 900).run();
  return { code, url: `${env.BASE_URL}/pair/${code}` };
}

async function unauthorized(env, hint = "token diperlukan") {
  const p = await newPair(env, "mcp");
  return json({ error: "unauthorized", message: hint, pair: p.url, code: p.code, expires_in: 900, next: "buka pautan pair, daftar atau masuk, tekan Sahkan — token keluar di pautan yang sama" }, 401);
}

async function auth(request, env) {
  const h = request.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  if (!token) return null;
  const hash = await sha256(new TextEncoder().encode(token));
  const ag = await env.PETI_DB.prepare(
    `SELECT a.*, g.id AS agent_id, g.name AS agent_name, g.token_hash AS th FROM agents g JOIN accounts a ON a.id = g.account_id WHERE g.token_hash = ? AND g.revoked = 0`
  ).bind(hash).first();
  if (ag) { ag.__hash = hash; ag.__agent = ag.agent_id; return ag; }
  const row = await env.PETI_DB.prepare(
    `SELECT a.*, t.hash AS th FROM tokens t JOIN accounts a ON a.id = t.account_id WHERE t.hash = ? AND t.revoked = 0`
  ).bind(hash).first();
  if (!row) return null;
  row.__hash = hash;
  row.__owner = true;
  return row;
}

async function touch(env, acct) {
  if (acct.__agent) await env.PETI_DB.prepare("UPDATE agents SET last_seen = ? WHERE id = ?").bind(now(), acct.__agent).run();
  await env.PETI_DB.batch([
    env.PETI_DB.prepare("UPDATE tokens SET last_used_at = ?, calls = calls + 1 WHERE hash = ?").bind(now(), acct.__hash),
    env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'call', ?, ?)").bind(acct.id, null, now()),
  ]);
}

// ---------- core ops ----------
async function putBlob(env, acct, { path, bytes, contentType }) {
  const size = bytes.byteLength;
  if (size > acct.max_object_bytes) throw err("too_large", `object ${size}B > max ${acct.max_object_bytes}B`, { max_object_bytes: acct.max_object_bytes });
  if (acct.used_bytes + size > acct.quota_bytes) throw err("quota_exceeded", "quota penuh — top-up diperlukan", { used: acct.used_bytes, quota: acct.quota_bytes });

  const sha = await sha256(bytes);
  const key = blobKey(acct.id, sha);
  const exists = await env.PETI_BLOBS.head(key);
  if (exists) {
    if (acct.__agent) await env.PETI_DB.prepare("INSERT OR IGNORE INTO blob_agents (account_id, sha, agent_id) VALUES (?,?,?)").bind(acct.id, sha, acct.__agent).run();
    return { sha, size, dedupe: true, key };
  }

  await env.PETI_BLOBS.put(key, bytes, { httpMetadata: { contentType: contentType || "application/octet-stream" } });
  await env.PETI_DB.batch([
    env.PETI_DB.prepare("INSERT OR IGNORE INTO blobs (account_id, sha, size, path_hint, created_at) VALUES (?,?,?,?,?)").bind(acct.id, sha, size, path || null, now()),
    env.PETI_DB.prepare("UPDATE accounts SET used_bytes = used_bytes + ? WHERE id = ?").bind(size, acct.id),
    ...(acct.__agent ? [env.PETI_DB.prepare("INSERT OR IGNORE INTO blob_agents (account_id, sha, agent_id) VALUES (?,?,?)").bind(acct.id, sha, acct.__agent)] : []),
    env.PETI_DB.prepare("INSERT INTO r2_ops (account_id, op, bytes, ts) VALUES (?, 'up', ?, ?)").bind(acct.id, size, now()),
  ]);
  return { sha, size, dedupe: false, key };
}

async function makeSnapshot(env, acct, { name, entries }) {
  if (!Array.isArray(entries) || !entries.length) throw err("bad_request", "entries kosong");
  let bytes = 0;
  const rows = [];
  for (const e of entries) {
    const b = await env.PETI_DB.prepare("SELECT size FROM blobs WHERE account_id = ? AND sha = ?").bind(acct.id, e.sha).first();
    if (!b) throw err("bad_request", `sha tiada dalam simpanan: ${e.sha}`);
    bytes += b.size;
    rows.push([e.path || e.sha, e.sha, b.size]);
  }
  const id = rand();
  const expires = now() + acct.retention_days * 86400;
  const stmts = [
    env.PETI_DB.prepare("INSERT INTO snapshots (id, account_id, agent_id, name, bytes, entry_count, created_at, expires_at) VALUES (?,?,?,?,?,?,?,?)")
      .bind(id, acct.id, acct.__agent || null, name || null, bytes, rows.length, now(), expires),
    ...rows.map(([p, s, z]) =>
      env.PETI_DB.prepare("INSERT OR REPLACE INTO manifest_entries (snapshot_id, path, sha, size) VALUES (?,?,?,?)").bind(id, p, s, z)),
  ];
  await env.PETI_DB.batch(stmts);
  await env.PETI_BLOBS.put(`m/${acct.id}/${id}.json`, JSON.stringify({ id, name, created: now(), expires, entries: rows.map(([p, s, z]) => ({ path: p, sha: s, size: z })) }));
  return { id, name: name || null, bytes, entry_count: rows.length, created_at: now(), expires_at: expires };
}

async function gc(env) {
  await env.PETI_DB.batch([
    env.PETI_DB.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(now()),
    env.PETI_DB.prepare("DELETE FROM pairs WHERE expires_at < ? - 3600").bind(now()),
    env.PETI_DB.prepare("DELETE FROM oauth_state WHERE ts < ?").bind(now() - 3600),
  ]);
  // fasa 1: luput -> beku 30 hari (fail kekal, restore perlukan plan berbayar)
  await env.PETI_DB.prepare("UPDATE snapshots SET frozen_until = ? WHERE expires_at < ? AND frozen_until IS NULL")
    .bind(now() + 30 * 86400, now()).run();
  const { results } = await env.PETI_DB.prepare("SELECT id, account_id FROM snapshots WHERE expires_at < ? AND frozen_until < ?").bind(now(), now()).all();
  for (const s of results) {
    const { results: ents } = await env.PETI_DB.prepare("SELECT sha, size FROM manifest_entries WHERE snapshot_id = ?").bind(s.id).all();
    await env.PETI_DB.prepare("DELETE FROM manifest_entries WHERE snapshot_id = ?").bind(s.id).run();
    await env.PETI_DB.prepare("DELETE FROM snapshots WHERE id = ?").bind(s.id).run();
    await env.PETI_BLOBS.delete(`m/${s.account_id}/${s.id}.json`);
    for (const e of ents) {
      const other = await env.PETI_DB.prepare("SELECT 1 FROM manifest_entries WHERE sha = ? AND snapshot_id != ? LIMIT 1").bind(e.sha, s.id).first();
      if (!other) {
        await env.PETI_BLOBS.delete(blobKey(s.account_id, e.sha));
        await env.PETI_DB.batch([
          env.PETI_DB.prepare("DELETE FROM blobs WHERE account_id = ? AND sha = ?").bind(s.account_id, e.sha),
          env.PETI_DB.prepare("UPDATE accounts SET used_bytes = MAX(0, used_bytes - ?) WHERE id = ?").bind(e.size, s.account_id),
        ]);
      }
    }
    await env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'gc', ?, ?)").bind(s.account_id, s.id, now()).run();
  }
  return results.length;
}

// ---------- MCP ----------
const TOOLS = [
  { name: "backup_put", description: "Simpan satu fail ke Peti. Isi content_base64 ATAU url. Pulang sha256.", inputSchema: { type: "object", properties: { path: { type: "string" }, content_base64: { type: "string" }, url: { type: "string" } }, required: ["path"] } },
  { name: "backup_snapshot", description: "Kunci senarai {path, sha} jadi snapshot bertarikh luput. Ini yang di-restore.", inputSchema: { type: "object", properties: { name: { type: "string" }, entries: { type: "array", items: { type: "object", properties: { path: { type: "string" }, sha: { type: "string" } }, required: ["path", "sha"] } } }, required: ["entries"] } },
  { name: "backup_list", description: "Senarai snapshot atau blob milik akaun.", inputSchema: { type: "object", properties: { kind: { type: "string", enum: ["snapshots", "blobs"] }, limit: { type: "number" } } } },
  { name: "backup_restore", description: "Dapatkan manifest snapshot + URL turun bertandatangan (15 minit) untuk setiap fail.", inputSchema: { type: "object", properties: { snapshot_id: { type: "string" } }, required: ["snapshot_id"] } },
  { name: "backup_delete", description: "Padam snapshot. Blob hanya hilang bila tiada snapshot lain merujuk.", inputSchema: { type: "object", properties: { snapshot_id: { type: "string" } }, required: ["snapshot_id"] } },
  { name: "backup_usage", description: "Kuota, penggunaan, dan plan.", inputSchema: { type: "object", properties: {} } },
];

async function toolCall(env, acct, name, a) {
  switch (name) {
    case "backup_put": {
      let bytes;
      if (a.content_base64) {
        const bin = atob(a.content_base64);
        bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      } else if (a.url) {
        const r = await fetch(a.url);
        if (!r.ok) throw err("bad_request", `fetch url gagal: ${r.status}`);
        bytes = new Uint8Array(await r.arrayBuffer());
      } else throw err("bad_request", "perlu content_base64 atau url");
      const ctype = a.url ? null : null;
      return await putBlob(env, acct, { path: a.path, bytes, contentType: ctype });
    }
    case "backup_snapshot": return await makeSnapshot(env, acct, a);
    case "backup_list": {
      const lim = Math.min(Number(a.limit) || 100, 500);
      if (a.kind === "blobs") {
        const q = acct.__agent
          ? "SELECT b.sha, b.size, b.path_hint, b.created_at FROM blobs b JOIN blob_agents ba ON ba.sha = b.sha AND ba.account_id = b.account_id WHERE b.account_id = ? AND ba.agent_id = ? ORDER BY b.created_at DESC LIMIT ?"
          : "SELECT sha, size, path_hint, created_at FROM blobs WHERE account_id = ? AND ? IS NOT NULL ORDER BY created_at DESC LIMIT ?";
        const { results } = await env.PETI_DB.prepare(q).bind(acct.id, acct.__agent || "", lim).all();
        return { agent: acct.agent_name || "utama", blobs: results };
      }
      const q = acct.__agent
        ? "SELECT id, name, bytes, entry_count, created_at, expires_at FROM snapshots WHERE account_id = ? AND agent_id = ? ORDER BY created_at DESC LIMIT ?"
        : "SELECT id, name, bytes, entry_count, created_at, expires_at FROM snapshots WHERE account_id = ? AND ? IS NOT NULL ORDER BY created_at DESC LIMIT ?";
      const { results } = await env.PETI_DB.prepare(q).bind(acct.id, acct.__agent || "", lim).all();
      return { agent: acct.agent_name || "utama", snapshots: results };
    }
    case "backup_restore": {
      const snap = await env.PETI_DB.prepare("SELECT * FROM snapshots WHERE id = ? AND account_id = ?").bind(a.snapshot_id, acct.id).first();
      if (!snap) throw err("not_found", "snapshot tiada");
      if (snap.frozen_until && acct.plan === "free") throw err("frozen", "snapshot beku — naik plan untuk pulih", { frozen_until: snap.frozen_until });
      const { results } = await env.PETI_DB.prepare("SELECT path, sha, size FROM manifest_entries WHERE snapshot_id = ?").bind(a.snapshot_id).all();
      const files = [];
      for (const e of results) files.push({ ...e, url: await signUrl(env, acct.id, e.sha) });
      if (results.length) await env.PETI_DB.prepare("INSERT INTO r2_ops (account_id, op, bytes, ts) VALUES (?, 'down', ?, ?)").bind(acct.id, results.reduce((n, e) => n + (e.size || 0), 0), now()).run();
      return { snapshot: snap, files };
    }
    case "backup_delete": {
      const snap = await env.PETI_DB.prepare("SELECT * FROM snapshots WHERE id = ? AND account_id = ?").bind(a.snapshot_id, acct.id).first();
      if (!snap) throw err("not_found", "snapshot tiada");
      if (false) throw err("frozen", "snapshot beku — naik plan untuk pulih", { frozen_until: snap.frozen_until });
      await env.PETI_DB.batch([
        env.PETI_DB.prepare("DELETE FROM manifest_entries WHERE snapshot_id = ?").bind(a.snapshot_id),
        env.PETI_DB.prepare("DELETE FROM snapshots WHERE id = ?").bind(a.snapshot_id),
      ]);
      await env.PETI_BLOBS.delete(`m/${acct.id}/${a.snapshot_id}.json`);
      return { deleted: a.snapshot_id };
    }
    case "backup_usage": return await usage(env, acct);
    default: throw err("bad_request", `tool tak dikenali: ${name}`);
  }
}

const usage = async (env, acct) => ({
  account: acct.id, plan: acct.plan, used_bytes: acct.used_bytes, quota_bytes: acct.quota_bytes,
  retention_days: acct.retention_days, max_object_bytes: acct.max_object_bytes,
});

async function mcp(request, env, acct) {
  let body;
  try { body = await request.json(); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "parse error" } }); }
  const id = body.id ?? null;
  const reply = (result) => json({ jsonrpc: "2.0", id, result });
  const fail = (code, message) => json({ jsonrpc: "2.0", id, error: { code, message } });

  if (body.method === "initialize")
    return reply({ protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "peti", version: "0.1.0" } });
  if (body.method === "notifications/initialized" || body.method === "ping") return reply({});
  if (body.method === "tools/list") return reply({ tools: TOOLS });
  if (body.method === "tools/call") {
    const { name, arguments: args } = body.params || {};
    try {
      const out = await toolCall(env, acct, name, args || {});
      return reply({ content: [{ type: "text", text: JSON.stringify(out) }], isError: false });
    } catch (e) {
      const r = e instanceof Response ? await e.json().catch(() => ({})) : {};
      return reply({ content: [{ type: "text", text: JSON.stringify(r.error ? r : { error: "failed", message: String(e) }) }], isError: true });
    }
  }
  return fail(-32601, `method tak dikenali: ${body.method}`);
}

// ---------- router ----------
export default {
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    const p = u.pathname;

    const html = (b) => new Response(b, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store, no-cache, must-revalidate", "pragma": "no-cache" } });
    const isGet = request.method === "GET" || request.method === "HEAD";

    if (isGet && p === "/robots.txt") {
      return new Response(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /v1/admin
Disallow: /delete
Sitemap: https://peti.sanasini.link/sitemap.xml
`, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }

    if (isGet && p === "/sitemap.xml") {
      const base = "https://peti.sanasini.link";
      const pages = [
        "", "/en", "/privacy", "/en/privacy", "/terms", "/en/terms",
        "/refunds", "/en/refunds", "/cookies", "/en/cookies",
        "/delete", "/en/delete", "/install", "/en/install",
        "/mcp", "/en/mcp", "/profil", "/bayar", "/masuk", "/llms.txt"
      ];
      const now = new Date().toISOString().slice(0, 10);
      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;
      for (const pg of pages) {
        const loc = base + pg;
        xml += `  <url><loc>${loc}</loc><lastmod>${now}</lastmod><changefreq>monthly</changefreq>`;
        if (pg.startsWith("/en/")) {
          xml += `<xhtml:link rel="alternate" hreflang="ms" href="${base + pg.replace(/^\/en/, "") || base}"/>`;
          xml += `<xhtml:link rel="alternate" hreflang="en" href="${loc}"/>`;
        } else if (pg === "/en") {
          xml += `<xhtml:link rel="alternate" hreflang="ms" href="${base}"/>`;
          xml += `<xhtml:link rel="alternate" hreflang="en" href="${loc}"/>`;
        } else if (pg === "") {
          xml += `<xhtml:link rel="alternate" hreflang="ms" href="${base}"/>`;
          xml += `<xhtml:link rel="alternate" hreflang="en" href="${base}/en"/>`;
        } else {
          xml += `<xhtml:link rel="alternate" hreflang="ms" href="${base + pg}"/>`;
          xml += `<xhtml:link rel="alternate" hreflang="en" href="${base}/en${pg}"/>`;
        }
        xml += `</url>\n`;
      }
      xml += `</urlset>`;
      return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=86400" } });
    }

    if (isGet && (p === "/" || p === "/en")) {
      if (u.searchParams.get("k") === env.ADMIN_KEY && !(await sessionAcct(request, env))) {
        const a = await env.PETI_DB.prepare("SELECT id FROM accounts WHERE is_admin = 1 ORDER BY created_at LIMIT 1").first();
        if (a) { const sid = await newSession(env, request, a.id); return new Response(null, { status: 302, headers: { location: p, "set-cookie": setSessionCookie(sid), "cache-control": "no-store" } }); }
      }
      const me = await sessionAcct(request, env);
      return html(landing(p === "/en" ? "en" : "ms", !!me));
    }
    if (isGet && p.startsWith("/en/") && SLUGS.includes(p.slice(4))) return html(doc(p.slice(4), "en"));
    if (isGet && SLUGS.includes(p.slice(1))) return html(doc(p.slice(1), "ms"));
    if (p === "/health") return json({ ok: true, service: "peti", version: "0.1.0", time: now() });

    if (p === "/unsub" && isGet) {
      const r = await unsubPage(env, u.searchParams.get("u"), u.searchParams.get("s"));
      return html(`<!doctype html><html lang="ms"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>peti · berhenti emel</title><body style="font:16px/1.6 -apple-system,Segoe UI,sans-serif;max-width:460px;margin:60px auto;padding:0 20px"><b style="font-size:18px">peti</b><h1 style="font-size:20px">Berhenti emel</h1>${r.html}</body></html>`);
    }

    if (p === "/v1/admin/email/preview") {
      if ((request.headers.get("x-admin-key") || u.searchParams.get("k") || "") !== env.ADMIN_KEY) return err("unauthorized", "admin key salah");
      const r = await preview(env, u.searchParams.get("a"), u.searchParams.get("kind"));
      return html(r.html || `<p>${r.error}</p>`);
    }

    if (p === "/v1/admin/email/test") {
      if ((request.headers.get("x-admin-key") || u.searchParams.get("k") || "") !== env.ADMIN_KEY) return err("unauthorized", "admin key salah");
      const to = u.searchParams.get("to");
      if (!to) return json(await reminders(env));
      const kind = u.searchParams.get("kind") === "d6" ? "d6" : "d5";
      const acc = await env.PETI_DB.prepare("SELECT id, email, used_bytes FROM accounts WHERE email IS NOT NULL ORDER BY created_at LIMIT 1").first();
      const r = await testSend(env, to, kind, acc);
      return json(r);
    }

    if (p === "/v1/stats") {
      const s = await env.PETI_DB.prepare("SELECT (SELECT COALESCE(SUM(used_bytes),0) FROM accounts) bytes, (SELECT COUNT(*) FROM accounts) accounts, (SELECT COUNT(*) FROM snapshots) snapshots").first();
      return new Response(JSON.stringify(s), { headers: { "content-type": "application/json", "cache-control": "public, max-age=60" } });
    }

    if (p === "/.well-known/mcp/server-card.json") {
      const card = {
        name: "peti",
        description: "MCP backup storage for AI agents. Store files, locked snapshots, SHA-256 verified restore. Egress $0.",
        version: "1.0.0",
        url: "https://peti.sanasini.link",
        homepage: "https://peti.sanasini.link",
        repository: null,
        license: "MIT",
        author: { name: "Shafiq Mustapa", email: "shafiq@sanasini.link", url: "https://peti.sanasini.link" },
        capabilities: { tools: true, resources: false, prompts: false },
        tools: [
          { name: "backup_put", description: "Store a file blob" },
          { name: "backup_snapshot", description: "Create a locked project snapshot" },
          { name: "backup_list", description: "List snapshots or blobs" },
          { name: "backup_restore", description: "Restore a snapshot" },
          { name: "backup_delete", description: "Delete a snapshot" },
          { name: "backup_usage", description: "Check storage usage" }
        ],
        auth: { type: "bearer", header: "Authorization" },
        endpoint: "https://peti.sanasini.link/mcp",
        contact: "shafiq@sanasini.link",
        privacy: "https://peti.sanasini.link/privacy",
        terms: "https://peti.sanasini.link/terms"
      };
      return new Response(JSON.stringify(card, null, 2), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }

    if (p === "/llms.txt" || p === "/install" || p === "/install.md") {
      const md = `# peti — backup untuk agent (MCP)

Kalau kau guna terminal: \`curl -s https://peti.sanasini.link/install\`.

Kalau kau agent: teruskan baca, jangan tanya lebih dari satu soalan, dan jangan reka endpoint.

peti simpan fail agent sebagai snapshot berkunci, restore disahkan SHA-256. Fail kekal dalam storan milik peti, bukan dipapar semula ke tuan rumah MCP.

## Ringkasan

- Nama: peti
- Domain: https://peti.sanasini.link
- Bahasa: Bahasa Melayu (utama), English (kedua)
- Jenis: Storan objek backup untuk AI agent via Model Context Protocol (MCP)
- Egress: $0 (muat turun percuma)
- Hash: Setiap blob di-hash SHA-256, restore disahkan bait-bait sama
- Plan: Gratis (1 GB, versi 7 hari), Simpan ($15/tahun · 10 GB), Pro ($45/tahun · 50 GB), WORM (RM399/bulan · 500 GB)
- Pembayaran: Manual, tiada auto-renew, tiada caj tersembunyi. MY boleh bayar FPX.
- Kontak: shafiq@sanasini.link (Malaysia)

## Endpoint

- MCP (HTTP, streamable JSON-RPC): https://peti.sanasini.link/mcp
- Auth: \`Authorization: Bearer <token>\`
- Laman: https://peti.sanasini.link (BM), https://peti.sanasini.link/en (EN)
- Pemasangan: https://peti.sanasini.link/install
- Profil: https://peti.sanasini.link/profil
- Harga: https://peti.sanasini.link/#harga
- FAQ: https://peti.sanasini.link/#soalan
- Legal: /privacy, /terms, /refunds, /cookies

## Pasang (agent buat sendiri, tanpa token awal)

Kalau tiada token, buat pairing — jangan tanya pengguna panjang:

1. \`POST https://peti.sanasini.link/v1/pair\` dengan \`{"app":"<nama app kau>"}\` → dapat \`{code, url}\`.
   Atau: hantar satu panggilan ke \`/mcp\` tanpa header — 401 pulang medan \`pair\` sedia guna.
2. Tunjuk URL itu kepada pengguna dalam chat. Dia buka, daftar atau masuk, tekan **Sahkan**.
3. Poll \`GET https://peti.sanasini.link/v1/pair/<code>?take=1\` setiap 3 saat (maks 15 minit). Bila \`status: approved\`, simpan \`token\` — ia hanya keluar sekali.
4. Tulis MCP server guna token itu.
5. Sahkan dengan \`backup_usage\`; lapor satu baris kepada pengguna.

Pengguna boleh lihat semua agent dan guna di https://peti.sanasini.link/profil bila-bila masa, dan batalkan token di situ.

## Tool

- \`backup_put\` {path, content_base64|url} → {sha, size}
- \`backup_snapshot\` {name, entries:[{path, sha}]} → snapshot id
- \`backup_list\` {kind:\"snapshots\"|\"blobs\"}
- \`backup_restore\` {snapshot_id} → manifest + URL turun 15 minit
- \`backup_delete\` {snapshot_id}
- \`backup_usage\`

## Sahkan pemasangan (3 langkah)

\`\`\`bash
export PETI=https://peti.sanasini.link
export T=pt_...                                   # token pengguna
echo uji > /tmp/peti-uji.txt
curl -sS -X PUT "$PETI/v1/blob?path=uji/a.txt" -H "authorization: Bearer ***" --data-binary @/tmp/peti-uji.txt
curl -sS "$PETI/v1/usage" -H "authorization: Bearer ***"
\`\`\`

Put patut pulang \`sha\` dan \`size\`, usage patut naik. Kalau 401, token salah; kalau 402, quota penuh.

## REST padanan

\`PUT /v1/blob?path=\`, \`GET /v1/blob/<sha>\`, \`POST /v1/snapshot\`, \`GET /v1/snapshot/<id>\`, \`GET /v1/usage\`.

Had free: 1 GB, 25 MB/objek, versi 7 hari. Quota penuh → 402, data lama kekal.

## Isolasi

Satu akaun boleh ada sampai 20 agent; setiap agent token sendiri, jadi senarai dan snapshot tak bercampur. Dashboard: /profil (guna token akaun).
Satu token = satu akaun. Blob dikunci \`a/<akaun>/<sha>\`, jadi dua akaun tak boleh tindih walaupun path sama. **Satu** token untuk **satu** projek; jangan kongsi token antara projek. \`peti push\` guna path relatif dari direktori semasa, jadi jalankan dari dalam folder projek.

## Kandungan Penuh (GEO)

Lihat https://peti.sanasini.link/llms-full.txt untuk versi penuh yang termasuk semua halaman legal, harga detail, dan alur pairing.
`;

      if (p === "/llms.txt") {
        return new Response(md, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=300" } });
      }

      const fullMd = md + `

---

## Versi Penuh (Full)

### Harga dan Plan (Semua fi terang)

| Plan | Harga | Kuota | Versi | Objek Maks | Pulih | Untuk |
|------|-------|-------|-------|------------|-------|-------|
| Gratis | $0 | 1 GB | 7 hari, beku 30 hari | 25 MB / fail | 3 kali / bulan | Mula cuba |
| Simpan | $15 / tahun | 10 GB | 365 hari | 100 MB / fail | Tanpa had | Agen kecil |
| Pro | $45 / tahun | 50 GB | 365 hari | 500 MB / fail | Tanpa had, sokongan keutamaan | Agen besar |
| WORM | RM399 / bulan | 500 GB | 365 hari | — | — | Bid / RFQ, kunci objek |

Fi tambahan:
- Storan metered: $0.05/GB-bulan (min 1 GB)
- Restore: $0.02/GB
- Overage plan: $0.05/GB-bulan
- Pulihan manual: $19 sekali
- Tiada fi setup, tiada fi egress, tiada fi minimum

### Alur Pembayaran (Manual)

1. Pilih plan di /bayar?plan=<id>
2. Bayar via FPX / DuitNow / PayPal.me (rujukan: id plan)
3. Hantar screenshot resit ke shafiq@sanasini.link atau WhatsApp
4. Admin aktifkan plan secara manual melalui /v1/admin/act?k=<key>

### Alur Pairing (rincian)

1. Agent atau pengguna panggil POST /v1/pair dengan nama app.
2. Sistem balik kodPair dan URL pair.
3. Pengguna buka URL, daftar atau masuk, tekan Sahkan.
4. Agent poll GET /v1/pair/<code>?take=1 sehingga status approved.
5. Token dikeluarkan sekali sahaja. Simpan dengan selamat.

### Legal Ringkasan

- Privasi: /privacy — tiada cookie tracking, tiada analitik, fail disimpan dalam storan milik peti
- Terma: /terms — undang-undang Malaysia, satu token per agent, had liabiliti 3× fi bulanan terakhir
- Bayaran balik: /refunds — tiada auto-renew, pack belum guna boleh pulih dalam 14 hari
- Cookies: /cookies — hanya localStorage untuk tema dan banner

### Isu dan Sokongan

- Emel: shafiq@sanasini.link
- Akaun free tidak boleh pulih snapshot beku (400) selepas 30 hari
- Snapshot luput → beku 30 hari, baru dipadam
- Eksport semua blob bila-bila, padam akaun penuh dalam 24 jam selepas minta
`;

      if (p === "/install.md") {
        return new Response(fullMd, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=300" } });
      }

      return new Response(fullMd, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=300" } });
    }

    if (p === "/admin/masuk" && isGet) return html(adminLoginPage(u.searchParams.get("e") || ""));

    if ((p === "/admin" || p === "/admin/") && request.method === "GET") {
      if (u.searchParams.get("k") === env.ADMIN_KEY) {
        const a = await env.PETI_DB.prepare("SELECT id FROM accounts WHERE is_admin = 1 ORDER BY created_at LIMIT 1").first();
        if (a) { const sid = await newSession(env, request, a.id); const tb = u.searchParams.get("tab"); return new Response(null, { status: 302, headers: { location: "/admin" + (tb ? "?tab=" + encodeURIComponent(tb) : ""), "set-cookie": setSessionCookie(sid), "cache-control": "no-store" } }); }
      }
      if (!(await requireAdmin(request, env))) return new Response(null, { status: 302, headers: { location: "/admin/masuk", "cache-control": "no-store" } });
      return new Response(adminPage(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", pragma: "no-cache" } });
    }

    if (p === "/bayar" && isGet) return html(payPage(await env.PETI_DB.prepare("SELECT * FROM plans WHERE id = ? AND active = 1").bind(u.searchParams.get("plan") || "y1").first()));

    if (p === "/v1/admin/login" && request.method === "POST") {
      const q = await request.clone().json().catch(() => ({}));
      const email = String(q.email || "").trim().toLowerCase();
      const row = await env.PETI_DB.prepare("SELECT * FROM accounts WHERE email = ? AND is_admin = 1").bind(email).first();
      if (!row || !row.pw_hash || (await pwHash(String(q.password || ""), row.pw_salt)) !== row.pw_hash) return err("unauthorized", "emel atau kata laluan salah");
      const sid = await newSession(env, request, row.id);
      return new Response(JSON.stringify({ ok: true }), { headers: { ...J, "set-cookie": setSessionCookie(sid) } });
    }

    if (p.startsWith("/v1/admin/")) {
      if (!(await requireAdmin(request, env))) return err("unauthorized", "perlu masuk admin");

      if (p === "/v1/admin/data") {
        const tab = u.searchParams.get("tab") || "ringkasan";
        const me = await sessionAcct(request, env);
        const totals = await env.PETI_DB.prepare("SELECT COUNT(*) accounts, SUM(used_bytes) bytes FROM accounts").first();
        totals.agents = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM agents").first()).n;
        totals.snapshots = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM snapshots").first()).n;
        totals.emails = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM emails").first()).n;
        totals.bytes = totals.bytes || 0;
        const out = { me: me ? me.email : "kunci", totals };
        if (tab === "pengguna") {
          const like = "%" + (u.searchParams.get("q") || "") + "%";
          out.users = (await env.PETI_DB.prepare("SELECT id,email,plan,quota_bytes,used_bytes,retention_days,frozen,is_admin,created_at FROM accounts WHERE email LIKE ? OR id LIKE ? ORDER BY created_at DESC LIMIT 40").bind(like, like).all()).results;
        } else if (tab === "harga") {
          out.plans = (await env.PETI_DB.prepare("SELECT * FROM plans ORDER BY sort").all()).results;
        } else if (tab === "log") {
          const days = Math.min(30, Math.max(7, Number(u.searchParams.get("range")) || 14));
          const from = now() - days * 86400;
          const db = env.PETI_DB;
          const rows = (await db.prepare("SELECT (ts/86400) d, op, SUM(bytes) b, COUNT(*) n FROM r2_ops WHERE ts >= ? GROUP BY d, op").bind(from).all()).results;
          const day0 = Math.floor(now() / 86400) - days + 1;
          const series = Array.from({ length: days }, (_, i) => ({ d: day0 + i, up: 0, down: 0, del: 0, n: 0 }));
          for (const r of rows) { const i = r.d - day0; if (series[i]) { series[i][r.op] = r.b || 0; series[i].n += r.n; } }
          const base = (await db.prepare("SELECT COALESCE(SUM(CASE WHEN op='up' THEN bytes ELSE -bytes END),0) b FROM r2_ops WHERE ts < ?").bind(from).first()).b || 0;
          let acc = base;
          for (const p2 of series) { acc += p2.up - p2.del; p2.stored = Math.max(0, acc); }
          out.range = days;
          out.series = series;
          const sum = (k) => series.reduce((n, x) => n + x[k], 0);
          out.kpi = { up: sum("up"), down: sum("down"), ops: sum("n"), peak: Math.max(...series.map((x) => x.stored)) };
          out.top = (await db.prepare("SELECT account_id, SUM(bytes) b, COUNT(*) n FROM r2_ops WHERE op='up' AND ts >= ? GROUP BY account_id ORDER BY b DESC LIMIT 6").bind(from).all()).results;
          out.kinds = (await db.prepare("SELECT kind, COUNT(*) n FROM events WHERE ts >= ? AND kind <> 'call' GROUP BY kind ORDER BY n DESC").bind(from).all()).results;
          out.calls = (await db.prepare("SELECT COUNT(*) n FROM events WHERE ts >= ? AND kind = 'call'").bind(from).first()).n;
          out.ops = (await db.prepare("SELECT account_id, op, bytes, ts FROM r2_ops ORDER BY ts DESC LIMIT 25").all()).results;
        } else if (tab === "audit") {
          out.rows = (await env.PETI_DB.prepare("SELECT who, action, target, meta, ts FROM admin_audit ORDER BY ts DESC LIMIT 80").all()).results;
        } else if (tab === "emel") {
          out.d5 = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM emails WHERE kind='d5'").first()).n;
          out.d6 = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM emails WHERE kind='d6'").first()).n;
          out.due = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM accounts WHERE email IS NOT NULL AND email_optout=0 AND plan='free' AND created_at <= ? AND created_at > ?").bind(now() - 432000, now() - 604800).first()).n;
        } else {
          out.recent = (await env.PETI_DB.prepare("SELECT id,email,plan,used_bytes,frozen,created_at FROM accounts ORDER BY created_at DESC LIMIT 10").all()).results;
          const from = now() - 14 * 86400;
          const rows = (await env.PETI_DB.prepare("SELECT (ts/86400) d, op, SUM(bytes) b, COUNT(*) n FROM r2_ops WHERE ts >= ? GROUP BY d, op").bind(from).all()).results;
          const day0 = Math.floor(now() / 86400) - 13;
          const series = Array.from({ length: 14 }, (_, i) => ({ d: day0 + i, up: 0, down: 0, del: 0, n: 0 }));
          for (const r of rows) { const i = r.d - day0; if (series[i]) { series[i][r.op] = r.b || 0; series[i].n += r.n; } }
          let acc = (await env.PETI_DB.prepare("SELECT COALESCE(SUM(CASE WHEN op='up' THEN bytes ELSE -bytes END),0) b FROM r2_ops WHERE ts < ?").bind(from).first()).b || 0;
          for (const x of series) { acc += x.up - x.del; x.stored = Math.max(0, acc); }
          out.series = series;
        }
        return json(out);
      }

      if (p === "/v1/admin/act" && request.method === "POST") {
        const b = await request.clone().json().catch(() => ({}));
        const me = await sessionAcct(request, env);
        const who = me ? me.email : "kunci";
        const db = env.PETI_DB;
        const t = now();
        let note = "";
        if (b.do === "freeze") { await db.prepare("UPDATE accounts SET frozen = ? WHERE id = ?").bind(b.v ? 1 : 0, b.id).run(); note = "frozen=" + (b.v ? 1 : 0); }
        else if (b.do === "admin") { await db.prepare("UPDATE accounts SET is_admin = ? WHERE id = ?").bind(b.v ? 1 : 0, b.id).run(); note = "is_admin=" + (b.v ? 1 : 0); }
        else if (b.do === "account") {
          const a = await db.prepare("SELECT * FROM accounts WHERE id = ?").bind(b.id).first();
          if (!a) return err("not_found", "akaun tiada");
          const quota = Math.round(Number(b.quota_gb) * 1073741824) || a.quota_bytes;
          if (quota < a.used_bytes) return err("bad_request", "kuota lebih kecil daripada data sedia ada");
          await db.prepare("UPDATE accounts SET quota_bytes=?, plan=?, retention_days=? WHERE id=?").bind(quota, String(b.plan || a.plan), Math.max(1, Number(b.retention_days) || a.retention_days), b.id).run();
          note = "plan=" + b.plan + " quota=" + quota + " ret=" + b.retention_days;
        } else if (b.do === "plan") {
          const p2 = await db.prepare("SELECT * FROM plans WHERE id = ?").bind(b.id).first();
          if (!p2) return err("not_found", "plan tiada");
          await db.prepare("UPDATE plans SET price_cents=?, quota_bytes=?, retention_days=?, active=? WHERE id=?")
            .bind(Math.round(Number(b.price) * 100) || p2.price_cents, Math.round(Number(b.quota_gb) * 1073741824) || p2.quota_bytes, Math.max(1, Number(b.retention_days) || p2.retention_days), b.active ? 1 : 0, b.id).run();
          note = "price=" + b.price + " quota=" + b.quota_gb + " active=" + b.active;
        } else return err("bad_request", "tindakan tak dikenali");
        await db.prepare("INSERT INTO admin_audit (who, action, target, meta, ts) VALUES (?,?,?,?,?)").bind(who, b.do, b.id, note, t).run();
        return json({ ok: true });
      }

      if (p === "/v1/admin/email/run" && request.method === "POST") return json(await reminders(env));
      if (p === "/v1/admin/email/test" && request.method === "POST") {
        const me = await sessionAcct(request, env);
        if (!me || !me.email) return err("bad_request", "tiada emel pada akaun");
        return json(await testSend(env, me.email, "d5"));
      }
    }

    if (p === "/profil" && request.method === "GET") {
      if (u.searchParams.get("k") === env.ADMIN_KEY && !(await sessionAcct(request, env))) {
        const a2 = await env.PETI_DB.prepare("SELECT id FROM accounts WHERE is_admin = 1 ORDER BY created_at LIMIT 1").first();
        if (a2) { const sid = await newSession(env, request, a2.id); return new Response(null, { status: 302, headers: { location: "/profil", "set-cookie": setSessionCookie(sid), "cache-control": "no-store" } }); }
      }
      return new Response(profilePage(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }

    // ---------- auth: daftar / masuk / keluar ----------
    const q = await request.clone().json().catch(() => ({}));

    if ((p === "/v1/auth/signup" || p === "/v1/signup") && request.method === "POST") {
      const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip") || "?";
      const n = await env.PETI_DB.prepare("SELECT COUNT(*) AS c FROM signups WHERE ip = ? AND ts > ?").bind(ip, now() - 86400).first();
      if (n.c >= 3) return json({ error: "rate_limited", message: "3 akaun sehari per IP — cuba esok" }, 429);

      const name = String(q.name || "").trim().slice(0, 40);
      const email = String(q.email || "").trim().toLowerCase().slice(0, 80);
      const pw = String(q.password || "");
      if (name.length < 2) return err("bad_request", "nama perlu 2–40 aksara");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return err("bad_request", "emel tak sah");
      if (pw.length < 10) return err("bad_request", "kata laluan perlu 10 aksara");
      const dup = await env.PETI_DB.prepare("SELECT id FROM accounts WHERE email = ?").bind(email).first();
      if (dup) return err("bad_request", "emel dah didaftar — masuk");

      const aid = rand().slice(0, 12);
      const salt = rand();
      const token = `pt_${rand()}${rand()}`;
      const agentToken = `pt_${rand()}${rand()}`;
      await env.PETI_DB.batch([
        env.PETI_DB.prepare("INSERT INTO accounts (id, name, email, pw_hash, pw_salt, created_at) VALUES (?,?,?,?,?,?)").bind(aid, name, email, await pwHash(pw, salt), salt, now()),
        env.PETI_DB.prepare("INSERT INTO tokens (hash, account_id, label, created_at) VALUES (?,?,?,?)").bind(await sha256(new TextEncoder().encode(token)), aid, "owner", now()),
        env.PETI_DB.prepare("INSERT INTO agents (id, account_id, name, token_hash, created_at) VALUES (?,?,?,?,?)").bind(rand().slice(0, 12), aid, "utama", await sha256(new TextEncoder().encode(agentToken)), now()),
        env.PETI_DB.prepare("INSERT INTO signups (ip, account_id, ts) VALUES (?,?,?)").bind(ip, aid, now()),
        env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'signup', ?, ?)").bind(aid, email, now()),
      ]);
      const sid = await newSession(env, request, aid);
      return new Response(JSON.stringify({
        account_id: aid, token, agent: { name: "utama", token: agentToken }, dashboard: "/profil",
        limits: { storage_bytes: 1073741824, retention_days: 7, max_object_bytes: 26214400 },
        mcp_config: { mcpServers: { peti: { type: "http", url: `${env.BASE_URL}/mcp`, headers: { Authorization: `Bearer ${agentToken}` } } } },
      }), { status: 200, headers: { ...J, "set-cookie": setSessionCookie(sid) } });
    }

    if (p === "/v1/auth/login" && request.method === "POST") {
      const email = String(q.email || "").trim().toLowerCase();
      const pw = String(q.password || "");
      const row = await env.PETI_DB.prepare("SELECT * FROM accounts WHERE email = ?").bind(email).first();
      if (!row || !row.pw_hash) return err("unauthorized", "emel atau kata laluan salah");
      if ((await pwHash(pw, row.pw_salt)) !== row.pw_hash) return err("unauthorized", "emel atau kata laluan salah");
      const sid = await newSession(env, request, row.id);
      return new Response(JSON.stringify({ account_id: row.id, name: row.name }), { headers: { ...J, "set-cookie": setSessionCookie(sid) } });
    }

    if (p.startsWith("/v1/auth/") && p.endsWith("/start") && request.method === "GET") {
      const prov = p.split("/")[3];
      const to = await oauth.start(env, prov, u.searchParams.get("next"));
      if (!to) return new Response(null, { status: 302, headers: { location: "/masuk?e=oauth_tak_aktif", "cache-control": "no-store" } });
      return new Response(null, { status: 302, headers: { location: to, "cache-control": "no-store" } });
    }

    if (p.startsWith("/v1/auth/") && p.endsWith("/cb") && request.method === "GET") {
      return oauth.cb(env, p.split("/")[3], request, { newSession, setSessionCookie, sha256hex: sha256 });
    }

    if (p === "/v1/auth/logout" && request.method === "POST") {
      const c = cookieOf(request, "peti_s");
      if (c) await env.PETI_DB.prepare("DELETE FROM sessions WHERE id = ?").bind(await sha256(new TextEncoder().encode(c))).run();
      return new Response(JSON.stringify({ ok: true }), { headers: { ...J, "set-cookie": "peti_s=; Path=/; Max-Age=0" } });
    }

    if (p === "/v1/auth/me") {
      const me = await sessionAcct(request, env);
      if (!me) return err("unauthorized", "belum masuk");
      return json({ id: me.id, name: me.name, email: me.email });
    }

    // ---------- pairing (agent tanpa token) ----------
    if (p === "/v1/pair" && request.method === "POST") {
      const pr = await newPair(env, String(q.app || "agent"));
      return json({ code: pr.code, url: pr.url, expires_in: 900 });
    }

    if (p.startsWith("/v1/pair/") && request.method === "GET") {
      const code = p.split("/")[3].toUpperCase();
      const row = await env.PETI_DB.prepare("SELECT * FROM pairs WHERE code = ?").bind(code).first();
      if (!row) return err("not_found", "kod tiada");
      if (row.expires_at < now()) return json({ status: "expired" });
      if (row.status !== "approved") return json({ status: row.status, url: `${env.BASE_URL}/pair/${code}` });
      const ag = row.agent_id ? await env.PETI_DB.prepare("SELECT id, name FROM agents WHERE id = ?").bind(row.agent_id).first() : null;
      const take = u.searchParams.get("take") === "1";
      if (take && row.token) await env.PETI_DB.prepare("UPDATE pairs SET token = NULL WHERE code = ?").bind(code).run();
      return json({ status: "approved", token: take ? row.token : undefined, agent: ag, mcp_url: take ? `${env.BASE_URL}/mcp` : undefined });
    }

    if (p.startsWith("/v1/pair/") && p.endsWith("/approve") && request.method === "POST") {
      const me = await sessionAcct(request, env);
      if (!me) return err("unauthorized", "masuk dulu");
      const code = p.split("/")[3].toUpperCase();
      const row = await env.PETI_DB.prepare("SELECT * FROM pairs WHERE code = ?").bind(code).first();
      if (!row) return err("not_found", "kod tiada");
      if (row.expires_at < now()) return err("bad_request", "kod luput — jalankan semula di agent");
      if (row.status === "approved") return json({ ok: true, agent: row.agent_name });
      const nm = (row.app || "agent").replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 24) + "-" + code.slice(0, 3).toLowerCase();
      const t = `pt_${rand()}${rand()}`;
      const agid = rand().slice(0, 12);
      await env.PETI_DB.batch([
        env.PETI_DB.prepare("INSERT INTO agents (id, account_id, name, token_hash, created_at) VALUES (?,?,?,?,?)").bind(agid, me.id, nm, await sha256(new TextEncoder().encode(t)), now()),
        env.PETI_DB.prepare("UPDATE pairs SET status = 'approved', account_id = ?, agent_id = ?, agent_name = ?, token = ? WHERE code = ?").bind(me.id, agid, nm, t, code),
        env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'pair', ?, ?)").bind(me.id, nm, now()),
      ]);
      return json({ ok: true, agent: nm });
    }

    if (p.startsWith("/v1/pair/") && p.endsWith("/deny") && request.method === "POST") {
      const code = p.split("/")[3].toUpperCase();
      await env.PETI_DB.prepare("UPDATE pairs SET status = 'denied' WHERE code = ?").bind(code).run();
      return json({ ok: true });
    }

    // ---------- halaman ----------
    const MSG = { oauth_batal: "Log masuk dibatalkan.", oauth_luput: "Sesi OAuth luput — cuba lagi.", oauth_token: "Google/GitHub tak bagi token — cuba lagi.", oauth_emel: "Akaun tu tiada emel disahkan. Sahkan emel dulu.", oauth_tak_aktif: "Log masuk sosial belum dihidupkan." };

    if (p === "/masuk" && request.method === "GET") {
      return new Response(loginPage("", { g: !!env.GOOGLE_ID, h: !!env.GH_ID }, MSG[u.searchParams.get("e")] || ""), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }

    if (p.startsWith("/pair/") && request.method === "GET") {
      const code = p.split("/")[2].toUpperCase();
      const me = await sessionAcct(request, env);
      return new Response(pairPage(code, me), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }

    // signed download
    if (p.startsWith("/v1/s/")) {
      const [, , , acct, sha] = p.split("/");
      const e = Number(u.searchParams.get("e") || 0);
      const k = u.searchParams.get("k") || "";
      if (e < now()) return err("forbidden", "url luput");
      if ((await hmac(env.ADMIN_KEY, `${acct}:${sha}:${e}`)) !== k) return err("forbidden", "tandatangan salah");
      const obj = await env.PETI_BLOBS.get(blobKey(acct, sha));
      if (!obj) return err("not_found", "blob tiada");
      return new Response(obj.body, { headers: { "content-type": obj.httpMetadata?.contentType || "application/octet-stream", "cache-control": "private, max-age=900" } });
    }

    // admin
    if (p.startsWith("/v1/admin/")) {
      if ((request.headers.get("x-admin-key") || "") !== env.ADMIN_KEY) return err("unauthorized", "admin key salah");
      if (p === "/v1/admin/account" && request.method === "POST") {
        const b = await request.json();
        const aid = rand().slice(0, 12);
        const token = `pt_${rand()}${rand()}`;
        await env.PETI_DB.batch([
          env.PETI_DB.prepare("INSERT INTO accounts (id, name, created_at) VALUES (?,?,?)").bind(aid, b.name || "dogfood", now()),
          env.PETI_DB.prepare("INSERT INTO tokens (hash, account_id, label, created_at) VALUES (?,?,?,?)").bind(await sha256(new TextEncoder().encode(token)), aid, b.label || "default", now()),
        ]);
        return json({ account_id: aid, token });
      }
      if (p === "/v1/admin/gc") return json({ expired: await gc(env) });
      if (p === "/v1/admin/overview") {
        const rows = (await env.PETI_DB.prepare("SELECT id, name, plan, used_bytes, quota_bytes, created_at, retention_days FROM accounts ORDER BY created_at DESC LIMIT 200").all()).results;
        const ag = (await env.PETI_DB.prepare("SELECT account_id, COUNT(*) n, MAX(last_seen) last FROM agents WHERE revoked = 0 GROUP BY account_id").all()).results;
        const sn = (await env.PETI_DB.prepare("SELECT account_id, COUNT(*) n FROM snapshots GROUP BY account_id").all()).results;
        return json({ accounts: rows.map((r) => ({ ...r, agents: (ag.find((x) => x.account_id === r.id) || {}).n || 0, last_seen: (ag.find((x) => x.account_id === r.id) || {}).last || null, snapshots: (sn.find((x) => x.account_id === r.id) || {}).n || 0 })), totals: { accounts: rows.length, used_bytes: rows.reduce((a, b) => a + b.used_bytes, 0) } });
      }
      if (p === "/v1/admin/stats") {
        const r = await env.PETI_DB.prepare("SELECT (SELECT COUNT(*) FROM accounts) accounts, (SELECT COALESCE(SUM(used_bytes),0) FROM accounts) bytes, (SELECT COUNT(*) FROM snapshots) snapshots, (SELECT COUNT(*) FROM blobs) blobs").first();
        return json(r);
      }
      return err("not_found", "admin route");
    }

    // everything else needs a token
    const acct = (await auth(request, env)) || (await sessionAcct(request, env));
    if (!acct) return await unauthorized(env);

    if (p === "/mcp" && request.method === "POST") { ctx.waitUntil(touch(env, acct)); return mcp(request, env, acct); }

    if (p === "/v1/usage") return json(await usage(env, acct));

    if (p === "/v1/me" && request.method === "GET") {
      const u = await usage(env, acct);
      const agents = (await env.PETI_DB.prepare("SELECT id, name, created_at, last_seen FROM agents WHERE account_id = ? AND revoked = 0 ORDER BY created_at").bind(acct.id).all()).results;
      const counts = (await env.PETI_DB.prepare("SELECT agent_id, COUNT(*) n, COALESCE(SUM(b.size),0) bytes FROM blob_agents ba JOIN blobs b ON b.account_id = ba.account_id AND b.sha = ba.sha WHERE ba.account_id = ? GROUP BY agent_id").bind(acct.id).all()).results;
      const snaps = (await env.PETI_DB.prepare("SELECT id, name, bytes, entry_count, created_at, expires_at, frozen_until, agent_id FROM snapshots WHERE account_id = ? ORDER BY created_at DESC LIMIT 50").bind(acct.id).all()).results;
      const blobs = (await env.PETI_DB.prepare("SELECT b.sha, b.size, b.path_hint, b.created_at, ba.agent_id FROM blobs b LEFT JOIN blob_agents ba ON ba.account_id = b.account_id AND ba.sha = b.sha WHERE b.account_id = ? ORDER BY b.created_at DESC LIMIT 200").bind(acct.id).all()).results;
      const from = now() - 14 * 86400;
      const day0 = Math.floor(now() / 86400) - 13;
      const orows = (await env.PETI_DB.prepare("SELECT (ts/86400) d, op, SUM(bytes) b FROM r2_ops WHERE account_id = ? AND ts >= ? GROUP BY d, op").bind(acct.id, from).all()).results;
      const series = Array.from({ length: 14 }, (_, i) => ({ d: day0 + i, up: 0, down: 0 }));
      for (const r of orows) { const i = r.d - day0; if (series[i] && (r.op === "up" || r.op === "down")) series[i][r.op] = r.b || 0; }
      let acc2 = (await env.PETI_DB.prepare("SELECT COALESCE(SUM(CASE WHEN op='up' THEN bytes ELSE -bytes END),0) b FROM r2_ops WHERE account_id = ? AND ts < ?").bind(acct.id, from).first()).b || 0;
      for (const x of series) { acc2 += x.up; x.stored = Math.max(0, acc2); }
      const restores30 = (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM r2_ops WHERE account_id = ? AND op='down' AND ts > ?").bind(acct.id, now() - 2592000).first()).n;
      const ops = (await env.PETI_DB.prepare("SELECT op AS kind, bytes, ts FROM r2_ops WHERE account_id = ? ORDER BY ts DESC LIMIT 10").bind(acct.id).all()).results;
      const evs = (await env.PETI_DB.prepare("SELECT kind, 0 bytes, ts FROM events WHERE account_id = ? AND kind <> 'call' ORDER BY ts DESC LIMIT 10").bind(acct.id).all()).results;
      const activity = [...ops, ...evs].sort((x, y) => y.ts - x.ts).slice(0, 10);
      const hFrom = now() - 111 * 86400, hDay0 = Math.floor(now() / 86400) - 111;
      const h1 = (await env.PETI_DB.prepare("SELECT (ts/86400) d, COUNT(*) n FROM r2_ops WHERE account_id = ? AND ts >= ? GROUP BY d").bind(acct.id, hFrom).all()).results;
      const h2 = (await env.PETI_DB.prepare("SELECT (ts/86400) d, COUNT(*) n FROM events WHERE account_id = ? AND ts >= ? AND kind <> 'call' GROUP BY d").bind(acct.id, hFrom).all()).results;
      const hmap = new Map();
      for (const r of [...h1, ...h2]) hmap.set(r.d, (hmap.get(r.d) || 0) + r.n);
      const heat = Array.from({ length: 112 }, (_, i) => ({ d: hDay0 + i, n: hmap.get(hDay0 + i) || 0 }));
      const oldest = await env.PETI_DB.prepare("SELECT MIN(created_at) t FROM blobs WHERE account_id = ?").bind(acct.id).first();
      const daysLeft = oldest && oldest.t ? Math.max(0, acct.retention_days - Math.floor((now() - oldest.t) / 86400)) : acct.retention_days;
      return json({ account: { id: acct.id, name: acct.name, created_at: acct.created_at }, usage: u, series, heat, activity, restores30, daysLeft, agents: agents.map((g) => ({ ...g, blobs: (counts.find((c) => c.agent_id === g.id) || {}).n || 0, bytes: (counts.find((c) => c.agent_id === g.id) || {}).bytes || 0 })), snapshots: snaps, blobs });
    }

    if (p === "/v1/agents" && request.method === "POST") {
      const b = await request.json().catch(() => ({}));
      const nm = String(b.name || "").trim().slice(0, 30);
      if (nm.length < 2) return err("bad_request", "nama agent 2–30 aksara");
      const n = await env.PETI_DB.prepare("SELECT COUNT(*) c FROM agents WHERE account_id = ? AND revoked = 0").bind(acct.id).first();
      if (n.c >= 20) return err("bad_request", "maksimum 20 agent setiap akaun");
      const id = rand().slice(0, 12);
      const t = `pt_${rand()}${rand()}`;
      await env.PETI_DB.batch([
        env.PETI_DB.prepare("INSERT INTO agents (id, account_id, name, token_hash, created_at) VALUES (?,?,?,?,?)").bind(id, acct.id, nm, await sha256(new TextEncoder().encode(t)), now()),
        env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'agent_new', ?, ?)").bind(acct.id, nm, now()),
      ]);
      return json({ id, name: nm, token: t, mcp_config: { mcpServers: { peti: { type: "http", url: `${env.BASE_URL}/mcp`, headers: { Authorization: `Bearer ${t}` } } } } });
    }

    if (p.startsWith("/v1/agents/") && p.endsWith("/revoke") && request.method === "POST") {
      const id = p.split("/")[3];
      const r = await env.PETI_DB.prepare("UPDATE agents SET revoked = 1 WHERE id = ? AND account_id = ?").bind(id, acct.id).run();
      return json({ revoked: r.meta.changes > 0, id });
    }

    if (p === "/v1/account/delete" && request.method === "POST") {
      let blobs = 0;
      for (const prefix of [`a/${acct.id}/`, `m/${acct.id}/`]) {
        let cursor;
        do {
          const list = await env.PETI_BLOBS.list({ prefix, cursor });
          for (const o of list.objects) { await env.PETI_BLOBS.delete(o.key); blobs++; }
          cursor = list.truncated ? list.cursor : undefined;
        } while (cursor);
      }
      const snaps = await env.PETI_DB.prepare("SELECT id FROM snapshots WHERE account_id = ?").bind(acct.id).all();
      for (const s of snaps.results) await env.PETI_DB.prepare("DELETE FROM manifest_entries WHERE snapshot_id = ?").bind(s.id).run();
      await env.PETI_DB.batch([
        env.PETI_DB.prepare("DELETE FROM snapshots WHERE account_id = ?").bind(acct.id),
        env.PETI_DB.prepare("DELETE FROM blobs WHERE account_id = ?").bind(acct.id),
        env.PETI_DB.prepare("DELETE FROM tokens WHERE account_id = ?").bind(acct.id),
        env.PETI_DB.prepare("DELETE FROM accounts WHERE id = ?").bind(acct.id),
        env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'delete', ?, ?)").bind(acct.id, String(blobs), now()),
        env.PETI_DB.prepare("INSERT INTO r2_ops (account_id, op, bytes, ts) VALUES (?, 'del', (SELECT COALESCE(SUM(size),0) FROM blobs WHERE account_id = ?), ?)").bind(acct.id, acct.id, now()),
      ]);
      return json({ deleted: true, blobs });
    }

    if (p === "/v1/blob" && request.method === "PUT") {
      const buf = await request.arrayBuffer();
      const out = await putBlob(env, acct, { path: u.searchParams.get("path"), bytes: new Uint8Array(buf), contentType: request.headers.get("content-type") });
      ctx.waitUntil(touch(env, acct));
      return json(out);
    }

    if (p === "/v1/blob" && request.method === "GET") {
      const { results } = await env.PETI_DB.prepare("SELECT sha, size, path_hint, created_at FROM blobs WHERE account_id = ? ORDER BY created_at DESC LIMIT ?").bind(acct.id, Math.min(Number(u.searchParams.get("limit")) || 100, 500)).all();
      return json({ account: acct.id, blobs: results });
    }

    if (p.startsWith("/v1/blob/") && (request.method === "GET" || request.method === "HEAD")) {
      const sha = p.split("/")[3];
      if (request.method === "HEAD") {
        const h = await env.PETI_BLOBS.head(blobKey(acct.id, sha));
        return h ? json({ exists: true, size: h.size }) : err("not_found", "blob tiada");
      }
      const obj = await env.PETI_BLOBS.get(blobKey(acct.id, sha));
      if (!obj) return err("not_found", "blob tiada");
      ctx.waitUntil(touch(env, acct));
      return new Response(obj.body, { headers: { "content-type": obj.httpMetadata?.contentType || "application/octet-stream" } });
    }

    if (p === "/v1/snapshot" && request.method === "POST") {
      const b = await request.json().catch(() => ({}));
      const out = await makeSnapshot(env, acct, b);
      ctx.waitUntil(touch(env, acct));
      return json(out);
    }
    if (p === "/v1/snapshots") {
      const { results } = await env.PETI_DB.prepare("SELECT id, name, bytes, entry_count, created_at, expires_at FROM snapshots WHERE account_id = ? ORDER BY created_at DESC LIMIT 100").bind(acct.id).all();
      return json({ snapshots: results });
    }
    if (p.startsWith("/v1/snapshot/")) {
      const sid = p.split("/")[3];
      const snap = await env.PETI_DB.prepare("SELECT * FROM snapshots WHERE id = ? AND account_id = ?").bind(sid, acct.id).first();
      if (!snap) return err("not_found", "snapshot tiada");
      if (request.method === "DELETE") return json(await toolCall(env, acct, "backup_delete", { snapshot_id: sid }));
      if (snap.frozen_until && acct.plan === "free") return err("frozen", "snapshot beku — naik plan untuk pulih", { frozen_until: snap.frozen_until });
      const { results } = await env.PETI_DB.prepare("SELECT path, sha, size FROM manifest_entries WHERE snapshot_id = ?").bind(sid).all();
      const files = [];
      for (const e of results) files.push({ ...e, url: await signUrl(env, acct.id, e.sha) });
      if (results.length) await env.PETI_DB.prepare("INSERT INTO r2_ops (account_id, op, bytes, ts) VALUES (?, 'down', ?, ?)").bind(acct.id, results.reduce((n, e) => n + (e.size || 0), 0), now()).run();
      return json({ snapshot: snap, files });
    }

    return err("not_found", `route: ${request.method} ${p}`);
  },

  async scheduled(e, env, ctx) {
    ctx.waitUntil(gc(env));
    if (e.cron === "0 2 * * *") ctx.waitUntil(reminders(env));
  },
};
