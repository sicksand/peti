#!/usr/bin/env node
// peti CLI — dogfood client for the Peti MCP worker.
// usage: peti <push|list|pull|usage|snap> ...
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { homedir } from "node:os";

const BASE = process.env.PETI_URL || "https://peti-mcp.sicksand.workers.dev";
const CFG = join(homedir(), ".peti", "config.json");
const CHUNK = 18 * 1024 * 1024;

async function cfg() {
  if (!existsSync(CFG)) {
    console.error("tiada token. buat fail " + CFG + ' => {"token":"pt_..."}');
    process.exit(2);
  }
  return JSON.parse(await readFile(CFG, "utf8"));
}
const H = (t) => ({ authorization: "Bearer " + t });

async function api(tok, path, opts = {}) {
  const r = await fetch(BASE + path, { ...opts, headers: { ...H(tok), ...(opts.headers || {}) } });
  const txt = await r.text();
  let body;
  try { body = JSON.parse(txt); } catch { body = txt; }
  if (!r.ok) throw new Error(`${r.status} ${JSON.stringify(body)}`);
  return body;
}

async function walk(dir, out = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, out);
    else if (e.isFile()) out.push(p);
  }
  return out;
}

const sha = (buf) => createHash("sha256").update(buf).digest("hex");

async function push(args) {
  const { token } = await cfg();
  const root = args[0];
  if (!root) throw new Error("push <path...>");
  const files = [];
  for (const a of args) {
    const s = await stat(a);
    if (s.isDirectory()) files.push(...await walk(a));
    else files.push(a);
  }
  const entries = [];
  let sent = 0, skipped = 0;
  for (const f of files) {
    const buf = await readFile(f);
    const relRaw = relative(process.cwd(), f) || f;
    const rel = relRaw.startsWith("..") ? f : relRaw;
    if (buf.length === 0) { entries.push({ path: rel, sha: sha(buf), size: 0 }); continue; }
    if (buf.length <= CHUNK) {
      const h = sha(buf);
      const head = await api(token, "/v1/blob/" + h, { method: "HEAD" }).catch(() => null);
      if (!head?.exists) {
        await api(token, "/v1/blob?path=" + encodeURIComponent(rel), { method: "PUT", body: buf, headers: { "content-type": "application/octet-stream" } });
        sent += buf.length;
      } else skipped += buf.length;
      entries.push({ path: rel, sha: h, size: buf.length });
    } else {
      const parts = Math.ceil(buf.length / CHUNK);
      for (let i = 0; i < parts; i++) {
        const part = buf.subarray(i * CHUNK, (i + 1) * CHUNK);
        const h = sha(part);
        const head = await api(token, "/v1/blob/" + h, { method: "HEAD" }).catch(() => null);
        if (!head?.exists) {
          await api(token, "/v1/blob?path=" + encodeURIComponent(`${rel};part=${i + 1}/${parts}`), { method: "PUT", body: part, headers: { "content-type": "application/octet-stream" } });
          sent += part.length;
        } else skipped += part.length;
        entries.push({ path: `${rel};part=${i + 1}/${parts}`, sha: h, size: part.length });
      }
    }
  }
  const snap = await api(token, "/v1/snapshot", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: args.join(" "), entries }) });
  console.log(`snapshot ${snap.id} · ${entries.length} objek · ${(snap.bytes / 1048576).toFixed(1)} MB · naik ${(sent / 1048576).toFixed(1)} MB · dedupe ${(skipped / 1048576).toFixed(1)} MB · luput ${new Date(snap.expires_at * 1000).toISOString()}`);
}

async function list() {
  const { token } = await cfg();
  const r = await api(token, "/v1/snapshots");
  for (const s of r.snapshots) console.log(`${s.id}  ${new Date(s.created_at * 1000).toISOString()}  ${(s.bytes / 1048576).toFixed(1)}MB  ${s.entry_count} objek  ${s.name || ""}`);
  if (!r.snapshots.length) console.log("tiada snapshot");
}

async function pull(args) {
  const { token } = await cfg();
  const [sid, dest = "."] = args;
  if (!sid) throw new Error("pull <snapshot_id> [dir]");
  const r = await api(token, "/v1/snapshot/" + sid);
  const groups = new Map();
  for (const f of r.files) {
    const m = f.path.match(/^(.*);part=(\d+)\/(\d+)$/);
    if (m) {
      if (!groups.has(m[1])) groups.set(m[1], { parts: [], total: Number(m[3]) });
      groups.get(m[1]).parts[Number(m[2]) - 1] = f;
    } else groups.set(f.path, { parts: [f], total: 1 });
  }
  let n = 0;
  for (const [p, g] of groups) {
    const abs = join(dest, p.replace(/^(\.\.\/)+/, "").replace(/^\//, ""));
    await mkdir(dirname(abs), { recursive: true });
    const bufs = [];
    for (const part of g.parts) {
      if (!part) throw new Error("part hilang: " + p);
      const res = await fetch(part.url);
      if (!res.ok) throw new Error(`${res.status} turun gagal ${p}`);
      const b = Buffer.from(await res.arrayBuffer());
      if (sha(b) !== part.sha) throw new Error("hash tak sama: " + p);
      bufs.push(b);
    }
    await writeFile(abs, Buffer.concat(bufs));
    n++;
  }
  console.log(`restore ${n} fail ke ${dest} · semua hash disemak`);
}

async function usage() {
  const { token } = await cfg();
  const u = await api(token, "/v1/usage");
  console.log(`${(u.used_bytes / 1048576).toFixed(2)} MB / ${(u.quota_bytes / 1048576).toFixed(0)} MB · plan ${u.plan} · retensi ${u.retention_days}h`);
}

const cmd = process.argv[2];
const rest = process.argv.slice(3);
const table = { push, list, pull, usage, snap: push };
if (!table[cmd]) { console.log("peti <push|list|pull|usage>"); process.exit(1); }
table[cmd](rest).catch((e) => { console.error("RALAT: " + e.message); process.exit(1); });
