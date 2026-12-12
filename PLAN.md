# PLAN — peti (e2)

Status: draf untuk kelulusan. Tiada kod ditulis sehingga Shafiq setuju.
Kerja dipecah ikut urutan: 2 (pricing) → 4 (profil) → 1 (emel) → 3 (admin).
Sebab urutan: pricing mesti siap dulu kerana emel dan admin bergantung pada model harga yang sama.

---

## 0. Keputusan yang perlu Shafiq sahkan

- [x] Harga awam: kad Metered dibuang, $15/tahun 10 GB jadi kad utama (diluluskan Shafiq 6 Dis)
- [ ] Penyedia emel: Resend (API, 100/hari free) atau SMTP VPS sedia ada?
- [ ] Nama pengirim emel + alamat balasan (`hello@peti.sanasini.link`?)
- [ ] Admin: satu kunci kongsi, atau kunci + log masuk staf?
- [x] Retensi: snapshot luput dibeku 30 hari dulu, padam hanya lepas tempoh beku; pulih masa beku perlu plan berbayar

---

## 1. Emel marketing hari ke 5 dan 6

**Status: HIDUP — Brevo berfungsi, 3 emel ujian `delivered`.**

Rujukan: akaun free luput hari ke-7. Emel mesti jujur, bukan spam.

- [x] `src/mail.js` — templat d5/d6 (BM), teks + HTML, butang bayar `?utm=emel-d5`
- [x] `migrate5.sql` — `accounts.email_optout`, `emails(account_id, kind)` unik
- [x] cron `0 2 * * *` (10:00 MY) panggil `reminders()`, had 100/run, rekod `email_fail` ke `events`
- [x] `/unsub?u=&s=` bertandatangan SHA-256, set optout
- [x] pratonton admin `/v1/admin/email/preview?a=&kind=` (ada kunci)
- [x] diuji di D1: akaun layak dipilih, dikecualikan selepas hantar (unique), dikecualikan selepas optout
- [x] `BREVO_API_KEY` disimpan sebagai secret; pengirim `hello@peti.sanasini.link` + DKIM/brevo-code disahkan
- [x] hantar ujian sebenar d5 + d6 ke `shafiq@sanasini.link` — dua-dua `delivered`
- [x] cron diuji: hantar pertama `sent:1`, jalankan semula `sent:0` (unik menghalang pendua)
- [x] `reply_to` dan `mailto` footer ditukar ke `shafiq@sanasini.link` (sanasi.ni tiada MX)
- [ ] Shafiq: sahkan masuk inbox bukan spam, nilai rupa dan bunyi teks

### Perubahan data
- Jadual `emails(account_id, kind, sent_at)` unik `(account_id, kind)` — halang hantar dua kali.
- Kolum `accounts.email_optout` integer default 0.
- Kira umur akaun dari `accounts.created_at`.

### Cron
- `0 10 * * *` (10 pagi MY) — `no_agent` skrip Node/Python, 0 token.
- Hari ke-5: pilih akaun `created_at` antara 5×24j dan 5×24j+24j, ada emel, belum optout, belum ada `kind='d5'`.
- Hari ke-6: sama untuk `kind='d6'`, kira detik belum cukup 7×24j.
- Had 100 emel/hari; lebihan masuk baris giliran.

### Kandungan (BM, EN versi terjemah)
Hari 5 — subjek: `Fail agent kau luput dalam 2 hari`
- Ayat 1: apa yang dia dah simpan (bilangan fail + saiz sebenar dari DB, bukan angka palsu).
- Ayat 2: apa jadi hari ke-8 — fail hilang, snapshot luput.
- Tawaran tunggal: $15 untuk 1 GB, setahun penuh.
- Satu butang `Kekalkan fail saya` → `/bayar?plan=y1`, satu pautan kecil `berhenti emel`.

Hari 6 — subjek: `Esok terakhir — 1 GB setahun $15`
- Nada lebih pendek, 3 baris.
- Sebut apa yang hilang jika luput (senarai 3 nama fail terakhir).
- Butang sama.

### Peraturan
- Tiada emoji dalam subjek, tiada `!` berganda.
- Teks biasa + satu butang; tiada imej berat.
- Footer: alamat, pautan berhenti emel, "kau terima ini sebab daftar akaun peti".
- Semua pautan `?utm=emel-d5` untuk kira penukaran.

### Ujian
- [x] Akaun ujian `uji-a` → dapat d5 tepat sekali, d6 tepat sekali (run2: sent 0).
- [x] Optout (`uji-b` email_optout=1) → d6 dilangkau.
- [x] Akaun berbayar (`uji-c`, plan y1) tidak dapat d5/d6.
- [x] `emails` unik menghalang hantar semula bila cron dijalankan 2× (run2 sent 0).

---

## 2. Harga paling ringkas

Prinsip: satu kad utama, satu harga, tiada metered di muka depan.

### Jadual awam baharu (ganti `PRICING`)
| Kad | Harga | Isi |
|---|---|---|
| Free | $0 | 1 GB · fail luput 7 hari |
| **Simpan** (utama, gelap) | **$15 / tahun** | 1 GB · fail 1 tahun · restore tanpa had |
| Pro | $45 / tahun | 50 GB · 1 tahun · objek 2 GB |
| WORM 7 tahun | RM399 sekali | 500 GB · object lock · manifest bertandatun · log audit |

- Metered $0.05/GB kekal sebagai nota kaki satu baris: "lebih 1 GB? $0.05/GB-bulan."
- Overage, rescue $19, team $99 masuk halaman `/harga` penuh, bukan landing.
- Toggle bulanan/tahunan dibuang pada landing — satu harga sahaja, tiada toggle.
- Semua kad: satu butang, label jelas (`Mula free` / `Beli $15`).

### Perubahan kod
- `views.js` → `PRICING` ditulis semula; buang toggle `bulanan/tahunan` dan state berkaitan.
- `index.js` → `/bayar?plan=y1|pro|worm` sahkan harga dari jadual `plans` (DB), bukan hardcode.
- Jadual `plans(id, price_cents, period, quota_bytes, retention_days, active)` + seed.

### Ujian
- [ ] 390 & 1280: tiada overflow, kad sama tinggi, butang ≥44px.
- [ ] `/bayar?plan=y1` tunjuk $15 dan period `tahun`.
- [ ] Harga di landing sepadan 100% dengan DB.

---

## 3. Dashboard admin (siap)

Asas: `/admin` sedia ada (kunci `x-admin-key` / `?k=`), tambah tab. Kekal `noindex`.

### Tab
1. **Ringkasan** — sedia ada: akaun, data, kadar, senarai akaun.
2. **Pengguna** — cari ikut emel/id, lihat kuota, tukar plan, reset kata laluan, bekukan akaun, padam.
3. **Harga** — sunting `plans` (harga, kuota, retensi, aktif), pratonton kad landing sebelum simpan.
4. **Log storan** — `blob_events(id, account_id, sha, op, bytes, at)`; tapis ikut op/hari; tunjuk jumlah naik/turun; tanda anomali (akaun naik > 5× median sehari).

### Keselamatan
- Setiap tulisan: `x-admin-key` + `admin_audit(who, action, target, at, meta)`.
- Tab Harga: sahkan integer sen, tolak simpan jika kuota < data sedia ada.
- Padam akaun: mesti taip emel untuk sahkan.

### Ujian
- [ ] Tanpa kunci → 401 setiap `/v1/admin/*` baharu.
- [ ] Tukar harga → landing berubah dalam 60s (cache) tanpa deploy.
- [ ] Log storan kosong → keadaan kosong beradab, bukan tabel kosong.
- [x] Audit mencatat setiap tindakan dengan nilai lama dan baharu.
- [x] Papar audit dalam tab/senarai (tab Audit, 80 terkini, tag ikut jenis tindakan)

---

## 4. Profil bergaya analytics

Sasarkan rasa papan pemuka, bukan borang.

### Komponen
- **Jalur atas:** kuota sebagai bar tebal + angka guna/kuota + hari berbaki.
- **Sparkline 14 hari** — jumlah bait sehari (SVG, tiada pustaka), garis limau, kawasan lembut.
- **Kad angka:** fail, snapshot, agent, restore bulan ini — angka besar, label kecil, delta anak panah.
- **Senarai aktiviti** — 10 terkini: naik/pulih/snapshot, masa relatif, ikon ikut op.
- **Snapshot:** kad baris dengan tarikh luput + bilangan fail, butang Pulih.
- **Agent:** kekal, tetapi jadikan baris padat + lencana token terakhir dilihat.

### Peraturan visual
- Palet sedia ada (`--bg/--card/--line/--acc`), tiada warna baharu kecuali merah untuk amaran kuota > 90%.
- Grid 12 lajur desktop, satu lajur mobile; tiada kad melebihi 2 baris teks.
- Keadaan kosong mesti ada arahan, bukan "Belum ada".
- Semua butang ≥44px, kontras AA disemak.

### Ujian
- [x] 390: tiada overflow; sparkline tidak melebar. (diukur: scrollWidth == innerWidth)
- [x] Akaun kosong: setiap kad ada keadaan kosong beradab (teks arahan, bukan "Belum ada").
- [x] Akaun 90% kuota: bar merah + teks amaran. (diuji pada 92.8%)
- [x] Butang Pulih: pulang pautan bertandatangan 15 min + rekod op `down`
- [x] `activity` dan `series` dihantar oleh `/v1/me`, 14 hari, milik akaun sendiri

---

## Urutan kerja & anggaran
1. Harga (DB `plans`, landing, `/bayar`) — 1 sesi
2. Profil analytics — 1 sesi
3. Emel d5/d6 (skema, cron, templat, ujian) — 1 sesi
4. Admin (tab pengguna/harga/log + audit) — 2 sesi

Setiap fasa: deploy → ujian 390 & 1280 → lapor dengan tangkapan skrin.
Tiada fasa bermula sebelum fasa sebelumnya lulus ujian.
