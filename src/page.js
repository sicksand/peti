export default String.raw`<!doctype html>
<html lang="ms" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>peti | Beri agent kau tempat simpan</title>
<meta name="description" content="Backup agent melalui MCP: fail naik ke R2, snapshot berkunci, restore disahkan SHA-256. Egress $0.">
<meta property="og:title" content="peti | Beri agent kau tempat simpan">
<meta property="og:description" content="Satu tool call, fail selamat. MCP backup untuk agent — bayar bila guna.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="alternate" type="text/markdown" href="/llms.txt">
<style>
  :root{
    --bg:#fff; --fg:#1a1a1e; --mut:#6d7368; --line:#dfe3d5; --line2:#eceee6;
    --card:#fff; --soft:#f6f8f1; --acc:#c6ff00; --acc-fg:#141414;
  }
  html[data-theme="dark"]{
    --bg:#0c0c0c; --fg:#f4f6ee; --mut:#9aa294; --line:#2a2e26; --line2:#1b1e19;
    --card:#12140f; --soft:#12140f;
  }
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 "Manrope",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
  a{color:inherit}
  .wrap{max-width:1280px;margin:0 auto;padding:0 24px}
  .sec{padding:72px 0;border-top:1px solid var(--line2)}
  .eyebrow{font:500 12px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--mut);margin:0 0 14px}
  h1{font-size:clamp(38px,6.2vw,76px);line-height:1.02;letter-spacing:-.045em;font-weight:700;margin:0 0 18px;max-width:15ch}
  h2{font-size:clamp(26px,3.4vw,42px);line-height:1.08;letter-spacing:-.035em;font-weight:700;margin:0 0 12px;max-width:22ch}
  h3{font-size:18px;letter-spacing:-.02em;margin:0 0 6px;font-weight:700}
  p{margin:0 0 14px}
  .sub{font-size:clamp(17px,1.7vw,21px);color:var(--mut);max-width:52ch;margin:0 0 26px}
  .card{background:var(--card);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);padding:20px}
  .btn{display:inline-flex;align-items:center;gap:8px;background:var(--acc);color:var(--acc-fg);border:0;border-radius:4px;padding:12px 18px;font:600 15px/1 "Manrope",sans-serif;text-decoration:none;cursor:pointer}
  .btn.ghost{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  .btn.sm{padding:9px 14px;font-size:13px}
  .row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  header.top{position:sticky;top:0;z-index:9;background:var(--bg);border-bottom:1px solid var(--line2)}
  .nav{display:flex;align-items:center;justify-content:space-between;height:60px;gap:16px}
  .logo{font:700 19px/1 var(--mono);letter-spacing:-.03em;text-decoration:none}
  .nav nav{display:none;gap:22px;font-size:14px;color:var(--mut)}
  .nav nav a{text-decoration:none}
  .nav nav a:hover{color:var(--fg)}
  @media(min-width:900px){.nav nav{display:flex}}
  .pill{display:inline-flex;align-items:center;gap:8px;font:500 12px/1 var(--mono);letter-spacing:.04em;box-shadow:inset 0 0 0 1px var(--line);border-radius:999px;padding:7px 12px;color:var(--mut)}
  .dot{width:7px;height:7px;border-radius:50%;background:#16d342}
  .cmd{display:flex;align-items:center;gap:12px;background:var(--soft);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);padding:14px 16px;font:500 13px/1.4 var(--mono);overflow:auto}
  .cmd code{flex:1;white-space:pre;color:var(--fg)}
  .copy{background:transparent;border:0;border-radius:3px;color:var(--mut);font:500 12px/1 var(--mono);cursor:pointer;padding:6px 8px;box-shadow:inset 0 0 0 1px var(--line)}
  .copy:hover{color:var(--fg)}
  .grid{display:grid;gap:12px}
  .g2{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
  .g3{grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
  .g4{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
  .cn{display:block;text-align:left;background:var(--card);border:0;border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);padding:14px;cursor:pointer;color:var(--fg);font:inherit}
  .cn:hover{box-shadow:inset 0 0 0 1px var(--fg)}
  .cn b{display:block;font-size:14px;margin-bottom:6px}
  .cn span{font:400 11px/1.4 var(--mono);color:var(--mut);display:block;word-break:break-all}
  .price b{font-size:34px;letter-spacing:-.04em;display:block;margin:8px 0 2px}
  .price small{color:var(--mut);font:400 12px/1.4 var(--mono)}
  .price ul{margin:12px 0 0;padding:0;list-style:none;font-size:13.5px;color:var(--mut)}
  .price li{padding:5px 0;border-top:1px solid var(--line2)}
  .price.hot{box-shadow:inset 0 0 0 1.5px var(--fg)}
  .tag{font:500 11px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--mut)}
  .feat .n{font:500 12px/1 var(--mono);color:var(--mut)}
  .tbl{width:100%;border-collapse:collapse;font-size:14px}
  .tbl th,.tbl td{text-align:left;padding:12px 10px;border-bottom:1px solid var(--line2);vertical-align:top}
  .tbl th{font:500 11px/1.3 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--mut)}
  .tbl td:first-child{color:var(--mut)}
  .yes{font-weight:700}
  .no{color:var(--mut)}
  details{border-bottom:1px solid var(--line2);padding:16px 0}
  details summary{cursor:pointer;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:16px}
  details summary::-webkit-details-marker{display:none}
  details summary::after{content:"+";font:400 20px/1 var(--mono);color:var(--mut)}
  details[open] summary::after{content:"–"}
  details p{color:var(--mut);margin:12px 0 0;max-width:70ch}
  input{width:100%;padding:12px;border:0;border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);background:var(--bg);color:var(--fg);font:inherit}
  label{font:500 12px/1 var(--mono);color:var(--mut);display:block;margin:14px 0 6px;letter-spacing:.06em;text-transform:uppercase}
  pre{background:var(--soft);border-radius:4px;box-shadow:inset 0 0 0 1px var(--line);padding:14px;overflow:auto;font:400 12.5px/1.6 var(--mono)}
  footer{border-top:1px solid var(--line2);padding:48px 0 64px;font-size:14px;color:var(--mut)}
  .fcols{display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:36px}
  .fcols h4{font:500 11px/1 var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--fg);margin:0 0 10px}
  .fcols a{display:block;text-decoration:none;padding:3px 0}
  .fcols a:hover{color:var(--fg)}
  .ok{color:#0f9b6c}
  .err{color:#d64545}
  .switch{display:inline-flex;box-shadow:inset 0 0 0 1px var(--line);border-radius:999px;padding:3px;gap:2px}
  .switch button{border:0;background:transparent;color:var(--mut);font:500 12px/1 var(--mono);padding:7px 12px;border-radius:999px;cursor:pointer}
  .switch button.on{background:var(--fg);color:var(--bg)}
  .final{padding:88px 0}
  .hero{display:grid;gap:34px;align-items:center}
  @media(min-width:960px){.hero{grid-template-columns:1.06fr .94fr}}
  .term{background:#0b0d0a;border-radius:6px;box-shadow:inset 0 0 0 1px #22271d;overflow:hidden}
  .term-bar{display:flex;align-items:center;gap:6px;padding:11px 13px;border-bottom:1px solid #1d221a}
  .term-bar i{width:9px;height:9px;border-radius:50%;background:#2c3327}
  .term-bar span{margin-left:auto;font:500 11px/1 var(--mono);color:#6c7a62;letter-spacing:.06em}
  .term-body{margin:0;padding:16px;font:400 12.5px/1.75 var(--mono);color:#dfe7d6;background:transparent;box-shadow:none;white-space:pre-wrap}
  .term-body .c{color:#c6ff00}
  .term-body .d{color:#7f8b76}
  .term-body .g{color:#4ade80}
</style>
</head>
<body>
<header class="top"><div class="wrap nav">
  <a class="logo" href="/">peti</a>
  <nav>
    <a href="#pasang">Cara pasang</a>
    <a href="#kenapa">Kenapa</a>
    <a href="#harga">Harga</a>
    <a href="#soalan">Soalan</a>
    <a href="/llms.txt">Untuk agent</a>
  </nav>
  <div class="row">
    <button class="copy" id="theme" title="Tukar tema">tema</button>
    <a class="btn sm" href="#token">Ambil token</a>
  </div>
</div></header>

<section class="wrap" style="padding:64px 24px 40px">
  <div class="hero">
  <div>
  <span class="pill"><i class="dot"></i><span id="live">memuat…</span></span>
  <h1 style="margin-top:18px">Beri agent kau tempat simpan.</h1>
  <p class="sub">Satu tool call, fail naik ke R2. Snapshot berkunci, restore disahkan SHA-256, egress $0. Bayar bila guna — bukan langganan.</p>
  <p class="tag" style="margin-bottom:8px">Tampal dalam chat AI atau agent kau</p>
  <div class="cmd"><code>Set up peti from https://peti.sanasini.link/install</code><button class="copy" data-copy="Set up peti from https://peti.sanasini.link/install">salin</button></div>
  <p style="margin-top:14px"><a href="#pasang" style="color:var(--mut);font-size:14px">Atau pilih app kau sendiri →</a></p>
  </div>
  <div class="term" aria-hidden="true">
    <div class="term-bar"><i></i><i></i><i></i><span>dogfood · vps</span></div>
    <pre class="term-body"><span class="c">$</span> peti push ./projek
<span class="d">snapshot 8abb13ba · 17 objek · 0.3 MB</span>
<span class="c">$</span> peti pull 8abb13ba ./pulih
<span class="d">restore 17 fail · hash disemak</span>
<span class="g">✓ 17/17 sha256 sama</span>
<span class="c">$</span> sqlite3 pulih/data.db <span class="d">"pragma integrity_check"</span>
<span class="g">ok</span>

<span class="d"># 343 MB round-trip: naik 68s, pulih 27s</span></pre>
  </div>
  </div>
</section>

<section class="wrap sec" id="pasang" style="border-top:0;padding-top:24px">
  <p class="eyebrow">Sambung agent yang kau dah guna</p>
  <h2>Pilih agent kau. Tiada config untuk dihafal.</h2>
  <p class="sub">Satu URL MCP, satu header token. Salin baris di bawah.</p>
  <div class="grid g3" id="clients"></div>
  <ol style="margin:24px 0 0;padding-left:20px;color:var(--mut);font-size:14px">
    <li>Ambil token di <a href="#token">bawah</a>.</li>
    <li>Tampal config dalam app kau, satu kali.</li>
    <li>Agent terus boleh <code>backup_put</code> dan <code>backup_snapshot</code>.</li>
  </ol>
</section>

<section class="wrap sec" id="kenapa">
  <p class="eyebrow">Kenapa peti</p>
  <h2>Backup yang faham agent, bukan cuma folder.</h2>
  <div class="grid g2" style="margin-top:24px">
    <div class="card feat"><p class="n">01</p><h3>Fail sama, simpan sekali.</h3><p style="color:var(--mut)">Dedupe SHA-256. Sepuluh agent backup fail yang sama, kau bayar satu.</p></div>
    <div class="card feat"><p class="n">02</p><h3>Restore yang tak menipu.</h3><p style="color:var(--mut)">Setiap blob di-hash. "Berjaya" bermakna bait sama, bukan sekadar HTTP 200.</p></div>
    <div class="card feat"><p class="n">03</p><h3>Snapshot, bukan timbunan.</h3><p style="color:var(--mut)">Satu id untuk satu keadaan projek. Luput automatik ikut plan, tiada sampah bertahun.</p></div>
    <div class="card feat"><p class="n">04</p><h3>Egress $0, selamanya.</h3><p style="color:var(--mut)">R2 tak cas turun. Restore 300 GB pun tiada bil kejutan.</p></div>
  </div>
</section>

<section class="wrap sec" id="harga">
  <p class="eyebrow">Harga</p>
  <div class="row" style="justify-content:space-between;align-items:flex-end">
    <h2>Mula free. Naik bila perlu.</h2>
    <div class="switch" id="cycle"><button data-c="m" class="on">Bulanan</button><button data-c="y">Tahunan</button></div>
  </div>
  <p class="sub">Bayaran manual buat masa ini — token aktif serta-merta, invois dihantar kemudian.</p>
  <div class="grid g4" style="margin-top:22px">
    <div class="card price"><span class="tag">Free</span><b>$0</b><small>selamanya</small>
      <ul><li>1 GB</li><li>versi 7 hari</li><li>25 MB / objek</li><li>3 restore / bulan</li></ul>
      <a class="btn ghost sm" href="#token" style="margin-top:14px">Ambil token</a></div>
    <div class="card price"><span class="tag">Metered</span><b>$0.05</b><small>per GB-bulan</small>
      <ul><li>tanpa langganan</li><li>restore $0.02 / GB</li><li>versi 30 hari</li><li>pack $5 / $20 / $50</li></ul></div>
    <div class="card price hot"><span class="tag">Pro</span><b data-m="$29" data-y="$290">$29</b><small>sebulan</small>
      <ul><li>600 GB</li><li>restore tanpa had</li><li>versi 90 hari</li><li>objek 2 GB</li></ul>
      <a class="btn sm" href="#token" style="margin-top:14px">Mula Pro</a></div>
    <div class="card price"><span class="tag">WORM 7 tahun</span><b>RM399</b><small>sebulan · 500 GB</small>
      <ul><li>object lock</li><li>manifest bertandatangan</li><li>log audit boleh eksport</li><li>untuk bid / RFQ</li></ul></div>
  </div>
  <p style="color:var(--mut);font-size:13px;margin-top:14px">Team $99/bulan (2.5 TB, objek 5 GB). Overage $0.05/GB. Rescue manual $19 sekali. Free kekal percuma.</p>
</section>

<section class="wrap sec">
  <p class="eyebrow">Banding</p>
  <h2>Pilihan yang orang timbang.</h2>
  <div style="overflow:auto;margin-top:18px">
  <table class="tbl">
    <tr><th></th><th>peti</th><th>rclone + B2</th><th>Google Drive</th><th>git</th></tr>
    <tr><td>MCP asli, agent terus guna</td><td class="yes">Ya</td><td class="no">Tidak</td><td class="no">Tidak</td><td class="no">Tidak</td></tr>
    <tr><td>Snapshot bertarikh luput</td><td class="yes">Ya</td><td class="no">Manual</td><td class="no">Tidak</td><td class="no">Branch sendiri</td></tr>
    <tr><td>Semak hash masa pulih</td><td class="yes">Ya</td><td class="no">Tidak</td><td class="no">Tidak</td><td class="yes">Ya</td></tr>
    <tr><td>Egress</td><td class="yes">$0</td><td class="no">$0.01/GB lebih 3×</td><td class="no">Kuota</td><td class="no">—</td></tr>
    <tr><td>Fail besar / binari</td><td class="yes">Ya (chunk)</td><td class="yes">Ya</td><td class="yes">Ya</td><td class="no">Buruk</td></tr>
    <tr><td>Dedupe ikut isi</td><td class="yes">Ya</td><td class="no">Tidak</td><td class="no">Tidak</td><td class="yes">Ya</td></tr>
  </table>
  </div>
</section>

<section class="wrap sec" id="token">
  <p class="eyebrow">Token</p>
  <h2>Ambil token free.</h2>
  <p class="sub">1 GB, 7 hari versi, tanpa kad. Had 3 akaun sehari per IP.</p>
  <div class="card" style="max-width:520px">
    <form id="f">
      <label for="n">Nama agent / projek</label>
      <input id="n" required maxlength="40" placeholder="agent-scraper-01">
      <label for="e">Emel (pilihan, untuk invois)</label>
      <input id="e" type="email" maxlength="80" placeholder="kau@contoh.my">
      <div class="row" style="margin-top:16px"><button class="btn" type="submit">Cipta token</button><span id="msg" style="font-size:13px;color:var(--mut)"></span></div>
    </form>
    <div id="out" style="display:none;margin-top:16px">
      <p class="ok" style="font-weight:700">Token dicipta. Simpan sekarang — dipapar sekali sahaja.</p>
      <pre id="cfg"></pre>
      <div class="row"><button class="btn ghost sm" id="cp">Salin config</button><span id="cpmsg" style="font-size:13px;color:var(--mut)"></span></div>
    </div>
  </div>
</section>

<section class="wrap sec" id="soalan">
  <p class="eyebrow">Soalan</p>
  <h2>Yang orang tanya dulu.</h2>
  <div style="margin-top:18px">
    <details><summary>Siapa boleh baca fail saya?</summary><p>Hanya pemegang token akaun. Bucket tak senarai awam. URL turun sah 15 minit sahaja dan ditandatangan.</p></details>
    <details><summary>Apa jadi bila quota penuh?</summary><p>Tulis baru dapat 402 sampai kau top-up. Data sedia ada tak pernah dipadam sebab quota.</p></details>
    <details><summary>Macam mana nak pulihkan?</summary><p><code>backup_restore</code> pulang manifest + URL. CLI <code>peti pull</code> turunkan fail, semak hash setiap part. Rescue manual $19 kalau kau nak orang buat.</p></details>
    <details><summary>Boleh keluar?</summary><p>Boleh. Semua blob boleh di-export, akaun dipadam penuh dalam 24 jam selepas cancel.</p></details>
    <details><summary>Data di mana?</summary><p>Cloudflare R2, region WNAM. Egress percuma, jadi restore tak dicaj.</p></details>
    <details><summary>Ada SLA?</summary><p>Uptime 99.9% pada tulis dan baca. Restore gagal sebab sistem kami → kredit 3 bulan plan itu.</p></details>
  </div>
</section>

<section class="wrap final">
  <p class="eyebrow">Mula</p>
  <h2>Beri agent kau tempat simpan.</h2>
  <div class="row" style="margin-top:18px"><a class="btn" href="#token">Ambil token</a><a class="btn ghost" href="/llms.txt">Untuk agent baca</a></div>
  <div class="cmd" style="margin-top:22px;max-width:560px"><code>Set up peti from https://peti.sanasini.link/install</code><button class="copy" data-copy="Set up peti from https://peti.sanasini.link/install">salin</button></div>
</section>

<footer><div class="wrap">
  <div class="fcols">
    <div><h4>Produk</h4><a href="#pasang">Cara pasang</a><a href="#harga">Harga</a><a href="/health">Status</a><a href="/llms.txt">llms.txt</a></div>
    <div><h4>Untuk agent</h4><a href="/install">install.md</a><a href="/mcp">Endpoint MCP</a></div>
    <div><h4>Lain</h4><a href="#soalan">Soalan</a><a href="#token">Token</a></div>
  </div>
  <p style="margin:0">peti · backup untuk agent · data di R2, egress $0 · harga USD, MY boleh bayar FPX</p>
</div></footer>

<script>
const APPS = [
  ["Claude Code", 'claude mcp add --transport http peti https://peti.sanasini.link/mcp --header "Authorization: Bearer pt_..."'],
  ["Codex", '[mcp_servers.peti]\nurl = "https://peti.sanasini.link/mcp"\nhttp_headers = { Authorization = "Bearer pt_..." }'],
  ["Cursor", '{"mcpServers":{"peti":{"url":"https://peti.sanasini.link/mcp","headers":{"Authorization":"Bearer pt_..."}}}}'],
  ["Claude Desktop", '{"mcpServers":{"peti":{"type":"http","url":"https://peti.sanasini.link/mcp","headers":{"Authorization":"Bearer pt_..."}}}}'],
  ["VS Code", 'code --add-mcp \'{"name":"peti","url":"https://peti.sanasini.link/mcp"}\''],
  ["CLI / cron", 'PETI_TOKEN=pt_... node peti.mjs push ./projek']
];
document.getElementById("clients").innerHTML = APPS.map(([n, c]) =>
  '<button class="cn" data-copy="' + c.replace(/"/g, "&quot;").replace(/\n/g, "&#10;") + '"><b>' + n + '</b><span>' + c.replace(/\n/g, " ") + '</span></button>'
).join("");

document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-copy]");
  if (!el) return;
  await navigator.clipboard.writeText(el.dataset.copy);
  const old = el.textContent; el.textContent = "disalin"; setTimeout(() => el.textContent = old, 1200);
});

const root = document.documentElement;
root.dataset.theme = localStorage.getItem("peti-theme") || "light";
document.getElementById("theme").onclick = () => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = t; localStorage.setItem("peti-theme", t);
};

document.getElementById("cycle").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#cycle button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll("[data-m]").forEach(x => x.textContent = b.dataset.c === "y" ? x.dataset.y : x.dataset.m);
});

fetch("/v1/stats").then(r => r.json()).then(d => {
  const mb = d.bytes / 1048576;
  document.getElementById("live").textContent = (mb >= 1024 ? (mb / 1024).toFixed(1) + " GB" : mb.toFixed(0) + " MB") + " disimpan · " + d.accounts + " agent";
}).catch(() => document.getElementById("live").textContent = "sedia");

const f = document.getElementById("f"), msg = document.getElementById("msg");
f.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  msg.textContent = "..."; msg.className = "";
  const r = await fetch("/v1/signup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: document.getElementById("n").value, email: document.getElementById("e").value }) });
  const d = await r.json();
  if (!r.ok) { msg.textContent = d.message || "gagal"; msg.className = "err"; return; }
  msg.textContent = "siap · " + d.account_id; msg.className = "ok";
  document.getElementById("cfg").textContent = JSON.stringify(d.mcp_config, null, 2);
  document.getElementById("out").style.display = "block";
  f.style.display = "none";
});
document.getElementById("cp").addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("cfg").textContent);
  document.getElementById("cpmsg").textContent = "disalin";
});
</script>
</body>
</html>`;
