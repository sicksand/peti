const CSS = `
  :root{--bg:#fff;--fg:#141414;--mut:#5a6154;--mut2:#6b7566;--line:#d4dac2;--acc:#c6ff00;--acc-fg:#141414;--card:#fff;--sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--r:4px}
  @media(prefers-color-scheme:dark){:root{--bg:#0c0c0c;--fg:#f4f6ee;--mut:#c3ccbd;--mut2:#9aa694;--line:#3a4232;--card:#171b13}}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);font:400 16px/1.6 var(--sans)}
  .wrap{max-width:460px;margin:0 auto;padding:32px 18px 64px}
  .top{margin-bottom:20px}
  .logo{font-weight:700;letter-spacing:-.03em;text-decoration:none;font-size:19px}
  h1{font-size:24px;letter-spacing:-.02em;margin:0 0 6px}
  p{margin:0 0 12px;color:var(--mut)}
  label{display:block;font-size:13px;color:var(--mut2);margin:14px 0 5px}
  input{width:100%;padding:12px;border:0;border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line);background:var(--bg);color:var(--fg);font:inherit;min-height:46px}
  button{font:600 15px/1 var(--sans);min-height:46px;width:100%;padding:0 16px;border-radius:var(--r);border:0;background:var(--acc);color:var(--acc-fg);cursor:pointer}
  button.ghost{background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  button:disabled{opacity:.55}
  .card{background:var(--card);border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line);padding:18px}
  code{font:400 12.5px/1.5 ui-monospace,monospace;overflow-wrap:anywhere}
  .m{font-size:13px;color:var(--mut2)}
  .err{color:#c0392b}
  .ok{color:#0b7d55}
  @media(prefers-color-scheme:dark){.err{color:#ff8a8a}.ok{color:#4ade80}}
  .hide{display:none}
  .row{display:flex;gap:8px;margin-top:16px}
  .tabs{display:flex;gap:6px;margin:0 0 18px}
  .tabs button{width:auto;min-height:42px;padding:0 14px;background:transparent;color:var(--mut);box-shadow:inset 0 0 0 1px var(--line)}
  .tabs button.on{background:var(--fg);color:var(--bg);box-shadow:none}
  .code{font:600 20px/1.2 ui-monospace,monospace;letter-spacing:.12em}
`;

const SOCSS = `
.soc{display:grid;gap:8px;margin-bottom:16px}
.sbtn{display:flex;align-items:center;justify-content:center;gap:10px;height:44px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--fg);font:500 14px/1 var(--sans);text-decoration:none}
.sbtn svg{width:18px;height:18px}
.sbtn:hover{background:var(--line2)}
.orsep{display:flex;align-items:center;gap:10px;color:var(--mut2);font-size:12px;margin:0 0 14px}
.orsep:before,.orsep:after{content:"";flex:1;height:1px;background:var(--line2)}
`;

const HEAD = (title) => `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>${CSS}${SOCSS}</style></head>`;

const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const form = (soc = {}) => `
  ${(soc.g || soc.h) ? `<div class="soc">${soc.g ? `<a class="sbtn" href="/v1/auth/google/start?next=/profil"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.2c0-.8-.1-1.6-.2-2.3H12v4.5h6.2a5.4 5.4 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.6Z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.7-2.9c-1 .7-2.3 1.1-3.6 1.1a6.5 6.5 0 0 1-6.1-4.4H2v3a11 11 0 0 0 10 6Z"/><path fill="#FBBC05" d="M5.9 14.1a6.6 6.6 0 0 1 0-4.2v-3H2a11 11 0 0 0 0 10.2l3.9-3Z"/><path fill="#EA4335" d="M12 5.4c1.7 0 3.2.6 4.4 1.7l3.2-3.2A11 11 0 0 0 2 6.9l3.9 3A6.5 6.5 0 0 1 12 5.4Z"/></svg>Teruskan dengan Google</a>` : ""}${soc.h ? `<a class="sbtn" href="/v1/auth/github/start?next=/profil"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.2.6-1.4-2.2-.3-4.6-1.1-4.6-5a4 4 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .9-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a4 4 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"/></svg>Teruskan dengan GitHub</a>` : ""}</div><div class="orsep"><span>atau guna emel</span></div>` : ""}
  <div class="tabs"><button id="t-in" type="button">Masuk</button><button id="t-up" type="button" class="on">Daftar</button></div>
  <label for="e">Emel</label><input id="e" type="email" autocomplete="email" maxlength="80">
  <label for="p">Kata laluan (min 10 aksara)</label><input id="p" type="password" autocomplete="current-password" minlength="10">
  <div id="nameWrap"><label for="n">Nama</label><input id="n" type="text" maxlength="40" autocomplete="nickname"></div>
  <label class="m" style="display:flex;gap:8px;align-items:flex-start;margin-top:14px"><input id="c" type="checkbox" style="width:20px;height:20px;min-height:0;margin-top:2px"> <span>Setuju Terma dan Privasi.</span></label>
  <div class="row"><button id="go" type="button">Daftar dan teruskan</button></div>
  <p class="m err" id="msg" role="status" style="margin-top:12px"></p>
  <p class="m" style="margin-top:18px"><a href="/masuk">halaman masuk biasa</a></p>`;

const JS = (code, start = "up") => `
const BUILD="b15";
(()=>{const u=new URL(location);if(u.searchParams.get("v")!==BUILD){u.searchParams.set("v",BUILD);location.replace(u.toString())}})();
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
const code=${JSON.stringify(code)};
const $=(id)=>document.getElementById(id);
let mode="up";
const setMode=(m)=>{ if(!$("t-in")) return; mode=m;$("t-in").classList.toggle("on",m==="in");$("t-up").classList.toggle("on",m==="up");$("nameWrap").classList.toggle("hide",m==="in");$("c").parentElement.classList.toggle("hide",m==="in");$("go").textContent=m==="in"?"Masuk":"Daftar dan teruskan";$("p").autocomplete=m==="in"?"current-password":"new-password"};
$("t-in")?.addEventListener("click",()=>setMode("in")); $("t-up")?.addEventListener("click",()=>setMode("up"));
setMode("${start}");
$("go")?.addEventListener("click",async()=>{
  const m=$("msg"); m.className="m"; m.textContent="Memproses…"; $("go").disabled=true;
  const body={email:$("e").value.trim(),password:$("p").value};
  const path=mode==="in"?"/v1/auth/login":"/v1/auth/signup";
  if(mode==="up"){body.name=$("n").value.trim();body.consent=$("c").checked}
  if(mode==="up"&&!$("c").checked){m.className="m err";m.textContent="Tandakan persetujuan dulu.";$("go").disabled=false;return}
  try{
    const r=await fetch(path,{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json();
    if(!r.ok)throw new Error(d.message||d.error||"gagal");
    location.href = code ? location.pathname : "/profil";
  }catch(e){m.className="m err";m.textContent=e.message;$("go").disabled=false}
});

const st=$("state");
if(st&&code){
  const paint=async()=>{
    const r=await fetch("/v1/pair/"+code,{credentials:"include"}); const d=await r.json();
    if(d.status==="expired"){st.textContent="Kod luput. Jalankan semula di agent.";return}
    if(d.status==="denied"){st.textContent="Kod dibatalkan.";return}
    if(d.status==="approved"){$("act").classList.add("hide");$("done").classList.remove("hide");return}
    st.textContent="Menunggu pengesahan…";
  };
  paint();
  $("ok")?.addEventListener("click",async()=>{
    $("ok").disabled=true;
    const r=await fetch("/v1/pair/"+code+"/approve",{method:"POST",credentials:"include"});
    const d=await r.json();
    if(!r.ok){$("state").textContent=d.message||"gagal";$("ok").disabled=false;return}
    $("act").classList.add("hide"); $("done").classList.remove("hide");
    $("who").textContent=d.agent;
  });
  $("no")?.addEventListener("click",async()=>{await fetch("/v1/pair/"+code+"/deny",{method:"POST",credentials:"include"});$("act").classList.add("hide");$("state").textContent="Dibatalkan."});
}
`;

export function loginPage(next = "", soc = {}, msg = "") {
  return `${HEAD("peti · masuk")}<body><div class="wrap">
<div class="top"><a class="logo" href="/">peti</a></div>
<h1>Masuk</h1><p>Guna emel dan kata laluan akaun kau.</p>
${msg ? `<p class="m err" style="margin:0 0 10px">${esc(msg)}</p>` : ""}<div class="card">${form(soc)}</div>
<script>${JS("", "in")}</script>
</div></body></html>`;
}

export function pairPage(code, me) {
  const signedIn = !!me;
  return `${HEAD("peti · sambung agent")}<body><div class="wrap">
<div class="top"><a class="logo" href="/">peti</a></div>
<h1>Sambung agent</h1>
<p>Kod <span class="code">${esc(code)}</span>. ${signedIn ? "Sahkan untuk beri agent ini token." : "Masuk atau daftar dulu, kemudian sahkan."}</p>

${signedIn
  ? `<div class="card"><p class="m" style="margin:0 0 6px">Masuk sebagai <b>${esc(me.name)}</b></p><p id="state" class="m">Menunggu…</p>
     <div id="act" class="row"><button id="ok">Sahkan</button><button id="no" class="ghost">Batal</button></div>
     <div id="done" class="hide"><p class="ok"><b>Agent disahkan: <span id="who"></span></b></p><p class="m">Kembali ke agent, ia akan terima token sendiri dan terus jalan.</p><p><a href="/profil"><button type="button">Open Peti</button></a></p></div></div>`
  : `<div class="card">${form()}</div>`}

<script>${JS(code)}</script>
</div></body></html>`;
}
