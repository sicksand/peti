// Emel peringatan hari ke-5 dan ke-6 (Brevo API) untuk akaun free.
// Dijalankan oleh cron 02:00 UTC (10:00 MY). 0 token — tiada LLM.

const MAX_PER_RUN = 100;
const DAY = 86400;

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));

export const unsubSig = (env, id) => sha256("unsub:" + id + ":" + (env.ADMIN_KEY || "x"));

const fmtSize = (b) => (b >= 1073741824 ? (b / 1073741824).toFixed(1) + " GB" : (b / 1048576).toFixed(1) + " MB");

const shell = (title, body, foot) => `<!doctype html><html lang="ms"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#f7f8f3;font:15px/1.6 -apple-system,Segoe UI,Roboto,sans-serif;color:#141414">
<div style="max-width:520px;margin:0 auto;padding:28px 20px">
<div style="font-weight:700;font-size:17px;margin-bottom:18px">peti</div>
<div style="background:#fff;border:1px solid #dfe3d3;border-radius:12px;padding:24px">
<h1 style="font-size:19px;line-height:1.35;margin:0 0 14px">${title}</h1>
${body}
<a href="__CTA__" style="display:inline-block;margin:20px 0 4px;background:#c6ff00;color:#141414;text-decoration:none;font-weight:600;padding:12px 20px;border-radius:8px">Kekalkan fail saya</a>
</div>
<p style="font-size:12.5px;color:#5a6154;margin:16px 0 0">${foot}<br>Kau terima emel ini sebab daftar akaun peti dengan alamat ini. <a href="__UNSUB__" style="color:#5a6154">Berhenti emel</a>.</p>
</div></body></html>`;

const render = (env, a, kind, n) => {
  const base = env.BASE_URL || "https://peti.sanasini.link";
  const cta = `${base}/bayar?plan=y1&utm=emel-${kind}`;
  const unsub = `${base}/unsub?u=${encodeURIComponent(a.id)}&s=${a.sig}`;
  const kb = fmtSize(a.used_bytes || 0);
  const isD5 = kind === "d5";
  const title = isD5 ? "Fail agent kau luput dalam 2 hari" : "Esok terakhir — fail kau bakal dipadam";
  const body = isD5
    ? `<p style="margin:0 0 12px">Salam. ${n} fail kau (${kb}) bakal luput dalam 2 hari lagi. Bukan disekat atau disembunyi — terus hilang dari storan. Snapshot lama pun luput masa yang sama.</p>
<p style="margin:0 0 12px">Kalau ada projek yang kau masih nak guna, ini masa terakhir untuk simpan pulih.</p>
<p style="margin:0">$15 setahun untuk 10 GB, restore tanpa had. Bayar sekali, tak ada auto-renew.</p>`
    : `<p style="margin:0 0 12px">Esok terakhir untuk akaun free kau. ${n} fail (${kb}) bakal dipadam bersama snapshot.</p>
<p style="margin:0 0 12px">Kalau kau guna peti untuk kerja sebenar, $15 setahun untuk 10 GB lebih murah daripada setup semula.</p>
<p style="margin:0">Satu bayaran, satu tahun, tak ada langganan berulang.</p>`;
  return {
    subject: isD5 ? "Fail agent kau luput dalam 2 hari" : "Esok terakhir — 10 GB setahun $15",
    html: shell(title, body, `Akaun ${a.email}`).replace("__CTA__", cta).replace("__UNSUB__", unsub),
    text: `${title}\n\nSalam. ${n} fail kau (${kb})${isD5 ? " bakal luput dalam 2 hari" : " bakal dipadam esok"}. Snapshot lama pun luput masa yang sama.\n\n$15 setahun untuk 10 GB, restore tanpa had. Bayar sekali, tak ada auto-renew: ${cta}\n\nBerhenti emel: ${unsub}`,
    unsub,
  };
};

const send = async (env, to, msg) => {
  const from = env.MAIL_FROM || "hello@peti.sanasini.link";
  const m = from.match(/^(.*)<(.+)>$/);
  const sender = { name: (m ? m[1] : "peti").trim() || "peti", email: (m ? m[2] : from).trim() };
  const r = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender,
      to: [{ email: to }],
      replyTo: { email: env.MAIL_REPLY || "shafiq@sanasini.link" },
      subject: msg.subject,
      htmlContent: msg.html,
      textContent: msg.text,
      headers: msg.unsub ? { "List-Unsubscribe": "<" + msg.unsub + ">" } : {},
      tags: ["peti-lifecycle"],
    }),
  });
  if (!r.ok) throw new Error("brevo " + r.status + " " + (await r.text()).slice(0, 140));
  return r.json();
};

export async function testSend(env, to, kind, acc) {
  const n = acc ? (await env.PETI_DB.prepare("SELECT COUNT(*) n FROM blobs WHERE account_id = ?").bind(acc.id).first()).n : 0;
  const a = { id: acc ? acc.id : "test", email: acc ? acc.email : to, used_bytes: acc ? acc.used_bytes : 0 };
  a.sig = await unsubSig(env, a.id);
  const msg = render(env, a, kind, n);
  try {
    const r = await send(env, to, msg);
    return { ok: true, kind, to, id: r && (r.messageId || null) };
  } catch (e) {
    return { ok: false, kind, to, error: String(e).slice(0, 200) };
  }
}

export async function reminders(env) {
  if (!env.BREVO_API_KEY) return { skipped: "no_key" };
  const now = Math.floor(Date.now() / 1000);
  const out = { sent: 0, failed: 0 };
  for (const [kind, from, to] of [["d5", 5 * DAY, 6 * DAY], ["d6", 6 * DAY, 7 * DAY]]) {
    const { results } = await env.PETI_DB.prepare(
      `SELECT a.id, a.email, a.used_bytes FROM accounts a
       WHERE a.email IS NOT NULL AND a.email_optout = 0 AND a.plan = 'free'
         AND a.created_at <= ? AND a.created_at > ?
         AND NOT EXISTS (SELECT 1 FROM emails e WHERE e.account_id = a.id AND e.kind = ?)
       ORDER BY a.created_at LIMIT ?`
    ).bind(now - from, now - to, kind, MAX_PER_RUN).all();
    for (const a of results) {
      const { n } = await env.PETI_DB.prepare("SELECT COUNT(*) n FROM blobs WHERE account_id = ?").bind(a.id).first();
      a.sig = await unsubSig(env, a.id);
      try {
        await send(env, a.email, render(env, a, kind, n));
        await env.PETI_DB.prepare("INSERT OR IGNORE INTO emails (account_id, kind, sent_at) VALUES (?,?,?)").bind(a.id, kind, now).run();
        out.sent++;
      } catch (e) {
        await env.PETI_DB.prepare("INSERT INTO events (account_id, kind, detail, ts) VALUES (?, 'email_fail', ?, ?)").bind(a.id, kind + " " + String(e).slice(0, 100), now).run();
        out.failed++;
      }
    }
  }
  return out;
}

export async function preview(env, id, kind) {
  const a = await env.PETI_DB.prepare("SELECT id, email, used_bytes FROM accounts WHERE id = ?").bind(id).first();
  if (!a) return { error: "akaun tiada" };
  a.sig = await unsubSig(env, a.id);
  const { n } = await env.PETI_DB.prepare("SELECT COUNT(*) n FROM blobs WHERE account_id = ?").bind(a.id).first();
  return render(env, a, kind === "d6" ? "d6" : "d5", n);
}

export async function unsubPage(env, u, s) {
  if (!u || !s) return { ok: false, html: "<p>Pautan tak lengkap.</p>" };
  const want = await unsubSig(env, u);
  if (want !== s) return { ok: false, html: "<p>Tandatangan tak sepadan.</p>" };
  await env.PETI_DB.prepare("UPDATE accounts SET email_optout = 1 WHERE id = ?").bind(u).run();
  return {
    ok: true,
    html: `<p><b>Dah berhenti.</b> Akaun ini tak akan terima emel peringatan lagi. Fail kau kekal sampai luput.</p><p style="margin-top:14px"><a href="${env.BASE_URL || ""}/profil">Kembali ke profil</a></p>`,
  };
}
