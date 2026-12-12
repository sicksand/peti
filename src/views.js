// Peti views — BM (ms) dan EN. Semua teks UI melalui S[lang].
const S = {
  ms: {
    lang: "ms", other: "en", otherLabel: "EN", switchHref: "/en", home: "/",
    title: "peti | Tempat simpan bagi agent kau",
    desc: "Peti simpan fail agent kau. Satu panggilan tool, fail naik dan berkunci. Pulih balik disemak SHA-256. Muat turun percuma.",
    nav: [["#pasang", "Cara pasang"], ["#kenapa", "Kenapa"], ["#harga", "Harga"], ["#soalan", "Soalan"], ["/llms.txt", "Untuk agent"]],
    cta: "Mula pakai",
    petiLabel: "Buka peti",
    pillLoad: "memuatkan…", pillReady: "siap",
    pillTpl: "{v} tersimpan, {n} agent",
    useCards: [["Simpan", "Satu tool call, fail terus naik. Dedupe ikut isi."], ["Snapshot", "Satu id untuk satu keadaan projek, luput ikut plan."], ["Pulih", "Manifest + URL bertandatangan, hash disemak setiap part."]],
    h1: "Tempat simpan bagi agent kau.",
    sub: "Satu panggilan tool, fail naik dan berkunci. Pulih balik disemak SHA-256, muat turun percuma. Bayar bila guna — bukan langganan.",
    cmdLabel: "Tampal dalam chat AI kau",
    cmd: "pasangkan peti dari https://peti.sanasini.link/install",
    cmdAlt: "Atau pilih app kau sendiri →",
    copy: "salin", copied: "disalin", sel: "pilih", themeLabel: "tema",
    term: ["$ peti push ./projek", "snapshot 8abb13ba · 17 objek · 0.3 MB", "$ peti pull 8abb13ba ./pulih", "restore 17 fail · hash disemak", "✓ 17/17 sha256 sama", "$ sqlite3 pulih/data.db \"pragma integrity_check\"", "ok", "", "# 343 MB round-trip: naik 68s, pulih 27s"],
    instEyebrow: "Sambung agent yang kau guna sekarang",
    instH: "Pilih agent yang kau guna. Takde config yang nak dihafal.",
    instSub: "Satu URL MCP, satu header token. Salin baris di bawah.",
    instSteps: ["Mula pakai di bawah.", "Tampal config dalam app kau, sekali je.", "Agent boleh segera backup_put dan backup_snapshot."],
    whyEyebrow: "Kenapa peti",
    whyH: "Backup yang faham agent, bukan cuma folder.",
    why: [["01", "Fail yang sama, simpan sekali je.", "Dedupe ikut isi (SHA-256). Sepuluh agent backup fail yang sama, kau bayar untuk satu fail je."], ["02", "Pulih balik yang tak menipu.", "Setiap blob di-hash. \"Berjaya\" bermakna bait sama, bukan sekadar HTTP 200."], ["03", "Snapshot, bukan timbunan.", "Satu id untuk satu keadaan projek. Luput automatik ikut plan, tak ada sampah bertahun-tahun."], ["04", "Muat turun percuma, selamanya.", "Kami tak cas muat turun. Pulih 300 GB pun tak ada bil tak dugaan."]],
    priceEyebrow: "Harga",
    priceH: "Mula percuma. Naik bila kau perlu.",
    monthly: "Bulan", yearly: "Tahun",
    priceSub: "Bayaran manual — tak ada auto-renew, tak ada caj tersembunyi. Semua fi dalam halaman bayaran balik.",
    priceNote: "Pulihan manual $19 sekali kalau akaun beku lepas 30 hari. Tak ada auto-renew, tak ada caj tersembunyi.",
    plans: [
      ["Gratis", "$0", "selamanya", ["1 GB", "versi 7 hari, beku 30 hari", "25 MB / fail", "3 kali pulih / bulan"], "Mula pakai", "#token"],
      ["Simpan", "$15", "tahun · 10 GB", ["10 GB", "versi 365 hari", "100 MB / fail", "pulih tanpa had"], "Mula Simpan", "/bayar?plan=y1"],
      ["Pro", "$45", "tahun · 50 GB", ["50 GB", "versi 365 hari", "500 MB / fail", "sokongan keutamaan"], "Mula Pro", "/bayar?plan=pro"],
      ["WORM 7 tahun", "RM399", "sebulan · 500 GB", ["kunci objek", "manifest bertandatangan", "log audit boleh di-eksport", "untuk bid / RFQ"], null, null]
    ],
    cmpEyebrow: "Banding", cmpH: "Pilihan yang orang selalu tanya.",
    cmpHead: ["", "peti", "rclone + B2", "Google Drive", "git"],
    cmp: [["MCP asli, agent terus guna", "Ya", "Tidak", "Tidak", "Tidak"], ["Snapshot bertarikh luput", "Ya", "Manual", "Tidak", "Branch sendiri"], ["Semak hash masa pulih", "Ya", "Tidak", "Tidak", "Ya"], ["Muat turun", "$0", "$0.01/GB lebih 3×", "Kuota", "—"], ["Fail besar / binari", "Ya (potong-kecil)", "Ya", "Ya", "Buruk"], ["Dedupe ikut isi", "Ya", "Tidak", "Tidak", "Ya"]],
    tokEyebrow: "Token", tokH: "Mula pakai percuma.",
    tokSub: "1 GB, versi 7 hari, takde kad. Had 3 akaun sehari untuk setiap IP.",
    nameL: "Nama agent / projek", nameP: "agent-scraper-01",
    emailL: "Emel (pilihan, untuk invois)", emailP: "kau@contoh.my",
    consent: "Saya setuju Terma dan Privasi. Emel hanya untuk invois dan isu akaun.",
    consentErr: "Tandakan persetujuan dulu.",
    create: "Cipta token",
    tokOk: "Token dicipta. Simpan sekarang — dipapar sekali sahaja.",
    pwL: "Kata laluan (min 10 aksara)", pwP: "kata laluan", loginLink: "Dah ada akaun? Masuk", tokCopy: "Salin config", tokAcct: "token akaun (masuk profil)", tokAgentLine: "config agent (tampal dalam AI kau)", tokProfile: "Buka profil", tokProfileHint: "tambah agent, lihat apa yang disimpan, batal token",
    faqEyebrow: "Soalan", faqH: "Yang orang selalu tanya.",
    faq: [
      ["Siapa boleh baca fail saya?", "Hanya orang yang pegang token akaun. Storan tak boleh disenarai awam. URL muat turun sah 15 minit dan ditandatangan."],
      ["Apa jadi bila quota penuh?", "Tulis baru dapat 402 sampai anda top-up. Data siap ada tak pernah dipadam sebab quota."],
      ["Macam mana nak pulihkan?", "backup_restore balikkan manifest + URL. CLI peti pull turunkan fail dan semak hash setiap bahagian. Pulihan manual $19 kalau anda nak orang buat."],
      ["Boleh keluar?", "Boleh. Semua fail boleh di-export, akaun dipadam penuh dalam 24 jam selepas minta."],
      ["Data di mana?", "Dalam storan objek milik peti. Muat turun percuma, jadi pulih tak dicaj."],
      ["Ada SLA?", "Sasaran uptime 99.9% untuk tulis dan baca. Kami tak cukup sejarah untuk janji SLA berbayar — jaminan sebenar: kalau restore gagal sebab kami, kredit 3 bulan."],
      ["Ada testimoni?", "Belum. Peti baru, tiada ulasan yang direka. Angka di halaman ini dari ujian kami sendiri, bukan kajian."]
    ],
    finalEyebrow: "Mula", finalH: "Buka peti sekarang", finalBtn: "Mula pakai", finalAlt: "Untuk agent baca",
    footCols: [["Produk", [["#pasang", "Cara pasang"], ["#harga", "Harga"], ["/profil", "Profil"], ["/health", "Status"], ["/llms.txt", "llms.txt"]]], ["Untuk agent", [["/install", "install.md"], ["/mcp", "Endpoint MCP"]]], ["Lain", [["#soalan", "Soalan"], ["#token", "Token"], ["/delete", "Padam akaun"], ["mailto:shafiq@sanasini.link?subject=berhenti%20emel", "Berhenti emel"]]], ["Legal", [["/privacy", "Privasi"], ["/terms", "Terma"], ["/refunds", "Bayaran balik"], ["/cookies", "Cookies"]]]],
    biz: "peti · projek persendirian Shafiq Mustapa, Malaysia · shafiq@sanasini.link · 13 tahun ke atas, bayaran 18+",
    footLine: "peti · backup untuk agent · data milik peti, muat turun percuma · harga USD, MY boleh bayar FPX",
    cookie: "Peti guna localStorage untuk tema dan banner ini sahaja — tak ada cookie tracking, tak ada analytics.",
    cookieOk: "Faham", cookieMore: "Cookies",
    altShot: "Terminal peti menunjukkan push, pull dan semakan hash berjaya"
  },
  en: {
    lang: "en", other: "ms", otherLabel: "BM", switchHref: "/", home: "/en",
    title: "peti | Give your agent somewhere to store things",
    desc: "Agent backup over MCP: files stored, locked snapshots, SHA-256 verified restore. Egress $0.",
    nav: [["#pasang", "Setup"], ["#kenapa", "Why"], ["#harga", "Pricing"], ["#soalan", "Questions"], ["/llms.txt", "For agents"]],
    cta: "Get a token",
    petiLabel: "Open Peti",
    pillLoad: "loading…", pillReady: "ready",
    pillTpl: "{v} stored, {n} agents",
    useCards: [["Store", "One tool call and the file is stored. Dedupe ikut isid."], ["Snapshot", "One id per project state, expiring with your plan."], ["Restore", "Manifest plus signed URLs, every part hash-checked."]],
    h1: "Give your agent somewhere to store things.",
    sub: "One tool call and the file is stored and locked. SHA-256 verified restore, $0 egress. Pay per use — not a subscription.",
    cmdLabel: "Paste into your AI chat or agent",
    cmd: "pasangkan peti dari https://peti.sanasini.link/install",
    cmdAlt: "Or pick your own app →",
    copy: "copy", copied: "copied", sel: "select", themeLabel: "theme",
    term: ["$ peti push ./project", "snapshot 8abb13ba · 17 objects · 0.3 MB", "$ peti pull 8abb13ba ./restore", "restore 17 files · hashes checked", "✓ 17/17 sha256 match", "$ sqlite3 restore/data.db \"pragma integrity_check\"", "ok", "", "# 343 MB round-trip: up 68s, down 27s"],
    instEyebrow: "Connect the agent you already use",
    instH: "Pick your agent. Nothing to memorise.",
    instSub: "One MCP URL, one token header. Copy the line below.",
    instSteps: ["Get a token below.", "Paste the config into your app, once.", "The agent can call backup_put and backup_snapshot."],
    whyEyebrow: "Why peti",
    whyH: "Backup that understands agents, not just folders.",
    why: [["01", "Same file, stored once.", "SHA-256 dedupe. Ten agents backing up the same file, you pay for one."], ["02", "Restore that does not lie.", "Every blob is hashed. \"Success\" means identical bytes, not just HTTP 200."], ["03", "Snapshots, not piles.", "One id per project state. Expires with your plan, no years of junk."], ["04", "$0 egress, forever.", "We do not charge downloads. A 300 GB restore has no surprise bill."]],
    priceEyebrow: "Pricing",
    priceH: "Start free. Upgrade when you need it.",
    monthly: "Monthly", yearly: "Yearly",
    priceSub: "Manual billing: no auto-renew, no hidden fees. Every fee is listed on the refunds page.",
    priceNote: "Manual rescue $19 once if an account stays frozen past 30 days. No auto-renew, no hidden fees.",
    plans: [
      ["Gratis", "$0", "forever", ["1 GB", "7-day versions, 30-day freeze", "25 MB / object", "3 restores / month"], "Get a token", "#token"],
      ["Save", "$15", "per year · 10 GB", ["10 GB", "365-day versions", "100 MB / object", "unlimited restores"], "Start Save", "/bayar?plan=y1"],
      ["Pro", "$45", "per year · 50 GB", ["50 GB", "365-day versions", "500 MB / object", "priority support"], "Start Pro", "/bayar?plan=pro"],
      ["WORM 7 years", "RM399", "per month · 500 GB", ["kunci objek", "signed manifest", "exportable audit log", "for bids / RFQs"], null, null]
    ],
    cmpEyebrow: "Compare", cmpH: "The options people weigh.",
    cmpHead: ["", "peti", "rclone + B2", "Google Drive", "git"],
    cmp: [["MCP asli, agent boleh guna", "Yes", "No", "No", "No"], ["Snapshot bertarikh luput", "Yes", "Manual", "No", "Branch sendiri"], ["Semak hash masa pulih", "Yes", "No", "No", "Yes"], ["Egress", "$0", "$0.01/GB past 3×", "Quota", "—"], ["Fail besar / binari", "Ya (potong-kecil)", "Yes", "Yes", "Lemah"], ["Dedupe ikut isi", "Yes", "No", "No", "Yes"]],
    tokEyebrow: "Token", tokH: "Get a free token.",
    tokSub: "1 GB, 7-day versions, no card. Rate limit 3 accounts per IP per day.",
    nameL: "Agent / project name", nameP: "agent-scraper-01",
    emailL: "Email (optional, for invoices)", emailP: "you@example.com",
    consent: "I agree to the Terms and Privacy. Email is used for invoices and account issues only.",
    consentErr: "Tick the consent box first.",
    create: "Create token",
    tokOk: "Token created. Save it now — shown once.",
    pwL: "Password (min 10 chars)", pwP: "password", loginLink: "Already have an account? Sign in", tokCopy: "Copy config", tokAcct: "account token (profile login)", tokAgentLine: "agent config (paste into your AI)", tokProfile: "Open profile", tokProfileHint: "add agents, see what is stored, revoke tokens",
    faqEyebrow: "Questions", faqH: "What people ask first.",
    faq: [
      ["Who can read my files?", "Only whoever holds the account token. The storage is not publicly listable. Download URLs are signed and valid for 15 minutes."],
      ["What happens when quota is full?", "New writes get 402 until you top up. Existing data is never deleted because of quota."],
      ["How do I restore?", "backup_restore returns the manifest and URLs. The CLI checks every part's hash. Manual rescue is $19 if you want a human."],
      ["Can I leave?", "Yes. Every blob is exportable and the account is fully deleted within 24 hours of asking."],
      ["Where is the data?", "In peti's own object storage. Egress is free, so restores are never charged."],
      ["Is there an SLA?", "Target 99.9% uptime on reads and writes. Not enough history to promise a paid SLA yet — the real guarantee is a failed restore on us credits 3 months."],
      ["Any testimonials?", "None yet. peti is new, so no invented reviews. The numbers here come from our own tests."]
    ],
    finalEyebrow: "Start", finalH: "Start using peti", finalBtn: "Get a token", finalAlt: "For agents to read",
    footCols: [["Product", [["#pasang", "Setup"], ["#harga", "Pricing"], ["/health", "Status"], ["/llms.txt", "llms.txt"]]], ["For agents", [["/install", "install.md"], ["/mcp", "MCP endpoint"]]], ["More", [["#soalan", "Questions"], ["#token", "Token"], ["/en/delete", "Delete account"], ["mailto:shafiq@sanasini.link?subject=unsubscribe", "Unsubscribe"]]], ["Legal", [["/en/privacy", "Privacy"], ["/en/terms", "Terms"], ["/en/refunds", "Refunds"], ["/en/cookies", "Cookies"]]]],
    biz: "peti · a personal project by Shafiq Mustapa, Malaysia · shafiq@sanasini.link · 13+, billing 18+",
    footLine: "peti · backup for agents · data held by peti, $0 egress · USD pricing, MY can pay by FPX",
    cookie: "peti uses localStorage for the theme and this banner choice only — no tracking cookies, no analytics.",
    cookieOk: "Got it", cookieMore: "Cookies",
    altShot: "peti terminal showing push, pull and a passing hash check"
  }
};

const CSS = `
  :root{
    --bg:#f7f8f3;--fg:#141414;--soft:#fbfcf8;--card:#fff;
    --mut:#5a6154;--mut2:#6b7566;--line:#dfe3d3;--line2:#eceee4;
    --acc:#c6ff00;--acc-fg:#141414;--code-bg:#0b0d0a;--code-fg:#dfe7d6;--code-dim:#8b9a7f;--code-prompt:#c6ff00;--code-ok:#4ade80;
    --ok:#0b7d55;--err:#c0392b;
    --sans:"Manrope",ui-sans-serif,system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace;
    --r:10px;--maxw:1180px;
  }
  html[data-theme="dark"]{
    --bg:#0a0a0a;--fg:#f4f6ee;--soft:#14170f;--card:#15180f;
    --mut:#c3ccbd;--mut2:#9aa694;--line:#2f3626;--line2:#20241a;
    --code-bg:#070807;--code-fg:#e3eadd;--code-dim:#8b9a7f;
    --ok:#4ade80;--err:#ff8a8a;
  }
  *{box-sizing:border-box}
  html{overflow-x:clip}
  body{margin:0;background:var(--bg);color:var(--fg);font:400 16.5px/1.62 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:clip}
  a{color:inherit}
  button{font:inherit;cursor:pointer}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:0 24px}
  :focus-visible{outline:2.5px solid var(--fg);outline-offset:3px;border-radius:3px}
  .skip{position:absolute;left:-999px;top:10px;background:var(--acc);color:var(--acc-fg);padding:10px 14px;border-radius:var(--r);z-index:99;font-weight:600}
  .skip:focus{left:12px}

  /* header */
  header.top{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--line2)}
  .nav{display:flex;align-items:center;justify-content:space-between;height:64px;gap:12px}
  .logo{font:700 21px/1 var(--sans);letter-spacing:-.03em;text-decoration:none;display:inline-flex;align-items:center;min-height:44px}
  .nav .links{display:none;gap:2px;flex:1;justify-content:center}
  .nav .links a{text-decoration:none;font-size:15px;color:var(--mut);padding:0 11px;min-height:44px;display:inline-flex;align-items:center;border-radius:var(--r)}
  .nav .links a:hover{color:var(--fg);background:var(--soft)}
  .nav .acts{display:flex;align-items:center;gap:6px}
  @media(min-width:980px){.nav .links{display:flex}.nav .burger{display:none}}
  .icon-btn{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:0;border-radius:var(--r);color:var(--mut)}
  .icon-btn:hover{color:var(--fg);background:var(--soft)}
  .icon-btn svg{width:18px;height:18px}
  html[data-theme="light"] .moon{display:none}
  html[data-theme="dark"] .sun{display:none}
  .lang{font:600 13px/1 var(--sans);letter-spacing:.02em;color:var(--mut);text-decoration:none;padding:0 12px;min-height:44px;display:inline-flex;align-items:center;display:inline-flex;align-items:center;border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line)}
  .lang:hover{color:var(--fg)}
  .burger{display:inline-flex}
  .burger svg{width:20px;height:20px}
  .sheet{display:none;border-top:1px solid var(--line2);background:var(--bg);padding:8px 24px 18px}
  .sheet.open{display:block}
  .sheet a{display:block;padding:14px 0;text-decoration:none;font-size:17px;border-bottom:1px solid var(--line2)}
  .sheet a:last-child{border-bottom:0}

  /* type */
  .label{display:inline-block;font:600 12px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--mut2);background:var(--card);border:1px solid var(--line);border-radius:99px;padding:7px 11px;margin:0 0 14px}
  h1{font:700 clamp(34px,6vw,72px)/1.05 var(--sans);letter-spacing:-.032em;margin:0 auto 20px;max-width:16ch}
  h2{font:600 clamp(26px,3.2vw,40px)/1.16 var(--sans);letter-spacing:-.025em;margin:0 0 14px;max-width:22ch}
  h3{font:600 18.5px/1.4 var(--sans);letter-spacing:-.01em;margin:0 0 6px}
  p{margin:0 0 16px}
  .sub{font-size:18px;color:var(--mut);max-width:58ch;margin:0 auto 30px}
  .sec{padding-top:96px}
  .sec .sub{margin-left:0}
  .intro{color:var(--mut);max-width:62ch;margin:0 0 32px}


  /* hero split */
  .hero2{display:grid;grid-template-columns:1fr;gap:34px;text-align:left;padding-top:56px;align-items:center}
  @media(min-width:960px){.hero2{grid-template-columns:1.02fr .98fr;gap:52px;padding-top:76px}.hero2 h1{max-width:15ch}.hero2 .sub{max-width:44ch}}
  .hero2:before{display:none}
  .hero-l{min-width:0}
  .count{display:inline-flex;align-items:center;gap:8px;background:var(--card);border:1px solid var(--line);border-radius:99px;padding:7px 13px;font-size:13px;color:var(--mut);margin:0 0 22px}
  .count i{width:7px;height:7px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 40%,transparent)}
  .cmdlabel{font:600 12px/1 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--mut2);margin:26px 0 10px}
  .cmd{margin:0;max-width:none}
  .trust{display:flex;gap:16px;flex-wrap:wrap;margin-top:18px;font-size:13px;color:var(--mut2)}
  .trust span{display:inline-flex;align-items:center;gap:6px}
  .trust span:before{content:"";width:5px;height:5px;border-radius:50%;background:var(--acc)}
  .hero-r{min-width:0}
  .hero-r .code{border-radius:12px}
  .hero-r .code p{display:flex;align-items:center;gap:8px}
  .hero-r .code .dot{width:7px;height:7px;border-radius:50%;background:var(--acc);display:inline-block}
  .usewrap{padding-top:44px}
  .cards3 .num{display:block;font:700 12px/1 var(--mono);color:var(--mut2);margin-bottom:12px}

  /* hero */
  .hero{position:relative;padding-top:80px;text-align:center}
  .hero:before{content:"";position:absolute;inset:auto 0 -120px 0;height:340px;z-index:-1;background:radial-gradient(46% 60% at 50% 50%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 70%)}
  .count{font-size:15px;color:var(--mut2);margin:0 0 20px}
  .count b{color:var(--fg)}
  .mark{position:relative;display:inline-block;white-space:nowrap}
  .mark svg{position:absolute;left:-2%;bottom:-.1em;width:104%;height:.2em;overflow:visible}
  .mark path{fill:none;stroke:var(--acc);stroke-width:6;stroke-linecap:round}
  .cmd{display:flex;align-items:center;gap:10px;max-width:520px;margin:0 auto;font:400 14px/1.5 var(--mono);text-align:left;background:var(--card);border-radius:12px;box-shadow:inset 0 0 0 1px var(--line),0 14px 30px -26px rgba(20,20,20,.5);padding:12px 12px 12px 16px}
  code,pre,kbd,samp{font-family:var(--mono);font-size:inherit}
  .cmd code{flex:1;min-width:0;overflow-wrap:anywhere;font-size:14px;line-height:1.5}
  .copy{background:transparent;border:0;border-radius:3px;color:var(--mut2);font:600 12px/1 var(--sans);padding:10px 12px;min-height:44px;min-width:84px;text-align:center;box-shadow:inset 0 0 0 1px var(--line)}
  .copy:hover{color:var(--fg)}
  .cards3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:980px;margin:44px auto 0;text-align:left}
  .cards3 .card{padding:22px;text-decoration:none;background:var(--card);border:1px solid var(--line);border-radius:12px;transition:transform .16s ease,border-color .16s ease}
  .cards3 .card:hover{transform:translateY(-2px);border-color:var(--mut2)}
  .cards3 b{display:block;font-size:16px;font-weight:600;margin-bottom:4px}
  .cards3 span{color:var(--mut);font-size:15px}

  /* code block */
  .live{padding-top:48px;max-width:1120px;margin:0 auto}
  .code{background:var(--code-bg);border-radius:6px;box-shadow:inset 0 0 0 1px var(--line);overflow:hidden}
  .code p{margin:0;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,.07);font:500 12.5px/1.2 var(--mono);color:var(--code-dim)}
  .code pre{margin:0;padding:18px;font:400 13px/1.85 var(--mono);color:var(--code-fg);white-space:pre-wrap}
  .code .p{color:var(--code-prompt)}
  .code .d{color:var(--code-dim)}
  .code .g{color:var(--code-ok)}

  /* surfaces */
  .card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:20px}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:var(--acc);color:var(--acc-fg);border:0;border-radius:99px;padding:0 20px;height:46px;font:600 15px/1 var(--sans);text-decoration:none;transition:transform .14s ease}
  .btn:hover{transform:translateY(-1px)}
  .btn:active{transform:none}
  .btn.ghost{background:var(--card);color:var(--fg);box-shadow:inset 0 0 0 1px var(--line)}
  .btn.sm{height:44px;font-size:13.5px;padding:0 14px}
  .grid{display:grid;gap:12px}
  .g2{grid-template-columns:repeat(auto-fit,minmax(0,240px))}
  .g3{grid-template-columns:repeat(auto-fit,minmax(0,250px))}
  .g4{grid-template-columns:repeat(auto-fit,minmax(0,210px))}
  .cn{text-align:left;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px 14px;min-width:0}
  .cn:hover{border-color:var(--mut2)}
  .cn-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}
  .cn-h b{font-size:15px;font-weight:600}
  .inst{max-width:760px;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}
  .inst-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px 10px 16px;border-bottom:1px solid var(--line2);flex-wrap:wrap}
  .inst-h b{font-size:13.5px;font-weight:600;color:var(--mut)}
  .inst-tabs{display:flex;gap:2px;flex-wrap:wrap}
  .inst-tab{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;background:transparent;border:0;border-radius:8px;color:var(--mut2)}
  .inst-tab svg{width:19px;height:19px}
  .inst-tab:hover{background:var(--soft);color:var(--fg)}
  .inst-tab.on{background:var(--fg);color:var(--bg)}
  .inst-body{position:relative;padding:16px}
  .inst-body pre{margin:0;background:transparent;box-shadow:none;padding:0;font:400 12.5px/1.75 var(--mono);color:var(--fg);white-space:pre-wrap;overflow-wrap:anywhere}
  .inst-foot{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 16px;border-top:1px solid var(--line2);background:var(--soft)}
  .inst-foot span{font-size:12.5px;color:var(--mut2)}
  .inst .copy{min-height:44px;min-width:0;padding:10px 16px}
  .cn-h .copy{min-width:0;padding:9px 13px;min-height:44px;color:var(--fg);box-shadow:inset 0 0 0 1px var(--line);background:var(--bg)}
  .cn-code{margin:0;padding:0;background:transparent;box-shadow:none;font:400 11.5px/1.65 var(--mono);color:var(--mut);white-space:pre-wrap;overflow-wrap:anywhere}
  .cn-code code{font:inherit}
  .price b{font:600 32px/1.1 var(--sans);letter-spacing:-.03em;display:block;margin:8px 0 2px}
  .price small{color:var(--mut2);font-size:13px}
  .price ul{margin:12px 0 0;padding:0;list-style:none;font-size:14.5px;color:var(--mut)}
  .price li{padding:6px 0;border-top:1px solid var(--line2)}
  .price.hot{background:var(--fg);color:var(--bg);border-color:var(--fg);border-width:1.5px}
  .price.hot small,.price.hot ul{color:color-mix(in srgb,var(--bg) 72%,transparent)}
  .price.hot li{border-color:color-mix(in srgb,var(--bg) 18%,transparent)}
  .price.hot .tag{background:var(--acc);color:var(--acc-fg)}

  /* table */
  .cmp-d{margin-top:18px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 4px}
  .tbl{width:100%;min-width:620px;border-collapse:collapse;font-size:15px}
  .tbl th,.tbl td{text-align:left;padding:13px 14px;border-bottom:1px solid var(--line2);vertical-align:top}
  .tbl th:first-child,.tbl td:first-child{padding-left:18px}
  .tbl th:last-child,.tbl td:last-child{padding-right:18px}
  .tbl tr:last-child td{border-bottom:0}
  .tbl th{font:500 13px/1.3 var(--sans);color:var(--mut2)}
  .tbl td:first-child{color:var(--mut)}
  .yes{font-weight:600}
  .no{color:var(--mut2)}
  .cmp-m{display:none;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:2px 16px}
  .cmp-row{border-bottom:1px solid var(--line2);padding:14px 0}
  .cmp-row:last-child{border-bottom:0}
  .cmp-k{margin:0 0 4px;font-weight:600;font-size:15px}
  .cmp-v{margin:0;font-size:14px;color:var(--mut2)}
  .cmp-v b{color:var(--fg)}

  /* faq */
  details{border-bottom:1px solid var(--line2);padding:18px 0}
  details summary{cursor:pointer;font-weight:600;font-size:17px;list-style:none;display:flex;justify-content:space-between;gap:16px;min-height:32px;align-items:center}
  details summary::-webkit-details-marker{display:none}
  details summary:after{content:"+";font:400 20px/1 var(--mono);color:var(--mut2)}
  details[open] summary:after{content:"–"}
  details p{color:var(--mut);margin:12px 0 0;max-width:68ch;font-size:15.5px}

  /* form */
  input[type=text],input[type=email],input[type=password]{width:100%;padding:13px;border:0;border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line);background:var(--bg);color:var(--fg);font:inherit;font-size:16px}
  input:focus-visible{outline-offset:0}
  label{font:500 13.5px/1.4 var(--sans);color:var(--mut2);display:block;margin:16px 0 6px}
  .consent{display:flex;gap:10px;align-items:flex-start;font:400 14px/1.55 var(--sans);color:var(--mut);margin-top:18px}
  .consent input{margin-top:2px;flex:0 0 auto;width:22px;height:22px}
  pre{background:var(--soft);border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line);padding:14px;overflow:auto;font:400 12.5px/1.6 var(--mono)}

  /* switch */
  .switch{display:inline-flex;box-shadow:inset 0 0 0 1px var(--line);border-radius:var(--r);padding:3px;gap:2px}
  .switch button{border:0;background:transparent;color:var(--mut2);font:500 13px/1 var(--sans);padding:9px 13px;border-radius:3px;min-height:44px}
  .switch button.on{background:var(--fg);color:var(--bg)}

  /* footer */
  footer{border-top:1px solid var(--line2);padding:56px 0 72px;font-size:15px;color:var(--mut);margin-top:96px}
  .fcols{display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(0,150px));margin-bottom:36px}
  .fcols h4{font:500 13px/1 var(--sans);color:var(--fg);margin:0 0 10px}
  .fcols a{display:block;text-decoration:none;padding:10px 0;min-height:44px}
  .fcols a:hover{color:var(--fg)}
  .ok{color:var(--ok)}
  .err{color:var(--err)}
  .final{padding-top:96px}
  .doc{max-width:68ch;padding:48px 24px 80px}
  .doc h1{font-size:clamp(30px,4vw,44px);max-width:none;margin-left:0;letter-spacing:-.03em}
  .doc h2{font-size:21px;margin:32px 0 8px;max-width:none}
  .doc p,.doc li{color:var(--mut)}
  .doc a{color:var(--fg)}
  .back{font-size:14px;color:var(--mut2);text-decoration:none;display:inline-block;padding:10px 0}
  .banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:40;display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:var(--card);border-radius:var(--r);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px rgba(0,0,0,.07);padding:14px 16px;max-width:740px;margin:0 auto;font-size:14px;color:var(--mut)}
  .banner[hidden]{display:none}
  .banner p{margin:0;flex:1;min-width:200px}
  .banner .copy{min-height:44px;display:inline-flex;align-items:center}

  @media(prefers-reduced-motion:reduce){*{transition:none!important}}

  /* ---- mobile ---- */
  @media(max-width:640px){
    body{font-size:16px}
    .wrap{padding:0 18px}
    .sec{padding-top:60px}
    .hero{padding-top:44px}
    h1{font-size:clamp(31px,8.8vw,40px);max-width:14ch}
    h2{font-size:25px}
    .sub{font-size:16.5px;margin-bottom:22px}
    .nav{height:60px}
    .cards3{grid-template-columns:1fr;margin-top:30px}
    .cards3 .card{padding:16px}
    .cards3 .card:hover{transform:none}
    .grid.g4{grid-template-columns:1fr;gap:10px}
    .price ul{display:grid;grid-template-columns:1fr 1fr}
    .cmp-m{display:block}
    .cmp-d{display:none}
    .banner{left:10px;right:10px;bottom:10px;padding:12px 14px}
    .banner .row{width:100%;justify-content:flex-end}
    body.has-banner{padding-bottom:150px}
    .consent input{width:22px;height:22px;margin-top:1px}
    .consent{font-size:14px}
    .code pre{font-size:11px;line-height:1.8}
    .cmd{flex-direction:column;align-items:stretch;gap:8px;padding:12px}
    .cmd code{font-size:12.5px}
    .copy{align-self:flex-end;min-width:0;padding:10px 16px}
    .inst-h{padding:10px 12px;row-gap:6px}
    .inst-tabs{width:100%;gap:0;overflow-x:auto;flex-wrap:nowrap;scrollbar-width:none}
    .inst-tabs::-webkit-scrollbar{display:none}
    .inst-body{padding:14px}
    .doc{padding:32px 18px 64px}
    .final{padding-top:60px}
    .live{padding-top:36px}
  }
`;
const MONO = 'font-family:"JetBrains Mono",ui-monospace,monospace';

function head(t, canonical) {
  return `<!doctype html><html lang="${t.lang}" data-theme="light"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.desc}">
<link rel="canonical" href="https://peti.sanasini.link${canonical}">
<link rel="alternate" hreflang="ms" href="https://peti.sanasini.link${canonical.replace(/^\/en/, "") || "/"}">
<link rel="alternate" hreflang="en" href="https://peti.sanasini.link${canonical.startsWith("/en") ? canonical : "/en" + (canonical === "/" ? "" : canonical)}">
<link rel="alternate" hreflang="x-default" href="https://peti.sanasini.link${canonical.replace(/^\/en/, "") || "/"}">
<link rel="alternate" type="text/markdown" href="/llms.txt">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "name": "peti",
      "url": "https://peti.sanasini.link",
      "email": "shafiq@sanasini.link",
      "address": { "@type": "PostalAddress", "addressCountry": "MY" },
      "sameAs": []
    },
    {
      "@type": "Service",
      "name": "peti agent object storage",
      "provider": { "@type": "Organization", "name": "peti" },
      "serviceType": "MCP backup storage",
      "areaServed": "MY",
      "audience": { "@type": "Audience", "audienceType": "AI agent developers" },
      "description": "MCP backup storage for agents. Files stored, locked snapshots, SHA-256 verified restore. Egress $0."
    },
    {
      "@type": "SoftwareApplication",
      "name": "peti",
      "applicationCategory": "Storage",
      "applicationSubCategory": "Backup",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": []
    }
  ]
}
</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<meta property="og:type" content="website"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}"><meta property="og:image" content="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYzMCIgdmlld0JveD0iMCAwIDEyMDAgNjMwIj48cmVjdCB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MzAiIGZpbGw9IiNDOEZBNEIiLz48dGV4dCB4PSI2MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTEwIiBmaWxsPSIjMEIwQzBFIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iOTAwIj5wZXRpPC90ZXh0Pjx0ZXh0IHg9IjYwMCIgeT0iMzgwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNiIgZmlsbD0iIzBCMEMwRSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QmFja3VwIHVudHVrIGFnZW50IHZpYSBNQ1A8L3RleHQ+PC9zdmc+"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${t.title}"><meta name="twitter:description" content="${t.desc}"><meta name="twitter:image" content="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAwIiBoZWlnaHQ9IjYzMCIgdmlld0JveD0iMCAwIDEyMDAgNjMwIj48cmVjdCB3aWR0aD0iMTIwMCIgaGVpZ2h0PSI2MzAiIGZpbGw9IiNDOEZBNEIiLz48dGV4dCB4PSI2MDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9InNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTEwIiBmaWxsPSIjMEIwQzBFIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iOTAwIj5wZXRpPC90ZXh0Pjx0ZXh0IHg9IjYwMCIgeT0iMzgwIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIzNiIgZmlsbD0iIzBCMEMwRSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QmFja3VwIHVudHVrIGFnZW50IHZpYSBNQ1A8L3RleHQ+PC9zdmc+"><link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHJlY3QgeD0iMTUyIiB5PSIyODYiIHdpZHRoPSIyMDgiIGhlaWdodD0iMTEyIiByeD0iMTYiIGZpbGw9IiMwQjBDMEUiLz48cmVjdCB4PSIxNDAiIHk9IjI1NCIgd2lkdGg9IjIzMiIgaGVpZ2h0PSIzNCIgcng9IjEyIiBmaWxsPSIjMEIwQzBFIi8+PHBhdGggZD0iTTE0MCAyNjAgTDE0MCAyMDggTDI1MSAyMjYgTDI1MSAyNTQgWiIgZmlsbD0iIzBCMEMwRSIvPjxwYXRoIGQ9Ik0zNzIgMjYwIEwzNzIgMjA4IEwyNjEgMjI2IEwyNjEgMjU0IFoiIGZpbGw9IiMwQjBDMEUiLz48Y2lyY2xlIGN4PSIxNjIuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyMDkuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyNTYuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIzMDMuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIzNTAuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyOTQiIGN5PSIyMDIiIHI9IjguNiIgZmlsbD0iIzBCMEMwRSIgb3BhY2l0eT0iMC45NSIvPjxjaXJjbGUgY3g9IjMyMiIgY3k9IjE3NiIgcj0iNi40IiBmaWxsPSIjMEIwQzBFIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIzNDYiIGN5PSIxNTAiIHI9IjQuOCIgZmlsbD0iIzBCMEMwRSIgb3BhY2l0eT0iMC40NSIvPjwvc3ZnPg=="><link rel="apple-touch-icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSIwIDAgNTEyIDUxMiI+PHJlY3QgeD0iMTUyIiB5PSIyODYiIHdpZHRoPSIyMDgiIGhlaWdodD0iMTEyIiByeD0iMTYiIGZpbGw9IiMwQjBDMEUiLz48cmVjdCB4PSIxNDAiIHk9IjI1NCIgd2lkdGg9IjIzMiIgaGVpZ2h0PSIzNCIgcng9IjEyIiBmaWxsPSIjMEIwQzBFIi8+PHBhdGggZD0iTTE0MCAyNjAgTDE0MCAyMDggTDI1MSAyMjYgTDI1MSAyNTQgWiIgZmlsbD0iIzBCMEMwRSIvPjxwYXRoIGQ9Ik0zNzIgMjYwIEwzNzIgMjA4IEwyNjEgMjI2IEwyNjEgMjU0IFoiIGZpbGw9IiMwQjBDMEUiLz48Y2lyY2xlIGN4PSIxNjIuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyMDkuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyNTYuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIzMDMuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIzNTAuMCIgY3k9IjI3MCIgcj0iNS42IiBmaWxsPSIjRjRGNUYzIiBvcGFjaXR5PSIxLjAiLz48Y2lyY2xlIGN4PSIyOTQiIGN5PSIyMDIiIHI9IjguNiIgZmlsbD0iIzBCMEMwRSIgb3BhY2l0eT0iMC45NSIvPjxjaXJjbGUgY3g9IjMyMiIgY3k9IjE3NiIgcj0iNi40IiBmaWxsPSIjMEIwQzBFIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIzNDYiIGN5PSIxNTAiIHI9IjQuOCIgZmlsbD0iIzBCMEMwRSIgb3BhY2l0eT0iMC40NSIvPjwvc3ZnPg==">

<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>${CSS}</style></head>`;
}

function header(t, on) {
  return `<a class="skip" href="#main">skip ke kandungan</a>
<header class="top"><div class="wrap nav">
  <a class="logo" href="${t.home}" aria-label="peti, ke atas">peti</a>
  <nav class="links" aria-label="utama">${t.nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</nav>
  <div class="acts">
    ${on?"":`<a class="btn ghost sm hide" id="navProfil" href="/profil">${t.profilLabel||"Profil"}</a>`}
    <a class="lang" href="${t.switchHref}" hreflang="${t.other}" lang="${t.other}">${t.otherLabel}</a>
    <button class="icon-btn" id="theme" type="button" aria-pressed="false" aria-label="tukar tema cerah atau gelap">
      <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>
      <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
    </button>
    <button class="icon-btn burger" id="burger" type="button" aria-expanded="false" aria-controls="sheet" aria-label="menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
    <a class="btn sm" id="ctaTop" href="${on?"/profil":"#token"}">${on?t.petiLabel:t.cta}</a>
  </div>
</div>
<nav class="sheet" id="sheet" aria-label="menu mobil">${t.nav.map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}${on?"":`<a href="/profil" id="sheetProfil">Profil</a>`}<a href="${t.switchHref}" hreflang="${t.other}">${t.otherLabel === "EN" ? "English" : "Bahasa Melayu"}</a></nav>
</header>`;
}

function footer(t) {
  return `<footer><div class="wrap">
  <div class="fcols">${t.footCols.map(([h, links]) => `<div><h4>${h}</h4>${links.map(([u, l]) => `<a href="${u}">${l}</a>`).join("")}</div>`).join("")}</div>
  <p style="margin:0 0 6px">${t.biz}</p>
  <p style="margin:0;font-size:13px">${t.footLine}</p>
</div></footer>`;
}

const U = "https://peti.sanasini.link/mcp";
const K = "pt_...";

const APPS = [
  ["Claude Code", "claude", "claude mcp add --transport http peti " + U + " --header 'Authorization: Bearer " + K + "'", "Terminal · sekali sahaja"],
  ["opencode", "opencode", '{\n  "$schema": "https://opencode.ai/config.json",\n  "mcp": {\n    "peti": {\n      "type": "remote",\n      "url": "' + U + '",\n      "headers": { "Authorization": "Bearer ' + K + '" }\n    }\n  }\n}', "~/.config/opencode/opencode.json"],
  ["pi", "pi", '{\n  "mcpServers": {\n    "peti": {\n      "url": "' + U + '",\n      "headers": { "Authorization": "Bearer ' + K + '" }\n    }\n  }\n}', "config pi · elak tanya token"],
  ["Codex", "codex", '[mcp_servers.peti]\nurl = "' + U + '"\nhttp_headers = { Authorization = "Bearer ' + K + '" }', "~/.codex/config.toml"],
  ["Cursor", "cursor", '{\n  "mcpServers": {\n    "peti": {\n      "url": "' + U + '",\n      "headers": { "Authorization": "Bearer ' + K + '" }\n    }\n  }\n}', ".cursor/mcp.json"],
  ["Claude Desktop", "desktop", '{\n  "mcpServers": {\n    "peti": {\n      "type": "http",\n      "url": "' + U + '",\n      "headers": { "Authorization": "Bearer ' + K + '" }\n    }\n  }\n}', "claude_desktop_config.json"],
  ["VS Code", "vscode", 'code --add-mcp {\'{"name":"peti","url":"' + U + '","headers":{"Authorization":"Bearer ' + K + '"}}\'}', "baris arahan"],
  ["lain-lain", "cli", "PETI_TOKEN=" + K + " node peti.mjs push ./project", "MCP URL sama untuk semua"]
];

export function landing(lang, on) {
  const t = S[lang] || S.ms;
  const canon = lang === "en" ? "/en" : "/";
  const termLines = t.term.map((l) => {
    if (!l) return "";
    if (l.startsWith("$")) return `<span class="p">$</span> ${l.slice(2)}`;
    if (l.startsWith("✓") || l === "ok") return `<span class="g">${l}</span>`;
    if (l.startsWith("#")) return `<span class="d">${l}</span>`;
    return `<span class="d">${l}</span>`;
  }).join("\n");

  return `${head(t, canon)}<body>${header(t, on)}
<main id="main">
<section class="wrap hero hero2">
  <div class="hero-l">
    <p class="count"><i></i><span id="live">${t.pillLoad}</span></p>
    <h1>${t.h1.replace(/(\w+\.)$/, '<span class="mark">$1<svg viewBox="0 0 220 12" aria-hidden="true" preserveAspectRatio="none"><path d="M4 8.5C56 2.4 150 2.1 216 7.4"/></svg></span>')}</h1>
    <p class="sub">${t.sub}</p>
    <p class="cmdlabel">${t.cmdLabel}</p>
    <div class="cmd"><code>${t.cmd}</code><button class="copy" data-copy="${t.cmd}">${t.copy}</button></div>
    <div class="trust"><span>1 GB free</span><span>tanpa kad</span><span>egress $0</span></div>
  </div>
  <div class="hero-r">
    <div class="code" role="img" aria-label="${t.altShot}">
      <p><i class="dot"></i>peti di vps, output ujian sebenar</p>
      <pre>${termLines}</pre>
    </div>
  </div>
</section>
<section class="wrap usewrap"><div class="cards3">${t.useCards.map(([h, b], i) => `<a class="card" href="#pasang"><span class="num">0${i + 1}</span><b>${h}</b><span>${b}</span></a>`).join("")}</div></section>

<section class="wrap sec" id="pasang">
  <p class="label">${t.instEyebrow}</p><h2>${t.instH}</h2><p class="sub">${t.instSub}</p>
  <div class="inst"><div class="inst-h"><b id="inst-name">Claude Code</b><div class="inst-tabs" id="clients" role="tablist" aria-label="pilih agent"></div></div><div class="inst-body"><pre id="inst-code"><code></code></pre></div><div class="inst-foot"><span id="inst-hint"></span><button class="copy" type="button" id="inst-copy">${t.copy}</button></div></div>
  <ol style="margin:24px 0 0;padding-left:20px;color:var(--mut);font-size:14px">${t.instSteps.map((s) => `<li>${s}</li>`).join("")}</ol>
</section>

<section class="wrap sec" id="kenapa">
  <p class="label">${t.whyEyebrow}</p><h2>${t.whyH}</h2>
  <div class="grid g2" style="margin-top:24px">${t.why.map(([n, h, p]) => `<div class="card"><p class="tag" style="margin-bottom:6px">${n}</p><h3>${h}</h3><p style="color:var(--mut);margin:0">${p}</p></div>`).join("")}</div>
</section>

<section class="wrap sec" id="harga">
  <p class="label">${t.priceEyebrow}</p>
  <h2>${t.priceH}</h2>
  <p class="sub">${t.priceSub}</p>
  <div class="grid g4" style="margin-top:22px">${t.plans.map(([name, price, per, feats, btn, href]) => { const hot = name === "Simpan" || name === "Save"; return `<div class="card price${hot ? " hot" : ""}"><span class="tag">${name}</span><b>${price}</b><small>${per}</small><ul>${feats.map((f) => `<li>${f}</li>`).join("")}</ul>${btn ? `<a class="btn ${hot ? "" : "ghost"} sm" href="${href || "#token"}" style="margin-top:14px">${btn}</a>` : ""}</div>` }).join("")}</div>
  <p style="color:var(--mut);font-size:13px;margin-top:14px">${t.priceNote}</p>
</section>

<section class="wrap sec">
  <p class="label">${t.cmpEyebrow}</p><h2>${t.cmpH}</h2>
  <div class="cmp-m">${t.cmp.map((r) => `<div class="cmp-row"><p class="cmp-k">${r[0]}</p><p class="cmp-v"><b class="${r[1] === "Ya" || r[1] === "Yes" ? "yes" : ""}">peti ${r[1]}</b>${r.slice(2).map((c, i) => ` · ${t.cmpHead[i + 2]} <span class="no">${c}</span>`).join("")}</p></div>`).join("")}</div>
  <div class="cmp-d"><table class="tbl">
    <tr>${t.cmpHead.map((h) => `<th>${h}</th>`).join("")}</tr>
    ${t.cmp.map((r) => `<tr><td>${r[0]}</td>${r.slice(1).map((c, i) => `<td data-l="${t.cmpHead[i + 1]}" class="${c === "Ya" || c === "Yes" ? "yes" : "no"}">${c}</td>`).join("")}</tr>`).join("")}
  </table></div>
</section>

<section class="wrap sec" id="token">
  <p class="label">${t.tokEyebrow}</p><h2>${t.tokH}</h2><p class="sub">${t.tokSub}</p>
  <div class="card" style="max-width:520px">
    <form id="f" novalidate>
      <label for="n">${t.nameL}</label><input id="n" type="text" required maxlength="40" placeholder="${t.nameP}" autocomplete="off">
      <label for="e">${t.emailL}</label><input id="e" type="email" maxlength="80" placeholder="${t.emailP}" autocomplete="email" required>
      <label for="pw">${t.pwL}</label><input id="pw" type="password" minlength="10" placeholder="${t.pwP}" autocomplete="new-password" required>
      <label class="consent" for="c"><input id="c" type="checkbox" required> <span>${t.consent}</span></label>
      <div class="row" style="margin-top:16px"><button class="btn" type="submit">${t.create}</button><span id="msg" role="status" style="font-size:13px;color:var(--mut)"></span></div>
      <p class="m" style="margin:12px 0 0;font-size:14px"><a href="/masuk">${t.loginLink}</a></p>
    </form>
    <div id="out" style="display:none;margin-top:16px">
      <p class="ok" style="font-weight:700">${t.tokOk}</p>
      <p class="label" style="margin:14px 0 6px">${t.tokAcct}</p><pre id="atok"></pre>
      <p class="label" style="margin:14px 0 6px">${t.tokAgentLine}</p><pre id="cfg"></pre>
      <div class="row"><button class="btn ghost sm" id="cp">${t.tokCopy}</button><span id="cpmsg" style="font-size:13px;color:var(--mut)"></span></div>
      <div id="plink" style="display:none;margin:14px 0 0"><a class="btn" href="/profil">${t.tokProfile}</a><p class="m" style="margin:8px 0 0">${t.tokProfileHint}</p></div>
    </div>
  </div>
</section>

<section class="wrap sec" id="soalan">
  <p class="label">${t.faqEyebrow}</p><h2>${t.faqH}</h2>
  ${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}
</section>

<section class="wrap final">
  <p class="label">${t.finalEyebrow}</p><h2>${t.finalH}</h2>
  <div class="row" style="margin-top:18px"><a class="btn" id="ctaFinal" href="${on?"/profil":"#token"}">${on?t.petiLabel:t.finalBtn}</a><a class="btn ghost" href="/llms.txt">${t.finalAlt}</a></div>
  <div class="cmd" style="margin-top:22px;max-width:560px"><code>${t.cmd}</code><button class="copy" data-copy="${t.cmd}">${t.copy}</button></div>
</section>
</main>
${footer(t)}
${banner(t)}
<script>
const BUILD="b15";
(()=>{const u=new URL(location);if(u.searchParams.get("v")!==BUILD){u.searchParams.set("v",BUILD);location.replace(u.toString())}})();
addEventListener("pageshow",e=>{if(e.persisted)location.reload()});

const APPS = ${JSON.stringify(APPS)};
const COPY = ${JSON.stringify(t.copy)};
const COPY_OK = ${JSON.stringify(t.copied)};
const COPY_SEL = ${JSON.stringify(t.sel)};
const esc = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const IC = {
  claude: '<path d="M12 3v18M4.4 7.4l15.2 9.2M19.6 7.4L4.4 16.6"/>',
  opencode: '<path d="M4 6l6 6-6 6M13 18h7"/>',
  pi: '<path d="M5 8h14M9.5 8v9.5M15 8v5.5c0 2.3 1 3.5 3 3.5"/>',
  codex: '<path d="M12 4a8 8 0 1 0 8 8"/><circle cx="12" cy="12" r="3.2"/>',
  cursor: '<path d="M6 3l12 9-12 9z"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8"/>',
  vscode: '<path d="M4 8l8-5 8 5v8l-8 5-8-5z"/>',
  cli: '<path d="M4 7h16v10H4zM8 21h8"/>'
};
const hasTok=(()=>{try{return !!localStorage.getItem("peti-tok")||!!sessionStorage.getItem("peti-tok")||/(?:^|;\s*)peti_tok=/.test(document.cookie)}catch{return false}})();
const on=${on?1:0};
if(!on&&hasTok){document.getElementById("navProfil").classList.remove("hide");const sp=document.getElementById("sheetProfil");if(sp)sp.classList.remove("hide");const c=document.getElementById("ctaTop");if(c){c.textContent="${t.petiLabel}";c.href="/profil"}}
if(!on&&hasTok)setTimeout(()=>{const cf=document.getElementById("ctaFinal");if(cf){cf.textContent="${t.petiLabel}";cf.href="/profil"}},0)
const tabs = document.getElementById("clients");
tabs.innerHTML = APPS.map(([n, ic], i) =>
  '<button class="inst-tab' + (i ? "" : " on") + '" role="tab" type="button" data-i="' + i + '" aria-selected="' + (i ? "false" : "true") + '" title="' + esc(n) + '" aria-label="' + esc(n) + '">' +
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[ic] + '</svg></button>').join("");
let cur = 0;
const show = (i) => {
  cur = i;
  const [n, , c, hint] = APPS[i];
  document.getElementById("inst-code").textContent = c;
  document.getElementById("inst-name").textContent = n;
  document.getElementById("inst-hint").textContent = hint;
  [...tabs.children].forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i ? "true" : "false"); });
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) show(+b.dataset.i); });
document.getElementById("inst-copy").addEventListener("click", async (e) => {
  const btn = e.currentTarget, prev = btn.textContent, ok = await copyText(APPS[cur][2]);
  btn.textContent = ok ? COPY_OK : COPY_SEL;
  if (!ok) { const r = document.createRange(); r.selectNodeContents(document.getElementById("inst-code")); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); }
  setTimeout(() => btn.textContent = prev, 1500);
});
show(0);

const copyText = async (txt) => {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(txt); return true; } } catch {}
  try {
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta);
    ta.setSelectionRange(0, txt.length); ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok;
  } catch { return false; }
};
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-copy]"); if (!el) return;
  const ok = await copyText(el.dataset.copy);
  const prev = el.textContent;
  el.textContent = ok ? ${JSON.stringify(t.copied)} : ${JSON.stringify(t.sel)}; if (!ok) {
    const host = (el.closest(".cn, .cmd") || el.parentElement).querySelector("code, span");
    if (host) { const r = document.createRange(); r.selectNodeContents(host); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
  }
  setTimeout(() => el.textContent = prev, 1500);
});

const root = document.documentElement;
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const forced = new URLSearchParams(location.search).get("theme");
root.dataset.theme = forced || localStorage.getItem("peti-theme") || (prefersDark ? "dark" : "light");
const themeBtn = document.getElementById("theme");
const syncTheme = () => themeBtn.setAttribute("aria-pressed", root.dataset.theme === "dark" ? "true" : "false");
syncTheme();
themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next; localStorage.setItem("peti-theme", next); syncTheme();
});

if (new URLSearchParams(location.search).has("open")) document.querySelectorAll("details").forEach((d) => (d.open = true));

const burger = document.getElementById("burger"), sheet = document.getElementById("sheet");
const setMenu = (open) => { sheet.classList.toggle("open", open); burger.setAttribute("aria-expanded", open ? "true" : "false"); };
burger.addEventListener("click", () => setMenu(!sheet.classList.contains("open")));
sheet.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && sheet.classList.contains("open")) { setMenu(false); burger.focus(); } });

document.getElementById("cycle").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#cycle button").forEach((x) => x.classList.toggle("on", x === b));
  document.querySelectorAll("[data-m]").forEach((x) => x.textContent = b.dataset.c === "y" ? x.dataset.y : x.dataset.m);
});

fetch("/v1/stats").then((r) => r.json()).then((d) => {
  const mb = d.bytes / 1048576;
  document.getElementById("live").textContent = ${JSON.stringify(t.pillTpl)}.replace("{v}", mb >= 1024 ? (mb / 1024).toFixed(1) + " GB" : mb.toFixed(0) + " MB").replace("{n}", d.accounts);
}).catch(() => document.getElementById("live").textContent = ${JSON.stringify(t.pillReady)});

const f = document.getElementById("f"), msg = document.getElementById("msg");
f.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  if (!document.getElementById("c").checked) { msg.textContent = ${JSON.stringify(t.consentErr)}; msg.className = "err"; return; }
  msg.textContent = "..."; msg.className = "";
  const r = await fetch("/v1/auth/signup", { method: "POST", headers: { "content-type": "application/json" }, credentials: "include", body: JSON.stringify({ name: document.getElementById("n").value, email: document.getElementById("e").value, password: document.getElementById("pw").value, consent: true }) });
  const d = await r.json();
  if (!r.ok) { msg.textContent = d.message || "gagal"; msg.className = "err"; return; }
  msg.textContent = "ok · " + d.account_id; msg.className = "ok";
  document.getElementById("atok").textContent = d.token;
  document.getElementById("cfg").textContent = JSON.stringify(d.mcp_config, null, 2);
  document.getElementById("out").style.display = "block"; f.style.display = "none";
  const pl = document.getElementById("plink"); if (pl) pl.style.display = "block";
});
document.getElementById("cp").addEventListener("click", async () => {
  await navigator.clipboard.writeText(document.getElementById("cfg").textContent);
  document.getElementById("cpmsg").textContent = ${JSON.stringify(t.copied)};
});
</script></body></html>`;
}

function banner(t) {
  return `<div class="banner" id="ck" hidden><p>${t.cookie}</p><div class="row"><a class="copy" href="${t.lang === "en" ? "/en/cookies" : "/cookies"}">${t.cookieMore}</a><button class="btn sm" id="ckok">${t.cookieOk}</button></div></div>
<script>
(() => { const k = "peti-consent"; const el = document.getElementById("ck");
  if (!localStorage.getItem(k)) { el.hidden = false; document.body.classList.add("has-banner"); }
  document.getElementById("ckok").onclick = () => { localStorage.setItem(k, "1"); el.hidden = true; document.body.classList.remove("has-banner"); };
})();
</script>`;
}

const DOCS = {
  privacy: {
    ms: { title: "Privasi", body: `<p>Kemas kini: 2 Disember 2026</p><h2>Apa yang dikumpul</h2><p>Nama agent, emel (pilihan), hash token (token penuh tak disimpan), kiraan penggunaan, dan kiraan pendaftaran ikut IP. Fail yang kau muat naik disimpan dalam storan objek milik peti.</p><h2>Kenapa</h2><p>Untuk jalankan servis, kira kuota, hantar invois, dan halang penyalahgunaan. Tiada profil iklan.</p><h2>Pihak ketiga</h2><p>Penyedia infrastruktur awan untuk hosting, pangkalan data dan storan objek (nama tidak disenaraikan atas sebab keselamatan). Google Fonts untuk fon sahaja — tiada cookie daripada mereka. Tiada SDK analitik atau pengiklanan.</p><h2>Tempoh simpan</h2><p>Snapshot ikut retensi plan. Rekod akaun kekal sampai kau padam. Log akses 30 hari.</p><h2>Hak kau</h2><p>Eksport semua blob bila-bila, padam akaun di <a href="/delete">/delete</a> (penuh dalam 24 jam), dan minta betulkan emel. Tiada emel pemasaran melainkan kau minta — berhenti bila-bila di pautan footer.</p><h2>Kanak-kanak</h2><p>Untuk 13 tahun ke atas. Bayaran untuk 18 tahun ke atas.</p><h2>Hubungi</h2><p>shafiq@sanasini.link</p>` },
    en: { title: "Privacy", body: `<p>Updated: 2 December 2026</p><h2>What is collected</h2><p>Agent name, email (optional), token hash (the token itself is not stored), usage counters, and signup counts by IP. Files you upload are stored in peti's own object storage.</p><h2>Why</h2><p>To run the service, meter quota, send invoices and stop abuse. No ad profiling.</p><h2>Third parties</h2><p>A cloud infrastructure provider for hosting, database and object storage (provider not named for security). Google Fonts for fonts only — no cookies from them. No analytics or ad SDKs.</p><h2>Retention</h2><p>Snapshots follow your plan's retention. Account records last until you delete them. Access logs 30 days.</p><h2>Your rights</h2><p>Export every blob any time, delete the account at <a href="/en/delete">/en/delete</a> (fully gone in 24 hours), and ask for an email fix. No marketing email unless you ask — unsubscribe any time from the footer link.</p><h2>Children</h2><p>13 and up. Billing 18 and up.</p><h2>Contact</h2><p>shafiq@sanasini.link</p>` }
  },
  terms: {
    ms: { title: "Terma", body: `<p>Kemas kini: 2 Disember 2026</p><h2>Servis</h2><p>Peti menyimpan fail agent sebagai snapshot dalam storan objek miliknya. Ia bukan backup tunggal yang menggantikan salinan kau sendiri.</p><h2>Akaun</h2><p>Satu token per agent. Kau bertanggungjawab jaga token; token bocor = data boleh dibaca orang lain. Revoke dengan meminta token baru.</p><h2>Had adil</h2><p>Kuota ikut plan. Tulis baru disekat pada 402 bila penuh. Penyalahgunaan (hosting awam, kripto mining artefak besar) boleh dipindah plan atau disekat.</p><h2>Ketersediaan</h2><p>Sasaran 99.9% uptime. Belum ada SLA berbayar. Jaminan sebenar: restore gagal sebab sistem kami → kredit 3 bulan plan itu.</p><h2>Liabiliti</h2><p>Had liabiliti = 3× fi bulanan terakhir plan itu. Peti tak menjamin data kau tak boleh hilang sepenuhnya.</p><h2>Bayaran</h2><p>USD, invois manual. Tiada auto-renew — plan tamat bila tempoh habis. Fi tersembunyi: tiada; senarai penuh di <a href="/refunds">bayaran balik</a>.</p><h2>Penamatan</h2><p>Kau boleh berhenti bila-bila. Kami boleh tamatkan akaun yang melanggar terma, dengan notis emel dan masa eksport 7 hari.</p><h2>Undang-undang</h2><p>Undang-undang Malaysia.</p>` },
    en: { title: "Terms", body: `<p>Updated: 2 December 2026</p><h2>Service</h2><p>Peti stores agent files as snapshots in its own object storage. It is not the only backup you should keep.</p><h2>Account</h2><p>One token per agent. You are responsible for the token; a leaked token means others can read the data. Revoke by requesting a new token.</p><h2>Fair use</h2><p>Quota follows your plan. New writes are blocked with 402 when full. Abuse (public hosting, mining huge artefacts) may be moved to another plan or throttled.</p><h2>Availability</h2><p>Target 99.9% uptime. No paid SLA yet. Real guarantee: a restore failing on us credits 3 months of that plan.</p><h2>Liability</h2><p>Liability cap = 3× the last monthly fee of that plan. Peti does not promise your data can never be lost.</p><h2>Billing</h2><p>USD, invoiced manually. No auto-renew — the plan simply ends. Hidden fees: none; the full list is on the <a href="/en/refunds">refunds</a> page.</p><h2>Termination</h2><p>You can leave any time. We may terminate accounts breaking the terms, with email notice and 7 days to export.</p><h2>Law</h2><p>Malaysia.</p>` }
  },
  refunds: {
    ms: { title: "Bayaran balik", body: `<p>Kemas kini: 2 Disember 2026</p><h2>Semua fi, terang-terang</h2><ul><li>Storage metered: $0.05/GB-bulan (min 1 GB)</li><li>Restore: $0.02/GB</li><li>Overage plan: $0.05/GB-bulan</li><li>Rescue manual: $19 sekali</li><li>Tiada fi setup, tiada fi egress, tiada fi minimum</li></ul><h2>Tiada auto-renew</h2><p>Plan tamat sendiri bila tempoh habis. Kami tak cas kad secara senyap.</p><h2>Pack belum guna</h2><p>Baki pack boleh dipulihkan dalam 14 hari, pro-rata ikut baki yang belum digunakan.</p><h2>Bulan pertama</h2><p>Plan berbayar bulan pertama: pulih penuh dalam 7 hari kalau restore gagal dan kami tak dapat betulkan dalam 48 jam.</p><h2>Rescue</h2><p>Selepas kerja siap, $19 tak dipulihkan. Kalau restore gagal, tiada caj.</p><h2>Cara minta</h2><p>Emel shafiq@sanasini.link dengan id akaun. Bayaran balik ke kaedah asal dalam 7 hari bekerja.</p>` },
    en: { title: "Refunds", body: `<p>Updated: 2 December 2026</p><h2>Every fee, in the open</h2><ul><li>Metered storage: $0.05/GB-month (1 GB minimum)</li><li>Restore: $0.02/GB</li><li>Plan overage: $0.05/GB-month</li><li>Manual rescue: $19 once</li><li>No setup fee, no egress fee, no minimum fee</li></ul><h2>No auto-renew</h2><p>Plans end on their own when the period runs out. We do not charge a card silently.</p><h2>Unused packs</h2><p>Remaining pack balance is refundable within 14 days, pro-rata on the unused part.</p><h2>First month</h2><p>First paid month: full refund within 7 days if a restore fails and we cannot fix it in 48 hours.</p><h2>Rescue</h2><p>Once the work is done, the $19 is non-refundable. If the restore fails, no charge.</p><h2>How to ask</h2><p>Email shafiq@sanasini.link with the account id. Refunds go back to the original method within 7 working days.</p>` }
  },
  cookies: {
    ms: { title: "Cookies", body: `<p>Kemas kini: 2 Disember 2026</p><h2>Peti tak guna cookie tracking</h2><p>Tiada cookie analitik, tiada piksel pengiklanan, tiada cookie pihak ketiga.</p><h2>Apa yang disimpan</h2><ul><li><code>peti-theme</code> — pilihan cerah/gelap (localStorage)</li><li><code>peti-consent</code> — banner ini dah ditutup (localStorage)</li></ul><p>Kedua-duanya setempat pada pelayar kau. Padam data laman untuk buang.</p><h2>Pihak ketiga</h2><p>Google Fonts memuatkan fail fon. Tiada cookie dihantar olehnya.</p><h2>Kawalan</h2><p>Banner hanya menutup dirinya; tiada pilihan untuk ditolak sebab tiada yang perlu ditolak.</p>` },
    en: { title: "Cookies", body: `<p>Updated: 2 December 2026</p><h2>peti uses no tracking cookies</h2><p>No analytics cookie, no ad pixel, no third-party cookie.</p><h2>What is stored</h2><ul><li><code>peti-theme</code> — light/dark choice (localStorage)</li><li><code>peti-consent</code> — this banner dismissed (localStorage)</li></ul><p>Both are local to your browser. Clear site data to remove them.</p><h2>Third parties</h2><p>Google Fonts serves font files. It sends no cookie.</p><h2>Control</h2><p>The banner only dismisses itself; there is nothing to reject because nothing needs rejecting.</p>` }
  },
  delete: {
    ms: { title: "Padam akaun", body: `<p>Akaun dan semua blob dipadam dalam 24 jam. Eksport dulu kalau perlu.</p><h2>Guna token</h2><p>Tampal token akaun. Padam tak boleh dibatalkan.</p><form id="d" style="max-width:460px"><label for="t">Token</label><input id="t" type="password" placeholder="pt_..." autocomplete="off"><div class="row" style="margin-top:14px"><button class="btn" type="submit">Padam sekarang</button><span id="m" style="font-size:13px"></span></div></form><h2>Tanpa token</h2><p>Emel shafiq@sanasini.link dengan id akaun atau emel berdaftar.</p>` },
    en: { title: "Delete account", body: `<p>The account and every blob are deleted within 24 hours. Export first if needed.</p><h2>Use the token</h2><p>Paste the account token. Deletion cannot be undone.</p><form id="d" style="max-width:460px"><label for="t">Token</label><input id="t" type="password" placeholder="pt_..." autocomplete="off"><div class="row" style="margin-top:14px"><button class="btn" type="submit">Delete now</button><span id="m" style="font-size:13px"></span></div></form><h2>Without a token</h2><p>Email shafiq@sanasini.link with the account id or registered email.</p>` }
  }
};

export function doc(slug, lang) {
  const t = S[lang] || S.ms;
  const d = DOCS[slug][lang] || DOCS[slug].ms;
  const home = lang === "en" ? "/en" : "/";
  return `${head({ ...t, title: `${d.title} · peti` }, lang === "en" ? `/en/${slug}` : `/${slug}`)}<body>
<header class="top"><div class="wrap nav"><a class="logo" href="${home}">peti</a>
  <div class="row"><a class="copy" href="${lang === "en" ? "/" + slug : "/en/" + slug}">${t.otherLabel}</a><a class="btn sm" href="${home}#token">${t.cta}</a></div></div></header>
<main id="main" class="wrap doc"><a class="back" href="${home}">← peti</a><h1 style="margin-top:14px">${d.title}</h1>${d.body}</main>
${footer(t)}
<script>
const form = document.getElementById("d");
if (form) form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const m = document.getElementById("m"); m.textContent = "..."; m.className = "";
  const r = await fetch("/v1/account/delete", { method: "POST", headers: { authorization: "Bearer " + document.getElementById("t").value.trim() } });
  const j = await r.json();
  if (!r.ok) { m.textContent = j.message || "gagal"; m.className = "err"; return; }
  m.textContent = ${JSON.stringify(lang === "en" ? "deleted · " : "dipadam · ")} + (j.blobs ?? 0) + ${JSON.stringify(lang === "en" ? " files" : " fail")}; m.className = "ok";
});
</script></body></html>`;
}

export const SLUGS = Object.keys(DOCS);

export const payPage = (pl) => `<!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>peti · bayar</title><style>
body{margin:0;background:#f7f8f3;color:#141414;font:15px/1.6 -apple-system,Segoe UI,Roboto,sans-serif}
.w{max-width:460px;margin:56px auto;padding:0 18px}
.c{background:#fff;border:1px solid #dfe3d3;border-radius:12px;padding:22px;margin-top:16px}
.b{display:inline-block;background:#c6ff00;color:#141414;font-weight:700;padding:13px 20px;border-radius:8px;text-decoration:none;min-height:44px}
.m{color:#5a6154;font-size:13px}
</style></head><body><div class="w"><b style="font-size:17px">peti</b>
${pl ? `<div class="c"><div class="m">Plan dipilih</div><h1 style="font-size:21px;margin:4px 0 10px">${pl.name}</h1>
<div style="font-size:26px;font-weight:700">$${(pl.price_cents / 100).toFixed(0)} <span class="m" style="font-size:14px;font-weight:400">/ ${pl.period}</span></div>
<p class="m" style="margin:14px 0 6px">${Math.round(pl.quota_bytes / 1073741824)} GB · fail disimpan ${pl.retention_days} hari · pulih tanpa had.</p>
<p class="m">Bayaran manual — tiada auto-renew. Pilih kaedah di bawah, sebut plan <b>${pl.id}</b> dalam rujukan.</p>
<div class="c" style="padding:14px;margin:14px 0"><b>FPX / kad</b><p class="m" style="margin:6px 0 0">Pautan bil dihantar ke emel selepas butiran akaun diterima.</p></div>
<a class="b" href="/profil">Kembali ke profil</a></div>`
  : `<div class="c"><h1 style="font-size:20px">Plan tak dijumpai</h1><p class="m">Cuba lagi dari halaman harga.</p><a class="b" href="/#harga">Harga</a></div>`}
<p class="m" style="margin-top:16px"><a href="/">← peti</a></p></div></body></html>`;
