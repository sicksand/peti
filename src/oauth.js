// OAuth masuk: Google dan GitHub. Tiada pustaka — semua manual.
const CONF = {
  google: {
    auth: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
    idEnv: "GOOGLE_ID", secretEnv: "GOOGLE_SECRET",
  },
  github: {
    auth: "https://github.com/login/oauth/authorize",
    token: "https://github.com/login/oauth/access_token",
    scope: "read:user user:email",
    idEnv: "GH_ID", secretEnv: "GH_SECRET",
  },
};

const rnd = () => crypto.randomUUID().replace(/-/g, "");
const redir = (env, provider) => `${env.BASE_URL}/v1/auth/${provider}/cb`;

export async function start(env, provider, next) {
  const c = CONF[provider];
  if (!c || !env[c.idEnv]) return null;
  const state = rnd();
  await env.PETI_DB.prepare("INSERT INTO oauth_state (state, provider, next, ts) VALUES (?,?,?,?)")
    .bind(state, provider, (next || "/profil").slice(0, 80), Math.floor(Date.now() / 1000)).run();
  const u = new URL(c.auth);
  u.searchParams.set("client_id", env[c.idEnv]);
  u.searchParams.set("redirect_uri", redir(env, provider));
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", c.scope);
  u.searchParams.set("state", state);
  if (provider === "google") u.searchParams.set("prompt", "select_account");
  return u.toString();
}

async function token(env, provider, code) {
  const c = CONF[provider];
  const r = await fetch(c.token, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
    body: new URLSearchParams({
      client_id: env[c.idEnv], client_secret: env[c.secretEnv],
      code, redirect_uri: redir(env, provider), grant_type: "authorization_code",
    }),
  });
  const d = await r.json().catch(() => ({}));
  return d.access_token || null;
}

async function profile(provider, at) {
  const h = { authorization: `Bearer ${at}`, "user-agent": "peti", accept: "application/json" };
  if (provider === "google") {
    const d = await (await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: h })).json();
    if (!d.email) return null;
    return { pid: String(d.sub), email: String(d.email).toLowerCase(), name: (d.name || d.email.split("@")[0]).slice(0, 40), verified: d.email_verified !== false };
  }
  const u = await (await fetch("https://api.github.com/user", { headers: h })).json();
  if (!u.id) return null;
  let email = u.email ? String(u.email).toLowerCase() : "";
  let verified = false;
  const list = await (await fetch("https://api.github.com/user/emails", { headers: h })).json().catch(() => []);
  if (Array.isArray(list)) {
    const p = list.find((e) => e.primary && e.verified) || list.find((e) => e.verified);
    if (p) { email = String(p.email).toLowerCase(); verified = true; }
  }
  if (!email || !verified) return null;
  return { pid: String(u.id), email, name: (u.name || u.login || email.split("@")[0]).slice(0, 40), verified };
}

export async function cb(env, provider, request, dep) {
  const u = new URL(request.url);
  const code = u.searchParams.get("code");
  const state = u.searchParams.get("state");
  const bad = (m) => new Response(null, { status: 302, headers: { location: `/masuk?e=${encodeURIComponent(m)}`, "cache-control": "no-store" } });
  if (!code || !state) return bad("oauth_batal");
  const st = await env.PETI_DB.prepare("SELECT * FROM oauth_state WHERE state = ? AND provider = ?").bind(state, provider).first();
  if (!st || Math.floor(Date.now() / 1000) - st.ts > 600) return bad("oauth_luput");
  await env.PETI_DB.prepare("DELETE FROM oauth_state WHERE state = ?").bind(state).run();

  const at = await token(env, provider, code);
  if (!at) return bad("oauth_token");
  const pr = await profile(provider, at);
  if (!pr) return bad("oauth_emel");

  const DB = env.PETI_DB;
  let acc = (await DB.prepare("SELECT a.* FROM oauth o JOIN accounts a ON a.id = o.account_id WHERE o.provider = ? AND o.provider_id = ?").bind(provider, pr.pid).first());
  if (!acc) {
    acc = await DB.prepare("SELECT * FROM accounts WHERE email = ?").bind(pr.email).first();
    if (acc) {
      await DB.prepare("INSERT OR IGNORE INTO oauth (provider, provider_id, account_id, created_at) VALUES (?,?,?,?)")
        .bind(provider, pr.pid, acc.id, Math.floor(Date.now() / 1000)).run();
    } else {
      const id = rnd().slice(0, 12), t = `pt_${rnd()}${rnd()}`, ag = `pt_${rnd()}${rnd()}`;
      const ip = request.headers.get("cf-connecting-ip") || "?";
      await DB.batch([
        DB.prepare("INSERT INTO accounts (id, name, email, created_at) VALUES (?,?,?,?)").bind(id, pr.name, pr.email, Math.floor(Date.now() / 1000)),
        DB.prepare("INSERT INTO oauth (provider, provider_id, account_id, created_at) VALUES (?,?,?,?)").bind(provider, pr.pid, id, Math.floor(Date.now() / 1000)),
        DB.prepare("INSERT INTO tokens (hash, account_id, label, created_at) VALUES (?,?,?,?)").bind(await dep.sha256hex(t), id, "owner", Math.floor(Date.now() / 1000)),
        DB.prepare("INSERT INTO agents (id, account_id, name, token_hash, created_at) VALUES (?,?,?,?,?)").bind(rnd().slice(0, 12), id, "utama", await dep.sha256hex(ag), Math.floor(Date.now() / 1000)),
        DB.prepare("INSERT INTO signups (ip, account_id, ts) VALUES (?,?,?)").bind(ip, id, Math.floor(Date.now() / 1000)),
        DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'signup', ?, ?)").bind(id, `${provider}:${pr.email}`, Math.floor(Date.now() / 1000)),
      ]);
      acc = { id };
    }
  }
  const sid = await dep.newSession(env, request, acc.id);
  return new Response(null, { status: 302, headers: { location: st.next || "/profil", "set-cookie": dep.setSessionCookie(sid), "cache-control": "no-store" } });
}
