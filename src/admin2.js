// Dashboard admin peti — analitik storan, rail gelap, mesra telefon.
const CSS = `
:root{--background:0 0% 100%;--foreground:240 10% 3.9%;--card:0 0% 100%;--card-foreground:240 10% 3.9%;--muted:240 4.8% 95.9%;--muted-foreground:240 3.8% 46.1%;--border:240 5.9% 90%;--input:240 5.9% 90%;--primary:240 5.9% 10%;--primary-foreground:0 0% 98%;--secondary:240 4.8% 95.9%;--accent:240 4.8% 95.9%;--ring:240 5.9% 10%;--destructive:0 72% 51%;--radius:.5rem;--lime:74 100% 50%}
@media(prefers-color-scheme:dark){:root{--background:240 10% 3.9%;--foreground:0 0% 98%;--card:240 10% 5.9%;--card-foreground:0 0% 98%;--muted:240 3.7% 15.9%;--muted-foreground:240 5% 64.9%;--border:240 3.7% 15.9%;--input:240 3.7% 15.9%;--primary:0 0% 98%;--primary-foreground:240 5.9% 10%;--secondary:240 3.7% 15.9%;--ring:240 4.9% 83.9%}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:hsl(var(--background));color:hsl(var(--foreground));font:14px/1.5 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Inter,Roboto,sans-serif;font-feature-settings:"cv02","cv03","cv04","cv11";-webkit-font-smoothing:antialiased}
a{color:inherit}
.hide{display:none!important}
.top{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:12px;height:56px;padding:0 24px;background:hsl(var(--background)/.95);backdrop-filter:blur(8px);border-bottom:1px solid hsl(var(--border))}
.logo{display:inline-flex;align-items:center;gap:8px;font-weight:600;text-decoration:none;font-size:15px;letter-spacing:-.015em}
.logo i{width:16px;height:16px;border-radius:5px;background:hsl(var(--primary));display:inline-block;position:relative}
.logo i::after{content:"";position:absolute;inset:5px;border-radius:2px;background:hsl(var(--primary-foreground))}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:36px;padding:0 16px;border:1px solid transparent;border-radius:calc(var(--radius) - 2px);background:hsl(var(--primary));color:hsl(var(--primary-foreground));font:inherit;font-size:13px;font-weight:500;cursor:pointer;text-decoration:none;white-space:nowrap;transition:background .12s,box-shadow .12s}
.btn:hover{background:hsl(var(--primary)/.9)}
.btn:focus-visible{outline:2px solid hsl(var(--ring));outline-offset:2px}
.btn.ghost{background:hsl(var(--background));color:hsl(var(--foreground));border-color:hsl(var(--border))}
.btn.ghost:hover{background:hsl(var(--accent))}
.btn.sm{height:32px;padding:0 12px;font-size:12.5px}
.btn.danger{background:hsl(var(--destructive));color:#fff}
.rail{position:fixed;inset:0 auto 0 0;width:240px;background:hsl(var(--card));border-right:1px solid hsl(var(--border));padding:16px;display:flex;flex-direction:column;gap:4px;z-index:50;overflow-y:auto}
.rail .logo{padding:4px 8px 16px}
.rail .who{font-size:12px;color:hsl(var(--muted-foreground));padding:0 8px 16px;word-break:break-all;line-height:1.45}
.grp{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:hsl(var(--muted-foreground));font-weight:600;padding:12px 8px 6px}
.nav{display:flex;flex-direction:column;gap:2px}
.nav a{display:flex;align-items:center;gap:10px;height:34px;padding:0 10px;border-radius:calc(var(--radius) - 2px);text-decoration:none;color:hsl(var(--muted-foreground));font-weight:450;font-size:13.5px;transition:background .12s,color .12s}
.nav a svg{width:16px;height:16px;flex:none}
.nav a:hover{background:hsl(var(--accent));color:hsl(var(--foreground))}
.nav a.on{background:hsl(var(--secondary));color:hsl(var(--foreground));font-weight:500}
.rail-foot{margin-top:auto;padding-top:16px;display:flex;flex-direction:column;gap:6px}
.main{margin-left:240px;padding:32px 32px 96px;max-width:1160px}
.head{display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:24px}
h1{font-size:24px;margin:0;letter-spacing:-.02em;line-height:1.2;font-weight:600}
.sub{color:hsl(var(--muted-foreground));margin:6px 0 0;font-size:13.5px;max-width:56ch}
.chips{display:flex;gap:6px;margin-left:auto}
.chip{height:32px;padding:0 12px;display:inline-flex;align-items:center;border-radius:calc(var(--radius) - 2px);background:hsl(var(--background));border:1px solid hsl(var(--border));font-size:12.5px;font-weight:500;color:hsl(var(--muted-foreground));cursor:pointer;text-decoration:none}
.chip:hover{background:hsl(var(--accent));color:hsl(var(--foreground))}
.chip.on{background:hsl(var(--primary));color:hsl(var(--primary-foreground));border-color:hsl(var(--primary))}
.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:16px}
.k{background:hsl(var(--card));border:1px solid hsl(var(--border));border-radius:var(--radius);padding:20px 22px;position:relative;overflow:hidden;box-shadow:0 1px 2px 0 rgb(0 0 0/.04)}
.k span{font-size:11.5px;color:hsl(var(--muted-foreground));text-transform:uppercase;letter-spacing:.05em;font-weight:600;display:block}
.k b{display:block;font-size:24px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.3;margin-top:4px}
.k .u{font-size:12px;color:hsl(var(--muted-foreground));font-weight:500}
.sp{position:absolute;right:14px;bottom:14px;width:60px;height:24px;color:hsl(var(--muted-foreground));opacity:.5}
.card{background:hsl(var(--card));border:1px solid hsl(var(--border));border-radius:var(--radius);padding:22px 24px;margin-bottom:16px;box-shadow:0 1px 2px 0 rgb(0 0 0/.04)}
.ct{display:flex;align-items:center;gap:10px;margin-bottom:16px}
.ct h2{font-size:13.5px;margin:0;font-weight:600;letter-spacing:-.01em}
.ct .lg{margin-left:auto;display:flex;gap:14px;font-size:12px;color:hsl(var(--muted-foreground));align-items:center}
.dot{width:8px;height:8px;border-radius:2px;display:inline-block;margin-right:5px}
.chart{width:100%;height:132px;display:block;overflow:visible;margin-top:4px}
.ax{display:flex;justify-content:space-between;font-size:11px;color:hsl(var(--muted-foreground));margin-top:8px;font-variant-numeric:tabular-nums}
.panel{background:hsl(var(--card));border:1px solid hsl(var(--border));border-radius:var(--radius);padding:4px 24px;margin-bottom:16px;box-shadow:0 1px 2px 0 rgb(0 0 0/.04)}
.row{display:grid;grid-template-columns:1fr auto;gap:16px;align-items:center;padding:16px 0;border-bottom:1px solid hsl(var(--border))}
.row:last-child{border-bottom:0}
.who2{display:flex;align-items:center;min-width:0}
.av{width:32px;height:32px;border-radius:calc(var(--radius) - 2px);background:hsl(var(--muted));display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:hsl(var(--muted-foreground));flex:none;margin-right:12px}
.t{font-weight:550;font-size:14px;letter-spacing:-.01em}
.m{font-size:12.5px;color:hsl(var(--muted-foreground));word-break:break-all;font-variant-numeric:tabular-nums}
.tag{display:inline-flex;align-items:center;font-size:11.5px;height:22px;padding:0 8px;border-radius:6px;background:hsl(var(--secondary));color:hsl(var(--muted-foreground));font-weight:500;border:1px solid hsl(var(--border)/.6)}
.tag.ok{background:hsl(var(--primary));color:hsl(var(--primary-foreground));border-color:transparent}
.tag.bad{background:hsl(var(--destructive)/.12);color:hsl(var(--destructive));border-color:transparent}
.tag.n{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px}
.acts{display:flex;gap:8px;flex-wrap:wrap}
input,select{font:inherit;height:36px;border:1px solid hsl(var(--input));border-radius:calc(var(--radius) - 2px);padding:0 12px;background:hsl(var(--background));color:hsl(var(--foreground));width:100%;font-size:13.5px}
input:focus-visible,select:focus-visible{outline:2px solid hsl(var(--ring));outline-offset:1px}
label{font-size:12.5px;color:hsl(var(--foreground));font-weight:500;display:block;margin-bottom:6px}
.search{display:flex;gap:8px;margin-bottom:20px}
.empty{padding:32px 0;color:hsl(var(--muted-foreground));font-size:13.5px;text-align:center}
.bar{height:8px;border-radius:99px;background:hsl(var(--muted));overflow:hidden;margin-top:8px}
.bar i{display:block;height:100%;background:hsl(var(--primary));border-radius:99px}
.mask{position:fixed;inset:0;background:rgb(0 0 0/.5);z-index:45;opacity:0;pointer-events:none;transition:opacity .15s}
.mask.on{opacity:1;pointer-events:auto}
.burger{display:none;width:36px;height:36px;border:1px solid hsl(var(--border));background:hsl(var(--background));border-radius:calc(var(--radius) - 2px);align-items:center;justify-content:center;cursor:pointer}
.burger svg{width:16px;height:16px}
.two{display:grid;grid-template-columns:1.45fr 1fr;gap:16px;align-items:start}
@media(max-width:980px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.two{grid-template-columns:1fr}}
@media(max-width:860px){
  .burger{display:inline-flex}
  .rail{transform:translateX(-100%);transition:transform .18s;width:264px;box-shadow:0 4px 24px rgb(0 0 0/.16)}
  .rail.on{transform:none}
  .main{margin-left:0;padding:22px 16px 96px}
  h1{font-size:21px}
  .chips{margin-left:0;width:100%;overflow-x:auto;padding-bottom:2px}
  .row{grid-template-columns:1fr}
  .chart{height:112px}
  .panel{padding:4px 16px}
  .card{padding:18px}
  .k{padding:16px}
}
`;

const IC = {
  dash: '<path d="M4 13h6V4H4zM14 20h6V9h-6zM4 20h6v-4H4zM14 6h6V4h-6z"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.2 2.5-5 5.5-5s5.5 1.8 5.5 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 20c0-2 .6-3.6 1.8-4.4"/>',
  price: '<path d="M12 3v18M8 7h6.5a2.5 2.5 0 0 1 0 5H9.5a2.5 2.5 0 0 0 0 5H16"/>',
  log: '<path d="M4 19V9M9 19V5M14 19v-7M19 19v-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
};

const TAB = [
  ["ringkasan", "Ringkasan", IC.dash],
  ["pengguna", "Pengguna", IC.users],
  ["harga", "Harga", IC.price],
  ["log", "Storan R2", IC.log],
  ["emel", "Emel", IC.mail],
  ["audit", "Audit", IC.log],
];

const html = () => `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>peti · admin</title><style>${CSS}</style></head><body>
<div class="mask" id="mask"></div>
<aside class="rail" id="rail">
  <a class="logo" href="/"><i></i>peti</a>
  <div class="who" id="who">…</div>
  <div class="grp">Operasi</div>
  <nav class="nav">${TAB.map(([id, n, p]) => `<a href="#${id}" data-tab="${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>${n}</a>`).join("")}</nav>
  <div class="rail-foot"><a class="btn ghost sm" href="/profil">Profil saya</a><button class="btn ghost sm" id="out">Keluar</button></div>
</aside>
<header class="top"><button class="burger" id="burger" aria-label="menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><a class="logo" href="/"><i></i>peti</a><span style="margin-left:auto" class="tag ok">admin</span></header>
<main class="main" id="main"></main>
<script>
const $=(s)=>document.querySelector(s);
const esc=(v)=>String(v??"").replace(/[&<>"]/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const K=new URLSearchParams(location.search).get('k');
const api=async(p,opt={})=>{p+=K?(p.includes('?')?'&':'?')+'k='+K:'';const r=await fetch(p,{...opt,credentials:"include",headers:{...(opt.body?{"content-type":"application/json"}:{}),...(opt.headers||{})}});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||j.error||("HTTP "+r.status));return j};
const sz=(b)=>b>=1073741824?(b/1073741824).toFixed(2)+" GB":b>=1048576?(b/1048576).toFixed(1)+" MB":b>=1024?Math.round(b/1024)+" KB":b+" B";
const GB=(b)=>Math.round(b/1073741824*100)/100;
const when=(t)=>new Date(t*1000).toLocaleString("ms-MY",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});
const dayLbl=(d)=>new Date(d*86400000).toLocaleDateString("ms-MY",{day:"2-digit",month:"short"});
let cur="ringkasan", range=14, q="";
const go=(t)=>{cur=t;location.hash=t;document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("on",a.dataset.tab===t));$("#rail").classList.remove("on");$("#mask").classList.remove("on");render()};
document.querySelectorAll(".nav a").forEach(a=>a.onclick=(e)=>{e.preventDefault();go(a.dataset.tab)});
$("#burger").onclick=()=>{$("#rail").classList.add("on");$("#mask").classList.add("on")};
$("#mask").onclick=()=>{$("#rail").classList.remove("on");$("#mask").classList.remove("on")};
$("#out").onclick=async()=>{await api("/v1/auth/logout",{method:"POST"});location.href="/admin/masuk"};

const head=(t,s,right)=>'<div class="head"><div><h1>'+esc(t)+'</h1><p class="sub">'+esc(s)+'</p></div>'+(right||'')+'</div>';
const spark=(v)=>{const m=Math.max(...v,1),w=70,h=28;if(m===0)return "";return '<svg class="sp" viewBox="0 0 '+w+' '+h+'"><polyline points="'+v.map((x,i)=>((i/(v.length-1||1))*w).toFixed(1)+','+(h-2-(x/m)*(h-6)).toFixed(1)).join(" ")+'" fill="none" stroke="#8aa300" stroke-width="1.7" stroke-linejoin="round"/></svg>'};
const kpi=(l,v,u,v2)=>'<div class="k"><span>'+l+'</span><b>'+esc(v)+' <i class="u">'+esc(u||"")+'</i></b>'+spark(v2)+'</div>';

function barsChart(s,key,key2){
  const W=Math.max(300,s.length*24),H=120,m=Math.max(...s.map(x=>x[key]),1);
  const bw=Math.max(4,Math.min(14,W/s.length-8));
  const rects=s.map((x,i)=>{const h=Math.max(1,(x[key]/m)*(H-14));const last=i===s.length-1;return '<rect x="'+(i*(W/s.length)+((W/s.length)-bw)/2)+'" y="'+(H-h)+'" width="'+bw+'" height="'+h+'" rx="3" fill="'+(last?"#c6ff00":"#dfe5cd")+'"><title>'+dayLbl(x.d)+' · '+sz(x[key])+'</title></rect>'}).join("");
  const pts=s.map((x,i)=>(i*(W/s.length)+W/s.length/2).toFixed(1)+','+(H-Math.max(1,(x[key2]/m)*(H-14))).toFixed(1)).join(" ");
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+
    [0,.25,.5,.75,1].map(f=>'<line x1="0" x2="'+W+'" y1="'+(H-f*(H-14))+'" y2="'+(H-f*(H-14))+'" stroke="'+(f===1?"#e2e6d6":"#f1f3ea")+'" stroke-width="1"/>').join("")+'<text x="2" y="10" font-size="9" fill="#7b8474">'+sz(m)+'</text>'+
    rects+'<polyline points="'+pts+'" fill="none" stroke="#111310" stroke-width="1.8" stroke-linejoin="round"/></svg>';
}
function areaChart(s,key){
  const W=Math.max(300,s.length*24),H=120,m=Math.max(...s.map(x=>x[key]),1);
  const pts=s.map((x,i)=>(i*(W/s.length)+W/s.length/2).toFixed(1)+','+(H-3-(x[key]/m)*(H-16)).toFixed(1));
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ff00" stop-opacity=".55"/><stop offset="1" stop-color="#c6ff00" stop-opacity="0"/></linearGradient></defs>'+
    '<polygon points="'+pts.join(" ")+' '+W+','+H+' 0,'+H+'" fill="url(#g1)"/><polyline points="'+pts.join(" ")+'" fill="none" stroke="#7d9c00" stroke-width="1.8" stroke-linejoin="round"/></svg>';
}
const axis=(s)=>'<div class="ax"><span>'+dayLbl(s[0].d)+'</span><span>'+dayLbl(s[Math.floor(s.length/2)].d)+'</span><span>hari ini</span></div>';

async function render(){
  const main=$("#main");
  main.innerHTML='<p class="sub" style="padding:20px 0">memuatkan…</p>';
  const url="/v1/admin/data?tab="+cur+(cur==="log"?"&range="+range:"")+(cur==="pengguna"?"&q="+encodeURIComponent(q):"");
  const d=await api(url).catch(e=>({error:e.message}));
  if(d.error){main.innerHTML=head("Ralat",d.error);return}
  if(d.me)$("#who").textContent=d.me;
  ({ringkasan,pengguna,harga,log,emel,audit}[cur]||ringkasan)(d);
}

function ringkasan(d){
  const t=d.totals, s=d.series||[];
  $("#main").innerHTML=head("Ringkasan","Keadaan peti sekarang — storan, akaun dan agent.",'<div class="chips"><a class="chip" href="#log">Storan R2 →</a></div>')+
  '<div class="cards">'+kpi("Akaun",t.accounts,"",s.map(x=>x.n||0))+kpi("Data",sz(t.bytes),"",s.map(x=>x.stored||0))+kpi("Agent",t.agents,"",s.map(x=>x.n||0))+kpi("Snapshot",t.snapshots,"",s.map(x=>x.up||0))+'</div>'+
  '<div class="card"><div class="ct"><h2>Naik vs pulih · 14 hari</h2><div class="lg"><span><i class="dot" style="background:#c6ff00"></i>naik</span><span><i class="dot" style="background:#111310"></i>pulih</span></div></div>'+
    barsChart(s,"up","down")+axis(s)+'</div>'+
  '<div class="ct" style="margin:20px 0 8px"><h2>Akaun terbaharu</h2></div><div class="panel">'+
    d.recent.map(a=>'<div class="row"><div class="who2"><span class="av">'+esc((a.email||a.id).slice(0,1).toUpperCase())+'</span><div><div class="t">'+esc(a.email||a.id)+'</div><div class="m">'+sz(a.used_bytes)+' · '+esc(a.plan)+' · '+esc(when(a.created_at))+'</div></div></div><div class="acts"><span class="tag'+(a.frozen?" bad":" ok")+'">'+(a.frozen?"beku":"aktif")+'</span></div></div>').join("")+'</div>';
}

function pengguna(d){
  $("#main").innerHTML=head("Pengguna","Cari ikut emel atau id, sunting plan dan had.",'')+
  '<form class="search" id="sf"><input name="q" placeholder="emel atau id" value="'+esc(q)+'"><button class="btn">Cari</button></form><div class="panel">'+
  (d.users.length?d.users.map(a=>'<div class="row"><div class="who2"><span class="av">'+esc((a.email||a.id).slice(0,1).toUpperCase())+'</span><div style="min-width:0"><div class="t">'+esc(a.email||a.id)+'</div><div class="m">'+esc(a.id)+'</div><div class="m">'+sz(a.used_bytes)+' / '+GB(a.quota_bytes)+' GB · '+esc(a.plan)+' · '+esc(a.retention_days)+'h</div><div class="bar"><i style="width:'+Math.min(100,a.used_bytes/a.quota_bytes*100)+'%"></i></div></div></div><div class="acts">'+
    '<button class="btn ghost sm" data-edit="'+esc(a.id)+'" data-plan="'+esc(a.plan)+'" data-quota="'+GB(a.quota_bytes)+'" data-ret="'+esc(a.retention_days)+'">Sunting</button>'+
    '<button class="btn ghost sm" data-freeze="'+esc(a.id)+'" data-v="'+(a.frozen?0:1)+'">'+(a.frozen?"Buka":"Beku")+'</button>'+
    '<button class="btn ghost sm" data-admin="'+esc(a.id)+'" data-v="'+(a.is_admin?0:1)+'">'+(a.is_admin?"−admin":"+admin")+'</button></div></div>').join(""):'<div class="empty">Tiada akaun sepadan.</div>')+'</div>';
  $("#sf").onsubmit=(e)=>{e.preventDefault();q=e.target.q.value;render()};
  document.querySelectorAll("[data-freeze]").forEach(b=>b.onclick=()=>act({do:"freeze",id:b.dataset.freeze,v:+b.dataset.v}));
  document.querySelectorAll("[data-admin]").forEach(b=>b.onclick=()=>act({do:"admin",id:b.dataset.admin,v:+b.dataset.v}));
  document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>{
    const qu=prompt("Kuota GB",b.dataset.quota); if(qu===null)return;
    const pl=prompt("Plan (free/y1/pro/worm)",b.dataset.plan); if(pl===null)return;
    const re=prompt("Retensi hari",b.dataset.ret); if(re===null)return;
    act({do:"account",id:b.dataset.edit,quota_gb:+qu,plan:pl,retention_days:+re});
  });
}

function harga(d){
  $("#main").innerHTML=head("Harga","Landing baca nilai ini terus. Sunting dengan hati-hati.",'')+'<div class="panel">'+
  d.plans.map(p=>'<div class="row"><div><div class="t">'+esc(p.name)+' <span class="tag n">'+esc(p.id)+'</span>'+(p.active?'':' <span class="tag bad">mati</span>')+'</div><div class="m">$'+(p.price_cents/100).toFixed(2)+' / '+esc(p.period)+' · '+GB(p.quota_bytes)+' GB · '+esc(p.retention_days)+' hari</div></div><div class="acts"><button class="btn ghost sm" data-plan="'+esc(p.id)+'" data-price="'+(p.price_cents/100)+'" data-quota="'+esc(GB(p.quota_bytes))+'" data-ret="'+esc(p.retention_days)+'" data-active="'+esc(p.active)+'">Sunting</button></div></div>').join("")+'</div>';
  document.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{
    const pr=prompt("Harga (USD)",b.dataset.price); if(pr===null)return;
    const qu=prompt("Kuota GB",b.dataset.quota); if(qu===null)return;
    const re=prompt("Retensi hari",b.dataset.ret); if(re===null)return;
    act({do:"plan",id:b.dataset.plan,price:+pr,quota_gb:+qu,retention_days:+re,active:+!+b.dataset.active});
  });
}

function log(d){
  const s=d.series, k=d.kpi, peak=k.peak||1, topMax=Math.max(...d.top.map(x=>x.b),1);
  $("#main").innerHTML=head("Storan R2","Jumlah naik, pulih, ruang tersimpan dan akaun paling berat.",'<div class="chips">'+[7,14,30].map(n=>'<button class="chip'+(d.range===n?" on":"")+'" data-r="'+n+'">'+n+' hari</button>').join("")+'</div>')+
  '<div class="cards">'+kpi("Naik",sz(k.up),"",s.map(x=>x.up))+kpi("Pulih",sz(k.down),"",s.map(x=>x.down))+kpi("Operasi",k.ops,"",s.map(x=>x.n))+kpi("Puncak simpan",sz(peak),"",s.map(x=>x.stored))+'</div>'+
  '<div class="two"><div>'+
    '<div class="card"><div class="ct"><h2>Naik vs pulih · '+d.range+' hari</h2>'+(k.down?"":'<span class="tag">pulih belum direkod</span>')+'<div class="lg"><span><i class="dot" style="background:#c6ff00"></i>naik</span><span><i class="dot" style="background:#111310"></i>pulih</span></div></div>'+barsChart(s,"up","down")+axis(s)+'</div>'+
    '<div class="card"><div class="ct"><h2>Ruang tersimpan</h2><div class="lg"><span class="tag">puncak '+sz(peak)+'</span></div></div>'+areaChart(s,"stored")+axis(s)+'</div>'+
  '</div><div>'+
    '<div class="card"><div class="ct"><h2>Akaun paling berat</h2></div>'+
      (d.top.length?d.top.map(t=>'<div style="padding:9px 0"><div class="m" style="display:flex;justify-content:space-between;gap:8px"><span class="t" style="font-size:13px">'+esc(t.account_id)+'</span><span>'+sz(t.b)+'</span></div><div class="bar"><i style="width:'+Math.min(100,t.b/topMax*100)+'%"></i></div></div>').join(""):'<div class="empty">Belum ada naik.</div>')+'</div>'+
    '<div class="card"><div class="ct"><h2>Pecahan peristiwa</h2></div>'+
      d.kinds.map(x=>'<div style="display:flex;justify-content:space-between;padding:7px 0;font-size:13px"><span class="tag n">'+esc(x.kind)+'</span><b style="font-variant-numeric:tabular-nums">'+x.n+'</b></div>').join("")+
      '<div style="display:flex;justify-content:space-between;padding:7px 0;font-size:13px;border-top:1px solid var(--line2);margin-top:4px"><span class="tag">call</span><b>'+d.calls+'</b></div></div>'+
  '</div></div>'+
  '<div class="ct" style="margin:20px 0 8px"><h2>Operasi terkini</h2></div><div class="panel">'+
    (d.ops.length?d.ops.map(o=>'<div class="row"><div><div class="t" style="font-size:13.5px"><span class="tag'+(o.op==="up"?" ok":"")+'">'+esc(o.op)+'</span> <span class="m">'+esc(o.account_id)+'</span></div></div><div style="display:flex;gap:10px;align-items:center"><span class="m">'+sz(o.bytes)+'</span><span class="tag">'+esc(when(o.ts))+'</span></div></div>').join(""):'<div class="empty">Tiada operasi lagi.</div>')+'</div>';
  document.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{range=+b.dataset.r;render()});
}

function emel(d){
  $("#main").innerHTML=head("Emel","Peringatan hari ke-5 dan ke-6 untuk akaun free.",'')+
  '<div class="cards"><div class="k"><span>d5 dihantar</span><b>'+(d.d5||0)+'</b></div><div class="k"><span>d6 dihantar</span><b>'+(d.d6||0)+'</b></div><div class="k"><span>akan dihantar</span><b>'+(d.due||0)+'</b></div></div>'+
  '<div class="acts"><button class="btn" id="run">Jalan sekarang</button><button class="btn ghost" id="test">Hantar ujian ke saya</button></div><p class="sub" id="msg" style="margin-top:14px"></p>';
  $("#run").onclick=async()=>{$("#msg").textContent="…";$("#msg").textContent=JSON.stringify(await api("/v1/admin/email/run",{method:"POST"}))};
  $("#test").onclick=async()=>{$("#msg").textContent="…";$("#msg").textContent=JSON.stringify(await api("/v1/admin/email/test",{method:"POST"}))};
}

function audit(d){
  const TONE={plan:"ok",account:"",freeze:"bad",admin:"",delete:"bad"};
  $("#main").innerHTML=head("Audit","Setiap tindakan admin, siapa dan nilai apa yang diubah.",'')+'<div class="panel">'+
  (d.rows.length?d.rows.map(a=>'<div class="row"><div><div class="t" style="font-size:13.5px"><span class="tag '+(TONE[a.action]||"")+'">'+esc(a.action)+'</span> <span class="m">'+esc(a.target)+'</span></div><div class="m">'+esc(a.meta||"")+'</div></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="m">'+esc(a.who)+'</span><span class="tag">'+esc(when(a.ts))+'</span></div></div>').join(""):'<div class="empty">Belum ada tindakan direkod.</div>')+'</div>';
}

async function act(o){
  const r=await api("/v1/admin/act",{method:"POST",body:JSON.stringify(o)}).catch(e=>({error:e.message}));
  if(r.error)alert(r.error); else render();
}

go(new URLSearchParams(location.search).get("tab")||location.hash.slice(1)||"ringkasan");
</script></body></html>`;

const LOGIN = (err) => `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>peti · admin masuk</title><style>${CSS}.box{max-width:368px;margin:11vh auto;padding:0 18px}form{display:grid;gap:10px;margin-top:18px}.card{padding:22px}</style></head><body>
<div class="box"><a class="logo" href="/"><i></i>peti</a><div class="card" style="margin-top:18px"><h1 style="font-size:23px">Masuk admin</h1><p class="sub">Emel dan kata laluan akaun admin.</p>
${err ? `<p class="tag bad" style="margin-top:10px;display:inline-block">${err}</p>` : ""}
<form id="f"><div><label for="e">Emel</label><input id="e" type="email" autocomplete="username" required></div><div><label for="p">Kata laluan</label><input id="p" type="password" autocomplete="current-password" required></div><button class="btn">Masuk</button></form></div>
<p class="sub" style="margin-top:14px"><a href="/">Balik ke peti</a></p></div>
<script>
document.getElementById("f").onsubmit=async(e)=>{e.preventDefault();const r=await fetch("/v1/admin/login",{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({email:e.target.e.value,password:e.target.p.value})});if(r.ok)location.href="/admin";else{const j=await r.json().catch(()=>({}));alert(j.message||"gagal masuk")}};
</script></body></html>`;

export const adminPage = () => html();
export const adminLoginPage = (err) => LOGIN(err || "");
