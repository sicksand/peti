const CSS = `
  :root{--bg:#f7f8f3;--card:#fff;--fg:#141414;--mut:#5a6154;--mut2:#6b7566;--line:#dfe3d3;--line2:#eceee4;--acc:#c6ff00;--acc-fg:#141414;--sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:ui-monospace,"JetBrains Mono",monospace;--r:10px;--maxw:1120px}
  @media(prefers-color-scheme:dark){:root{--bg:#0a0a0a;--card:#15180f;--fg:#f4f6ee;--mut:#c3ccbd;--mut2:#9aa694;--line:#2f3626;--line2:#20241a}}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);font:400 15px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
  a{color:inherit}
  .bar-top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
  .bar-in{max-width:var(--maxw);margin:0 auto;padding:0 24px;height:62px;display:flex;align-items:center;justify-content:space-between}
  .logo{font-weight:800;letter-spacing:-.04em;font-size:19px;text-decoration:none}
  .logo i{display:inline-block;width:10px;height:10px;background:var(--acc);border-radius:3px;margin-right:7px;vertical-align:1px}
  .nav a{font-size:14px;color:var(--mut);text-decoration:none;min-height:44px;display:inline-flex;align-items:center;padding:0 10px;border-radius:99px}
  .nav a:hover{color:var(--fg);background:var(--card)}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:30px 24px 96px}
  .hero{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 24px;display:flex;justify-content:space-between;gap:24px;align-items:center;flex-wrap:wrap}
  h1{font-size:26px;line-height:1.2;letter-spacing:-.03em;margin:0 0 5px}
  p{margin:0;color:var(--mut);font-size:14px}
  .m{color:var(--mut2);font-size:13px}
  .hero .nums{display:flex;gap:26px}
  .hero .n b{display:block;font-size:23px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1.15}
  .hero .n span{font-size:12px;color:var(--mut2)}
  .toolbar{position:sticky;top:62px;z-index:4;background:var(--bg);display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:16px 0 12px;margin-bottom:4px}
  input{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--fg);font:inherit;min-height:46px}
  input:focus{outline:2px solid var(--fg);outline-offset:1px}
  button{font:600 14px/1 var(--sans);min-height:46px;padding:0 18px;border-radius:var(--r);border:0;background:var(--acc);color:var(--acc-fg);cursor:pointer}
  button:hover{filter:brightness(.96)}
  button.ghost{background:var(--card);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  button.ghost:hover{background:var(--bg);filter:none}
  button.mini{min-height:44px;font-size:13px;padding:0 14px;border-radius:99px}
  .one{display:flex;gap:10px;max-width:520px}
  .one input{flex:1}
  ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  li{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 18px;display:grid;grid-template-columns:46px minmax(0,1fr) 230px;gap:16px;align-items:center;transition:border-color .15s}
  li:hover{border-color:var(--mut2)}
  .av{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 14px/1 var(--sans);letter-spacing:.02em;color:#22271a;background:#eef4dd}
  .av.t1{background:#e9f0ea}.av.t2{background:#f3eefb}.av.t3{background:#fdf0e6}.av.t4{background:#e8f1f7}.av.t5{background:#f6eef0}
  .k{font-weight:700;font-size:15.5px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:5px}
  .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
  .chip{font:400 12px/1 var(--mono);color:var(--mut2);background:var(--bg);border-radius:99px;padding:5px 9px;white-space:nowrap}
  .tag{font:700 11px/1 var(--sans);letter-spacing:.04em;padding:5px 9px;border-radius:99px;background:var(--acc);color:var(--acc-fg)}
  .tag.plain{background:var(--bg);color:var(--mut2);box-shadow:inset 0 0 0 1px var(--line)}
  .tag.warn{background:#fdecea;color:#8a1c12;box-shadow:none}
  @media(prefers-color-scheme:dark){.tag.warn{background:#3a1a15;color:#ffb4a8}.av{color:#e9f0ea}}
  .use{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:7px}
  .bar{width:100%;height:6px;border-radius:99px;background:var(--line2);overflow:hidden}
  .bar i{display:block;height:100%;border-radius:99px;background:var(--fg)}
  .bar.warn i{background:#c0392b}
  .empty{border:1px dashed var(--line);text-align:center;color:var(--mut2);font-size:14px;padding:30px;display:block}
  .err{color:#c0392b}
  @media(prefers-color-scheme:dark){.err{color:#ff8a8a}}
  .hide{display:none}
  .login{max-width:430px;margin:6vh auto 0;padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
  @media(max-width:860px){
    .wrap{padding:20px 16px 72px}
    .hero{padding:18px;border-radius:12px}
    li{grid-template-columns:40px minmax(0,1fr);gap:12px;padding:14px}
    .use{grid-column:1/-1;align-items:flex-start;text-align:left}
    .one{max-width:none}
    .bar{max-width:280px}
  }
`;

const HEAD = `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="cache-control" content="no-store"><title>peti · admin</title><style>
  :root{--bg:#f7f8f3;--card:#fff;--fg:#141414;--mut:#5a6154;--mut2:#6b7566;--line:#dfe3d3;--line2:#eceee4;--acc:#c6ff00;--acc-fg:#141414;--sans:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:ui-monospace,"JetBrains Mono",monospace;--r:10px;--maxw:1120px}
  @media(prefers-color-scheme:dark){:root{--bg:#0a0a0a;--card:#15180f;--fg:#f4f6ee;--mut:#c3ccbd;--mut2:#9aa694;--line:#2f3626;--line2:#20241a}}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--fg);font:400 15px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
  a{color:inherit}
  .bar-top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}
  .bar-in{max-width:var(--maxw);margin:0 auto;padding:0 24px;height:62px;display:flex;align-items:center;justify-content:space-between}
  .logo{font-weight:800;letter-spacing:-.04em;font-size:19px;text-decoration:none}
  .logo i{display:inline-block;width:10px;height:10px;background:var(--acc);border-radius:3px;margin-right:7px;vertical-align:1px}
  .nav a{font-size:14px;color:var(--mut);text-decoration:none;min-height:44px;display:inline-flex;align-items:center;padding:0 10px;border-radius:99px}
  .nav a:hover{color:var(--fg);background:var(--card)}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:30px 24px 96px}
  .hero{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:22px 24px;display:flex;justify-content:space-between;gap:24px;align-items:center;flex-wrap:wrap}
  h1{font-size:26px;line-height:1.2;letter-spacing:-.03em;margin:0 0 5px}
  p{margin:0;color:var(--mut);font-size:14px}
  .m{color:var(--mut2);font-size:13px}
  .hero .nums{display:flex;gap:26px}
  .hero .n b{display:block;font-size:23px;letter-spacing:-.03em;font-variant-numeric:tabular-nums;line-height:1.15}
  .hero .n span{font-size:12px;color:var(--mut2)}
  .toolbar{position:sticky;top:62px;z-index:4;background:var(--bg);display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:16px 0 12px;margin-bottom:4px}
  input{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r);background:var(--card);color:var(--fg);font:inherit;min-height:46px}
  input:focus{outline:2px solid var(--fg);outline-offset:1px}
  button{font:600 14px/1 var(--sans);min-height:46px;padding:0 18px;border-radius:var(--r);border:0;background:var(--acc);color:var(--acc-fg);cursor:pointer}
  button:hover{filter:brightness(.96)}
  button.ghost{background:var(--card);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  button.ghost:hover{background:var(--bg);filter:none}
  button.mini{min-height:44px;font-size:13px;padding:0 14px;border-radius:99px}
  .one{display:flex;gap:10px;max-width:520px}
  .one input{flex:1}
  ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  li{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 18px;display:grid;grid-template-columns:46px minmax(0,1fr) 230px;gap:16px;align-items:center;transition:border-color .15s}
  li:hover{border-color:var(--mut2)}
  .av{width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 14px/1 var(--sans);letter-spacing:.02em;color:#22271a;background:#eef4dd}
  .av.t1{background:#e9f0ea}.av.t2{background:#f3eefb}.av.t3{background:#fdf0e6}.av.t4{background:#e8f1f7}.av.t5{background:#f6eef0}
  .k{font-weight:700;font-size:15.5px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:5px}
  .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
  .chip{font:400 12px/1 var(--mono);color:var(--mut2);background:var(--bg);border-radius:99px;padding:5px 9px;white-space:nowrap}
  .tag{font:700 11px/1 var(--sans);letter-spacing:.04em;padding:5px 9px;border-radius:99px;background:var(--acc);color:var(--acc-fg)}
  .tag.plain{background:var(--bg);color:var(--mut2);box-shadow:inset 0 0 0 1px var(--line)}
  .tag.warn{background:#fdecea;color:#8a1c12;box-shadow:none}
  @media(prefers-color-scheme:dark){.tag.warn{background:#3a1a15;color:#ffb4a8}.av{color:#e9f0ea}}
  .use{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:7px}
  .bar{width:100%;height:6px;border-radius:99px;background:var(--line2);overflow:hidden}
  .bar i{display:block;height:100%;border-radius:99px;background:var(--fg)}
  .bar.warn i{background:#c0392b}
  .empty{border:1px dashed var(--line);text-align:center;color:var(--mut2);font-size:14px;padding:30px;display:block}
  .err{color:#c0392b}
  @media(prefers-color-scheme:dark){.err{color:#ff8a8a}}
  .hide{display:none}
  .login{max-width:430px;margin:6vh auto 0;padding:24px;border:1px solid var(--line);border-radius:14px;background:var(--card)}
  @media(max-width:860px){
    .wrap{padding:20px 16px 72px}
    .hero{padding:18px;border-radius:12px}
    li{grid-template-columns:40px minmax(0,1fr);gap:12px;padding:14px}
    .use{grid-column:1/-1;align-items:flex-start;text-align:left}
    .one{max-width:none}
    .bar{max-width:280px}
  }
</style></head>`;

export function adminPage() {
  return `${HEAD}<body>
<div class="bar-top"><div class="bar-in"><a class="logo" href="/"><i></i>peti</a><nav class="nav"><a href="/profil">profil</a><a href="/">utama</a></nav></div></div>
<div class="wrap">
  <div class="hero">
    <div><h1>Akaun</h1><p>Pantau guna dan agent. Kunci admin kekal dalam tab ini.</p></div>
    <div class="nums" id="head"></div>
  </div>

  <div id="login" class="login hide">
    <p class="m" style="margin-bottom:12px">Masukkan kunci admin.</p>
    <div class="one"><input id="key" type="password" placeholder="kunci admin" autocomplete="off" aria-label="kunci admin"><button id="go">Buka</button></div>
    <p class="m err" id="lmsg" style="margin-top:10px"></p>
  </div>

  <div id="app" class="hide">
    <div class="toolbar">
      <input id="q" type="search" placeholder="Cari nama atau id" aria-label="cari akaun" style="max-width:330px">
      <button id="re" class="ghost">Muat semula</button>
      <button id="out" class="ghost">Kosongkan kunci</button>
      <span class="m" id="msg"></span>
    </div>
    <ul id="list"></ul>
  </div>
</div>
<script>
const BUILD="b15";
(()=>{const u=new URL(location);if(u.searchParams.get("v")!==BUILD){u.searchParams.set("v",BUILD);location.replace(u.toString())}})();
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
const G=()=>sessionStorage.getItem("peti-admin");
const esc=(v)=>String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const bytes=(n)=>{n=Number(n)||0;if(n<1024)return n+" B";if(n<1048576)return (n/1024).toFixed(1)+" KB";if(n<1073741824)return (n/1048576).toFixed(1)+" MB";return (n/1073741824).toFixed(2)+" GB"};
const when=(t)=>t?new Date(t*1000).toLocaleString("ms-MY",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"belum";
const init=(n)=>(n||"?").trim().split(/[\s-]+/).map(w=>w[0]).join("").slice(0,2).toUpperCase();
const hue=(s)=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%6;return h===0?"":"t"+h};
let rows=[], q="";

async function load(){
  const msg=document.getElementById("msg"); msg.textContent="memuat…";
  try{
    const r=await fetch("/v1/admin/overview",{headers:{"x-admin-key":G()}});
    if(r.status===401){document.getElementById("lmsg").textContent="Kunci salah.";return}
    const d=await r.json(); rows=d.accounts;
    document.getElementById("login").classList.add("hide"); document.getElementById("app").classList.remove("hide");
    msg.textContent=rows.length+" akaun";
    document.getElementById("head").innerHTML=[[d.totals.accounts,"akaun"],[bytes(d.totals.used_bytes),"jumlah data"],[rows.filter(a=>a.last_seen&&a.last_seen>Date.now()/1000-604800).length,"aktif 7 hari"]].map(([v,k])=>'<div class="n"><b>'+esc(v)+'</b><span>'+esc(k)+'</span></div>').join("");
    draw();
  }catch(e){msg.innerHTML=''; document.getElementById("msg").textContent="Gagal: "+e.message}
}

function draw(){
  const out=rows.filter(a=>!q||(a.name+" "+a.id).toLowerCase().includes(q)).sort((a,b)=>b.used_bytes-a.used_bytes);
  document.getElementById("list").innerHTML=out.map(a=>{
    const pct=a.quota_bytes?Math.min(100,Math.round(a.used_bytes/a.quota_bytes*100)):0;
    const left=Math.max(a.quota_bytes-a.used_bytes,0);
    return '<li><div class="av '+hue(a.id)+'">'+esc(init(a.name))+'</div><div>'+
      '<div class="k">'+esc(a.name)+'<span class="tag plain">'+esc(a.plan)+'</span>'+(pct>=90?'<span class="tag warn">hampir penuh</span>':'')+'</div>'+
      '<div class="chips"><span class="chip">'+esc(a.id)+'</span><span class="chip">daftar '+esc(when(a.created_at))+'</span><span class="chip">'+esc(a.agents)+' agent</span><span class="chip">'+esc(a.snapshots)+' snapshot</span><span class="chip">dilihat '+esc(when(a.last_seen))+'</span></div>'+
      '<button class="ghost mini" data-copy="'+esc(a.id)+'">Salin id</button>'+
    '</div><div class="use"><div class="m"><b style="color:var(--fg);font-size:14px">'+esc(bytes(a.used_bytes))+'</b> / '+esc(bytes(a.quota_bytes))+'</div>'+
      '<div class="bar'+(pct>=90?" warn":"")+'">'+(pct>0?'<i style="width:'+Math.max(pct,3)+'%"></i>':'')+'</div>'+
      '<div class="m">'+pct+'% · tinggal '+esc(bytes(left))+'</div></div></li>';
  }).join("")||'<li class="empty">Tiada akaun sepadan.</li>';
}

document.getElementById("go").addEventListener("click",()=>{const k=document.getElementById("key").value.trim();if(!k)return;sessionStorage.setItem("peti-admin",k);load()});
document.getElementById("key").addEventListener("keydown",(e)=>{if(e.key==="Enter")document.getElementById("go").click()});
document.getElementById("re").addEventListener("click",load);
document.getElementById("out").addEventListener("click",()=>{sessionStorage.removeItem("peti-admin");location.reload()});
document.getElementById("q").addEventListener("input",(e)=>{q=e.target.value.toLowerCase();draw()});
document.addEventListener("click",async(e)=>{const b=e.target.closest("[data-copy]");if(!b)return;try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent="disalin"}catch{b.textContent="pilih manual"}setTimeout(()=>b.textContent="Salin id",1400)});
const qk=new URLSearchParams(location.search).get("k"); if(qk)sessionStorage.setItem("peti-admin",qk);
if(G()){load()}else{document.getElementById("login").classList.remove("hide")}
</script>
</body></html>`;
}
