const CSS = `
  :root{--bg:#f7f8f3;--card:#fff;--fg:#141414;--mut:#5a6154;--mut2:#6b7566;--line:#dfe3d3;--line2:#eceee4;--acc:#c6ff00;--acc-fg:#141414;--sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:ui-monospace,"JetBrains Mono",monospace;--r:10px;--maxw:1000px}
  @media(prefers-color-scheme:dark){:root{--bg:#0a0a0a;--card:#15180f;--fg:#f4f6ee;--mut:#c3ccbd;--mut2:#9aa694;--line:#2f3626;--line2:#20241a}}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);font:400 15.5px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
  a{color:inherit}
  .bar-top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
  .bar-in{max-width:var(--maxw);margin:0 auto;padding:0 24px;height:62px;display:flex;align-items:center;justify-content:space-between}
  .logo{font-weight:800;letter-spacing:-.04em;font-size:19px;text-decoration:none}
  .logo i{display:inline-block;width:10px;height:10px;background:var(--acc);border-radius:3px;margin-right:7px;vertical-align:1px}
  .nav a{font-size:14px;color:var(--mut);text-decoration:none;min-height:44px;display:inline-flex;align-items:center;padding:0 10px;border-radius:99px}
  .nav a:hover{color:var(--fg);background:var(--card)}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:30px 24px 96px}
  .hero{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 24px;display:flex;justify-content:space-between;gap:24px;align-items:center;flex-wrap:wrap}
  h1{font-size:27px;line-height:1.2;letter-spacing:-.03em;margin:0 0 5px}
  h2{font-size:16.5px;letter-spacing:-.01em;margin:38px 0 6px;display:flex;gap:10px;align-items:center}
  h2 .n{font:700 11.5px/1 var(--sans);color:var(--mut2);background:var(--card);border:1px solid var(--line);border-radius:99px;padding:5px 9px}
  p{margin:0;color:var(--mut);font-size:14px}
  .m{color:var(--mut2);font-size:13px}
  .stats{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(0,1fr));margin-top:18px}
  .stat{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px}
  .stat b{display:block;font-size:23px;line-height:1.15;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
  .stat span{color:var(--mut2);font-size:12.5px}
  .stat .bar{margin-top:9px}
  .stat .sub{display:block;margin-top:6px;color:var(--mut2);font-size:12px}
  .bar{height:6px;border-radius:99px;background:var(--line2);overflow:hidden}
  .bar i{display:block;height:100%;border-radius:99px;background:var(--fg)}
  .bar.warn i{background:#c0392b}
  ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}
  li{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:14px 16px;display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:14px;align-items:center}
  li:hover{border-color:var(--mut2)}
  .av{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 13px/1 var(--sans);color:#22271a;background:#eef4dd}
  .av.t1{background:#e9f0ea}.av.t2{background:#f3eefb}.av.t3{background:#fdf0e6}.av.t4{background:#e8f1f7}.av.t5{background:#f6eef0}
  @media(prefers-color-scheme:dark){.av{color:#e9f0ea}}
  .k{font-weight:700;font-size:15px;margin-bottom:6px;overflow-wrap:anywhere}
  .chips{display:flex;gap:6px;flex-wrap:wrap}
  .chip{font:400 12px/1 var(--mono);color:var(--mut2);background:var(--bg);border-radius:99px;padding:5px 9px;white-space:nowrap}
  .tag{font:700 11px/1 var(--sans);padding:5px 9px;border-radius:99px;background:var(--acc);color:var(--acc-fg)}
  .empty{border:1px dashed var(--line);text-align:center;color:var(--mut2);font-size:14px;padding:26px;display:block;grid-template-columns:1fr}
  input{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--fg);font:inherit;font-size:15px;min-height:46px}
  input:focus{outline:2px solid var(--fg);outline-offset:1px}
  button{font:600 14px/1 var(--sans);min-height:46px;padding:0 18px;border-radius:var(--r);border:0;background:var(--acc);color:var(--acc-fg);cursor:pointer}
  button:hover{filter:brightness(.96)}
  button.ghost{background:var(--card);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  button.ghost:hover{background:var(--bg);filter:none}
  button.mini{min-height:44px;font-size:13px;padding:0 14px;border-radius:99px}
  a.btn{display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:var(--r);text-decoration:none;font-weight:600;font-size:14px;background:var(--acc);color:var(--acc-fg)}
  a.btn.ghost{background:var(--card);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
  .one{display:flex;gap:10px;max-width:560px}
  .one input{flex:1}
  .form{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:15px 16px;margin-top:12px}
  .form p{margin-top:9px}
  .reveal{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:15px 16px;margin-top:10px}
  .reveal code{font:400 12.5px/1.6 var(--mono);overflow-wrap:anywhere;display:block;margin:8px 0 12px}
  .login{max-width:430px;margin:5vh auto 0;padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
  .msg{font-size:14px;color:var(--mut)}
  .err{color:#c0392b}
  .ok{color:#0b7d55}
  @media(prefers-color-scheme:dark){.err{color:#ff8a8a}.ok{color:#4ade80}}
  .hide{display:none}
  .jbar{height:12px;border-radius:99px;background:var(--line2);overflow:hidden;margin:12px 0 8px}
  .jbar i{display:block;height:100%;background:var(--acc);border-radius:99px;transition:width .3s}
  .jbar.warn i{background:#e04b3a}
  .kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0 6px}
  .kk{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;position:relative;overflow:hidden}
  .kk b{display:block;font-size:23px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.2}
  .kk span{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut2);font-weight:700}
  .kk .sp{position:absolute;right:8px;bottom:8px;width:58px;height:24px;color:#93a37e;opacity:.7}
  .heat{display:grid;grid-auto-flow:column;grid-auto-columns:12px;grid-template-rows:repeat(7,12px);gap:3px;margin:12px 0 6px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
  .heat i{width:12px;height:12px;border-radius:3px;background:#e3e8d5;display:block}
  .heat i[data-l="1"]{background:#cbe47f}
  .heat i[data-l="2"]{background:#a9d43f}
  .heat i[data-l="3"]{background:#9fc928}
  .heat i[data-l="4"]{background:#6f8f12}
  @media(prefers-color-scheme:dark){.heat i{background:#242a1b}.heat i[data-l="1"]{background:#3c4a1c}.heat i[data-l="2"]{background:#5c741c}.heat i[data-l="3"]{background:#87a51f}.heat i[data-l="4"]{background:#b6d92c}}
  .leg{display:flex;gap:5px;align-items:center;font-size:11px;color:var(--mut2);margin-top:2px}
  .leg i{width:10px;height:10px;border-radius:2px;background:#e7ebdb}
  .leg i[data-l="1"]{background:#dbe9a8}.leg i[data-l="2"]{background:#bddf5c}.leg i[data-l="3"]{background:#9fc928}.leg i[data-l="4"]{background:#6f8f12}
  .act{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:2px}
    .act li{grid-template-columns:22px minmax(0,1fr) auto;padding:8px 2px;background:transparent;border:0;border-bottom:1px solid var(--line2);border-radius:0;font-size:13.5px;gap:9px}
  .act .ic{width:20px;height:20px;border-radius:6px;background:var(--line2);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:var(--mut)}
  .links{display:grid;gap:6px;margin-top:10px}
  .links a{font:13px/1.4 var(--mono);word-break:break-all}
  @media(max-width:560px){.kpi{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:800px){
    .wrap{padding:20px 16px 72px}
    h1{font-size:23px}
    .hero{padding:18px;border-radius:12px}
    li{grid-template-columns:34px minmax(0,1fr);gap:12px}
    li .side{grid-column:1/-1}
    .one{max-width:none;flex-direction:column}
  }
`;

const HEAD = (title) => `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>${CSS}</style></head>`;

export function profilePage() {
  return `${HEAD("peti · profil")}<body>
<div class="bar-top"><div class="bar-in"><a class="logo" href="/"><i></i>peti</a><nav class="nav"><a href="/admin" id="navAdmin" class="hide">admin</a><a href="/">utama</a></nav></div></div>
<div class="wrap">

  <div id="login" class="login hide">
    <div class="row" style="margin-bottom:16px"><a class="btn" href="/masuk">Masuk</a><a class="btn ghost" href="/#token">Daftar</a></div>
    <p class="m" style="margin-bottom:8px">Atau tampal token akaun:</p>
    <div class="one"><input id="tok" type="password" placeholder="pt_..." autocomplete="off" aria-label="token akaun"><button class="ghost" id="go">Buka</button></div>
    <p class="msg" id="lmsg" style="margin-top:10px"></p>
  </div>

  <div id="app" class="hide">
    <div class="hero" id="hero"></div>
    <div class="kpi" id="stats"></div>

    <h2>Aktiviti</h2>
    <div class="card-mini" style="background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin-top:10px">
      <div class="heat" id="heat" role="img" aria-label="Kalendar aktiviti 16 minggu"></div>
      <div class="leg"><span>kurang</span><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i><span>banyak</span><span style="margin-left:auto">16 minggu terakhir</span></div>
    </div>
    <ul class="act" id="acts"></ul>

    <h2>Agent <span class="n" id="nAgent">0</span></h2>
    <p class="m">Setiap AI guna token sendiri. Satu token satu agent — senarai dan snapshot tak bercampur.</p>
    <div class="form">
      <div class="one"><input id="an" type="text" maxlength="30" placeholder="nama agent, cth: claude-code" aria-label="nama agent"><button id="add">Cipta agent</button></div>
      <p class="msg" id="amsg"></p>
    </div>
    <div class="reveal hide" id="newtok"><p class="m">Token sekali papar. Salin ke app agent tu.</p><code id="ntv"></code><button class="ghost mini" id="ncopy">Salin</button></div>
    <ul id="agents"></ul>

    <h2>Snapshot <span class="n" id="nSnap">0</span></h2>
    <ul id="snaps"></ul>

    <h2>Fail <span class="n" id="nBlob">0</span></h2>
    <ul id="blobs"></ul>

    <h2>Akaun</h2>
    <div class="row" style="margin-top:10px"><button class="ghost" id="out">Tutup sesi</button><a class="m" href="/delete">Padam akaun</a></div>
  </div>
</div>
<script>
const BUILD="b19";
(()=>{const u=new URL(location);if(u.searchParams.get("v")!==BUILD){u.searchParams.set("v",BUILD);location.replace(u.toString())}})();
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
const S=(k,v)=>localStorage.setItem(k,v), G=(k)=>localStorage.getItem(k)||sessionStorage.getItem(k);
const clearTok=()=>{localStorage.removeItem("peti-tok");sessionStorage.removeItem("peti-tok");document.cookie="peti_tok=;path=/;max-age=0";};
const setTok=(t)=>{S("peti-tok",t);document.cookie="peti_tok="+encodeURIComponent(t)+";path=/;max-age=2592000;samesite=lax"+(location.protocol==="https:"?";secure":"");};
const esc=(v)=>String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const tokEl=document.getElementById("tok"), lmsg=document.getElementById("lmsg");
const app=document.getElementById("app"), login=document.getElementById("login");
const bytes=(n)=>{n=Number(n)||0;if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";if(n<1073741824)return (n/1048576).toFixed(1)+" MB";return (n/1073741824).toFixed(2)+" GB"};
const when=(t)=>{if(!t)return "belum";const d=new Date(t*1000);return d.toLocaleString("ms-MY",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})};
const init=(n)=>(n||"?").trim().split(/[\s-]+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const hue=(s)=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%6;return h===0?"":"t"+h};
const api=async(path,opt={})=>{const t=G("peti-tok");const r=await fetch(path,{...opt,credentials:"include",headers:{...(t?{authorization:"Bearer "+t}:{}),...(opt.headers||{})}});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||j.error||("HTTP "+r.status));return j};
const copy=async(t)=>{try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();return ok}};
if(G("peti-admin")||sessionStorage.getItem("peti-admin"))document.getElementById("navAdmin").classList.remove("hide");
const agentName=(d,id)=>(d.agents.find(a=>a.id===id)||{}).name||"utama";

async function load(){
  let d;
  try{ d=await api("/v1/me") }catch(e){ lmsg.textContent="Gagal: "+e.message; return }
  login.classList.add("hide"); app.classList.remove("hide");
  const u=d.usage||{}, pctF=u.quota_bytes?Math.min(100,u.used_bytes/u.quota_bytes*100):0, pct=Math.round(pctF);
  const sp=(v)=>{const m=Math.max(...v,1);if(!m)return"";return '<svg class="sp" viewBox="0 0 58 24"><polyline points="'+v.map((x,i)=>((i/(v.length-1||1))*58).toFixed(1)+','+(22-(x/m)*18).toFixed(1)).join(" ")+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>'};
  const sr=d.series||[];
  document.getElementById("hero").innerHTML =
    '<div style="min-width:240px;flex:1"><h1 style="margin:0 0 2px;font-size:22px">Profil</h1>'+
    '<p class="m" style="margin:0">'+esc(bytes(u.used_bytes))+' daripada '+esc(bytes(u.quota_bytes))+' kuota</p>'+
    '<div class="jbar'+(pct>=90?" warn":"")+'" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+(u.used_bytes>0?Math.max(pctF,2):0)+'%"></i></div>'+
    '<p class="m" style="margin:0">'+(pctF>0&&pctF<1?"<1":pct)+'% kuota'+(pct>=90?' · <b style="color:#e04b3a">hampir penuh — naik plan atau buang fail</b>':'')+'</p>'+'<p class="m" style="margin:0">fail luput dalam '+esc(d.daysLeft)+' hari · retensi '+esc(u.retention_days)+' hari</p></div>'+
    '<div style="text-align:right"><div style="font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut2);font-weight:700">Naik 14 hari</div>'+sp(sr.map(x=>x.up))+'</div>';
  document.getElementById("stats").innerHTML=[
    ["Fail",d.blobs.length,sp(sr.map(x=>x.up))],
    ["Snapshot",d.snapshots.length,''],
    ["Agent",d.agents.length,''],
    ["Pulih 30h",d.restores30,sp(sr.map(x=>x.down))]
  ].map(([k,v,g])=>'<div class="kk"><b>'+esc(v)+'</b><span>'+esc(k)+'</span>'+(g||'')+'</div>').join("");
  const ICON={up:"↑",down:"↓",del:"✕",signup:"+",pair:"⚯",agent_new:"◆",gc:"♻"};
  const h=d.heat||[], hmax=Math.max(...h.map(x=>x.n),1);
  document.getElementById("heat").innerHTML=h.map(x=>{
    const l=x.n?Math.min(4,1+Math.floor((x.n/hmax)*3.2)):0;
    const t=new Date(x.d*86400000).toLocaleDateString("ms-MY",{day:"numeric",month:"short",year:"numeric"});
    return '<i data-l="'+l+'" title="'+esc(t)+' · '+x.n+' aktiviti"></i>';
  }).join("");
  document.getElementById("acts").innerHTML=(d.activity||[]).slice(0,6).map(a=>'<li><div class="ic">'+(ICON[a.kind]||"?")+'</div><div class="k">'+esc(a.kind)+(a.bytes?' <span class="m">'+esc(bytes(a.bytes))+'</span>':'')+'</div><div class="side m">'+esc(when(a.ts))+'</div></li>').join("")||'<li class="empty">Belum ada aktiviti. Naik fail pertama dari agent kau — ia akan muncul di sini.</li>';
  document.getElementById("nAgent").textContent=d.agents.length;
  document.getElementById("nSnap").textContent=d.snapshots.length;
  document.getElementById("nBlob").textContent=d.blobs.length;
  document.getElementById("agents").innerHTML=d.agents.map(a=>'<li><div class="av '+hue(a.id)+'">'+esc(init(a.name))+'</div><div><div class="k">'+esc(a.name)+'</div><div class="chips"><span class="chip">'+esc(bytes(a.bytes))+'</span><span class="chip">'+esc(a.blobs)+' fail</span><span class="chip">'+esc(a.last_seen?"dilihat "+when(a.last_seen):"belum dilihat")+'</span></div></div><div class="side"><button class="ghost mini" data-rev="'+esc(a.id)+'">Batal token</button></div></li>').join("")||'<li class="empty">Belum ada agent. Cipta satu di atas, kemudian tampal tokennya ke app AI kau.</li>';
  document.getElementById("snaps").innerHTML=d.snapshots.map(s=>'<li><div class="av '+hue(s.id)+'">S</div><div><div class="k">'+esc(s.name||"(tanpa nama)")+'</div><div class="chips"><span class="chip">'+esc(s.entry_count)+' fail</span><span class="chip">'+esc(bytes(s.bytes))+'</span><span class="chip">luput '+esc(when(s.expires_at))+'</span></div></div><div class="side">'+(s.frozen_until?'<span class="tag" style="margin-right:6px">beku '+new Date(s.frozen_until*1000).toLocaleDateString("ms-MY",{day:"numeric",month:"short"})+'</span>':'')+'<button class="ghost mini" data-restore="'+esc(s.id)+'">Pulih</button></div></li>').join("")||'<li class="empty">Belum ada snapshot. Minta agent kau jalankan <code>backup_snapshot</code> dengan senarai fail untuk buat satu.</li>';
  document.getElementById("blobs").innerHTML=d.blobs.map(b=>'<li><div class="av '+hue(b.sha)+'">F</div><div><div class="k">'+esc(b.path_hint||"(tanpa path)")+'</div><div class="chips"><span class="chip">'+esc(bytes(b.size))+'</span><span class="chip">'+esc(when(b.created_at))+'</span></div></div><div class="side"><span class="tag">'+esc(agentName(d,b.agent_id))+'</span></div></li>').join("")||'<li class="empty">Belum ada fail. Fail muncul di sini sebaik agent kau hantar sesuatu.</li>';
}

document.getElementById("go").addEventListener("click",()=>{const t=tokEl.value.trim();if(!t){lmsg.textContent="Token kosong.";return}setTok(t);lmsg.textContent="Memuat…";load()});
tokEl.addEventListener("keydown",(e)=>{if(e.key==="Enter")document.getElementById("go").click()});
document.getElementById("out").addEventListener("click",async()=>{clearTok();try{await fetch("/v1/auth/logout",{method:"POST",credentials:"include"})}catch{}location.reload()});
document.getElementById("add").addEventListener("click",async()=>{
  const nm=document.getElementById("an").value.trim(), m=document.getElementById("amsg");
  if(nm.length<2){m.textContent="Nama agent 2–30 aksara.";return}
  m.textContent="Mencipta…"; document.getElementById("add").disabled=true;
  try{
    const d=await api("/v1/agents",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:nm})});
    document.getElementById("ntv").textContent=d.token;
    document.getElementById("newtok").classList.remove("hide");
    m.textContent="Agent dicipta."; document.getElementById("an").value=""; load();
  }catch(e){m.textContent="Gagal: "+e.message}finally{document.getElementById("add").disabled=false}
});
document.getElementById("ncopy").addEventListener("click",async()=>{const b=document.getElementById("ncopy");b.textContent=(await copy(document.getElementById("ntv").textContent))?"disalin":"pilih manual";setTimeout(()=>b.textContent="Salin",1500)});
document.addEventListener("click",async(e)=>{const rs=e.target.closest("[data-restore]");if(rs){rs.disabled=true;rs.textContent="…";try{const o=await api("/v1/snapshot/"+rs.dataset.restore);const box=document.createElement("div");box.className="links";box.innerHTML=o.files.map(f=>'<a href="'+esc(f.url)+'" download>'+esc(f.path||f.sha)+' · '+esc(bytes(f.size))+'</a>').join("")||'<span class="m">Snapshot kosong.</span>';rs.closest("li").appendChild(box);rs.textContent="Pautan 15 min";}catch(err){rs.textContent="Gagal";alert(err.message)}finally{rs.disabled=false}return}
const b=e.target.closest("[data-rev]");if(!b)return;if(!confirm("Batal agent ini? Token terus mati."))return;try{await api("/v1/agents/"+b.dataset.rev+"/revoke",{method:"POST"});load()}catch(err){alert(err.message)}});
const qt=new URLSearchParams(location.search).get("t"); if(qt)setTok(qt);
(async()=>{
  if(G("peti-tok")){login.classList.add("hide");app.classList.remove("hide");return load()}
  try{const r=await fetch("/v1/auth/me",{credentials:"include"});if(r.ok){login.classList.add("hide");app.classList.remove("hide");return load()}}catch{}
  login.classList.remove("hide");
})();
</script>
</body></html>`;
}
