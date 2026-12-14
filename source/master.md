# BELAJAR SELF DEVELOPMENT: MASTER BRIEF UNTUK CLAUDE CODE

Versi 1.0, disusun 14 Desember 2026.
Bahasa antarmuka halaman: **Bahasa Indonesia**. Istilah teknis tetap boleh dalam Inggris (Nash equilibrium, BATNA, dan seterusnya).

---

## 0. CARA MEMAKAI FILE INI

File ini punya dua isi sekaligus:

1. **Spesifikasi** halaman belajar interaktif (Bagian 1 sampai 12).
2. **Konten teori** untuk 23 sesi belajar (mulai dari `## SESI 01`), lengkap dengan poin kunci, kuis, kartu hafalan, dan latihan terapan.

Instruksi untuk Claude Code:

- Baca seluruh file sebelum menulis kode.
- Konten di bawah `## SESI NN` adalah **sumber kebenaran**. Jangan menulis ulang teorinya, jangan menambah fakta, angka, atau studi baru. Kalau ada yang kurang, tulis `TODO` di laporanmu, jangan mengarang.
- Setiap blok sesi punya struktur tetap (lihat Bagian 4.2). Ubah tiap blok menjadi satu file konten di `content/`.
- Semua angka di simulator dan contoh adalah **angka ilustrasi untuk mengajar**, bukan data terukur. Tampilkan label "angka ilustrasi" di antarmuka tiap kali angka itu muncul.
- Kerjakan per milestone (Bagian 10). Berhenti di akhir tiap milestone, jalankan checklist penerimaan, lalu laporkan.
- Jangan menambah dependensi besar tanpa alasan. Prioritaskan HTML, CSS, dan JavaScript biasa.

Konteks pengguna: ia sedang membangun karier menuju Chief Risk Officer (CRO), jadi contoh terapan sebaiknya condong ke manajemen risiko, keputusan, dan negosiasi. Contoh yang berasal dari penyusun file ini (bukan dari sumber) diberi tanda **[contoh tambahan]**.

---

## 1. TUJUAN DAN PRINSIP DESAIN

### 1.1 Tujuan

Halaman ini adalah **alat latihan mengingat**, bukan perpustakaan bacaan. Pengguna belajar bersama Claude di chat (penjelasan per sesi), lalu memakai halaman ini untuk: menulis ulang dengan kata sendiri, menguji diri, mengulang terjadwal, dan menerapkan pada keputusan nyata.

### 1.2 Mengapa dirancang begini

Dasarnya adalah laporan "How to Learn Faster" (lihat SESI 01). Ringkasnya:

- Menguji diri (practice testing) dan belajar berjeda (distributed practice) mendapat peringkat efektivitas tertinggi pada ulasan 10 teknik belajar (Dunlosky et al., 2013).
- Membaca ulang, menandai (highlight), dan merangkum mendapat peringkat rendah.
- Satu studi (Roediger & Karpicke, 2006) menemukan membaca ulang unggul 5 menit setelah belajar, tetapi menguji diri unggul jauh setelah satu minggu.

Konsekuensi untuk desain:

1. **Teori disembunyikan sampai pengguna menulis ulang dari ingatan.** Ini inti halaman. Jangan menaruh tombol "lewati" yang mencolok.
2. **Kuis berbentuk skenario**, bukan hafalan definisi, bila memungkinkan.
3. **Pengulangan terjadwal** pada hari ke-1, ke-3, dan ke-7 (lalu 14 dan 30). Jadwal ini usulan, bukan hasil uji yang terbukti. Tulis catatan itu di halaman Tentang.
4. **Penerapan ke situasi nyata** wajib: tiap sesi diakhiri dengan satu pertanyaan tentang keputusan pengguna sendiri.
5. **Jangan membuat gamifikasi berlebihan.** Cukup progres dan hitungan hari beruntun yang tenang. Tanpa konfeti, tanpa peringkat.

### 1.3 Anti-jebakan "mengumpulkan"

Pengguna cenderung menyimpan bahan baru tanpa menguasainya. Halaman ini **tidak boleh** menyediakan fitur "tambah bahan baru" atau "simpan tautan". Konten hanya bertambah lewat file di `content/`, satu sesi demi satu sesi.

---

## 2. TEKNOLOGI

Pilihan yang disarankan:

- **HTML + CSS + JavaScript biasa.** Tanpa framework, tanpa bundler.
- Konten dimuat lewat tag `<script src="content/sNN.js">` biasa (bukan `fetch` JSON, bukan ES module). Alasannya: halaman harus bisa dibuka langsung dari file (`file://`) tanpa server.
- Setiap file konten mengisi objek global, misalnya `window.CONTENT = window.CONTENT || {}; window.CONTENT["s01"] = { ... };`.
- Penyimpanan: `localStorage` dengan kunci `belajar_v1`. **Bungkus semua baca dan tulis dengan try/catch** (penyimpanan bisa kosong atau gagal).
- Sediakan **Ekspor dan Impor JSON** di halaman Pengaturan sebagai cadangan, karena localStorage hanya berlaku per browser dan bisa hilang saat browser dibersihkan.
- Sediakan skrip `build.mjs` (Node) yang menggabungkan semua file menjadi satu `dist/index.html` mandiri, supaya mudah dibagikan atau dipublikasikan.
- Tanggal selalu memakai **tanggal lokal** pengguna dalam format `YYYY-MM-DD` (zona Asia/Jakarta, UTC+7). Jangan memakai UTC untuk menentukan "hari ini".
- Responsif dan **mobile-first** (pengguna sering membuka dari ponsel). Dukung tema terang dan gelap lewat `prefers-color-scheme`.
- Aksesibilitas dasar: kontras cukup, fokus keyboard terlihat, label pada semua input, ukuran tap minimal 44 px.

---

## 3. STRUKTUR BERKAS

```
belajar-app/
  index.html
  build.mjs
  css/style.css
  js/
    app.js            (router dan tampilan)
    storage.js        (localStorage + ekspor/impor)
    srs.js            (penjadwal pengulangan)
    quiz.js
    journal.js
    sims/
      sim01-repeated-pd.js
      sim02-stag-hunt.js
      sim03-pot-odds-ev.js
      sim04-outcome-bias.js
      sim05-batna-zopa.js
      sim06-winners-curse.js
      sim07-public-good.js
      sim08-backward-induction.js
      sim09-signal-cost.js
      sim10-matching-pennies.js
      sim11-audit-forms.js
      sim12-prediction-log.js
  content/
    index.js          (daftar tahap dan sesi)
    s01.js ... s23.js (satu file per sesi)
  tests/
    srs.test.mjs      (node:test)
```

---

## 4. SKEMA DATA

### 4.1 Peta tahap dan sesi (`content/index.js`)

```js
window.PLAN = {
  stages: [
    { id: "t0", title: "Cara belajar",            sessions: ["s01","s02"] },
    { id: "t1", title: "Berpikir jernih",          sessions: ["s03","s04","s05","s06"] },
    { id: "t2", title: "Peluang dan risiko",       sessions: ["s07","s08","s09","s10","s11"] },
    { id: "t3", title: "Insentif dan sistem",      sessions: ["s12","s13","s14","s15"] },
    { id: "t4", title: "Strategi antar manusia",   sessions: ["s16","s17","s18","s19","s20","s21","s22","s23"] }
  ]
};
```

### 4.2 Satu sesi (`content/sNN.js`)

Setiap blok `## SESI NN` di file ini punya sub-judul tetap. Petakan seperti berikut:

| Sub-judul di file ini | Field di JS | Dipakai untuk |
|---|---|---|
| Tujuan | `goal` | Header sesi |
| Teori | `theory` (array bagian: `{h, md}`) | Layar "Pelajari" |
| Angka dan fakta kunci | `facts` | Panel referensi |
| Poin kunci | `keyPoints` (array string) | Checklist "Bandingkan" setelah menulis ulang |
| Pertanyaan tulis ulang | `recallPrompt` | Layar "Tulis ulang" |
| Kuis | `quiz` (array `{q, options[], answer, why}`) | Layar "Kuis" |
| Kartu | `cards` (array `{id, front, back}`) | Masuk antrean SRS |
| Latihan terapan | `apply` (array string) | Layar "Terapkan" dan Jurnal |
| Simulator | `sims` (array id simulator) | Tombol "Coba simulator" |
| Batasan dan catatan | `caveats` | Kotak peringatan di bawah teori |

`id` kartu harus stabil dan unik, format `sNN-cMM` (contoh `s01-c03`). Jangan diubah antar versi, karena riwayat SRS bergantung padanya.

### 4.3 Data pengguna (`localStorage["belajar_v1"]`)

```js
{
  version: 1,
  sessions: {
    "s01": {
      status: "baru" | "berjalan" | "selesai",
      recallText: "...", recallSavedAt: "2026-12-15",
      keyPointsChecked: [0,2,3],       // indeks poin yang diklaim tercakup
      quiz: { score: 3, total: 4, answers: [...] },
      applyAnswers: ["...", "..."],
      completedAt: "2026-12-15"
    }
  },
  cards: {
    "s01-c01": { box: 0, due: "2026-12-16", lastReviewed: "2026-12-15", lapses: 0 }
  },
  journal: [ { id, date, sessionId, kind, text } ],
  predictions: [ { id, createdAt, text, prob, resolveBy, outcome: null|true|false } ],
  settings: { theme: "auto", intervals: [1,3,7,14,30] }
}
```

---

## 5. ALUR SATU SESI (STATE MACHINE)

Urutan layar. Pengguna tidak boleh melompat ke langkah 3 atau berikutnya sebelum langkah 2 disimpan.

1. **Pelajari.** Menampilkan `theory` (bagian bisa dilipat) dan panel `facts`. Tombol utama: "Saya sudah baca, tutup dan tulis ulang". Setelah tombol ditekan, **seluruh teori disembunyikan** (bukan sekadar dilipat) selama langkah 2.
2. **Tulis ulang.** Menampilkan `recallPrompt` dan textarea besar. Penghitung kata. Minimal 30 kata untuk lanjut (angka usulan, bisa diubah di pengaturan). Simpan otomatis sebagai draf. Tombol: "Saya selesai menulis".
3. **Bandingkan.** Menampilkan `keyPoints` sebagai checklist. Pengguna mencentang poin yang menurutnya sudah ia tulis, **lalu** boleh membuka teori untuk melihat yang terlewat. Tampilkan persentase cakupan. Poin yang tidak dicentang ditandai sebagai "lemah" dan kartu terkait diberi prioritas di ulasan pertama.
4. **Kuis.** Pertanyaan satu per satu, umpan balik langsung, tanpa batas waktu. Jawaban salah memunculkan `why`. Skor disimpan. Soal salah ditambahkan ke antrean ulasan hari berikutnya sebagai kartu sementara.
5. **Terapkan.** Tampilkan `apply` sebagai 1 sampai 3 pertanyaan tentang situasi nyata pengguna. Jawaban masuk ke Jurnal. Bagian ini tidak boleh dilewati kosong (minimal satu jawaban sepanjang 15 kata).
6. **Selesai.** Tandai sesi selesai, masukkan semua `cards` sesi itu ke SRS dengan `due` = besok, dan tampilkan jadwal ulang berikutnya (hari ke-1, ke-3, ke-7).

---

## 6. SRS (PENGULANGAN TERJADWAL)

Gaya Leitner sederhana, kotak 0 sampai 4, interval default `[1, 3, 7, 14, 30]` hari.

- Kartu baru masuk kotak 0 dengan `due` = tanggal selesai sesi + 1 hari.
- Penilaian setelah melihat jawaban: **Lupa**, **Ragu**, **Ingat**.
  - Lupa: `box = 0`, `due` = besok, `lapses += 1`.
  - Ragu: `box` tetap, `due` = hari ini + `intervals[box]`.
  - Ingat: `box = min(box + 1, 4)`, `due` = hari ini + `intervals[box_baru]`.
- Sebelum menilai, pengguna **harus menekan "Tampilkan jawaban" setelah mencoba mengingat**. Sediakan kotak ketik opsional "tebakan saya" agar mengingat benar-benar aktif.
- Halaman Ulasan menampilkan semua kartu dengan `due <= hari ini`, diacak, dengan kartu berstatus "lemah" dan `lapses` tinggi di depan.
- Batasi 30 kartu baru-per-hari agar tidak menumpuk. Tampilkan sisa antrean.
- Tulis uji unit (`node:test`) untuk perhitungan tanggal: lintas bulan, lintas tahun, dan lintas pergantian hari di zona Asia/Jakarta.

---

## 7. LAYAR

1. **Beranda (Peta jalur).** Lima tahap, tiap tahap berisi sesinya. Status: baru, berjalan, selesai. Di atas: "Ulasan hari ini: N kartu" dan sesi berikutnya yang disarankan. Tampilkan juga kalimat tetap: "Satu sesi sehari lebih baik daripada lima sekaligus."
2. **Sesi** (alur Bagian 5).
3. **Ulasan** (SRS, Bagian 6).
4. **Simulator.** Galeri 12 simulator (Bagian 8), masing-masing juga bisa dibuka dari sesi terkait.
5. **Jurnal keputusan.** Daftar jawaban "Terapkan" dan hasil audit, bisa difilter per sesi, bisa diekspor sebagai Markdown.
6. **Pengaturan.** Tema, interval SRS, minimal kata tulis ulang, ekspor dan impor JSON, reset data (dengan konfirmasi dua langkah).
7. **Tentang.** Catatan jujur: jadwal ulang adalah usulan, angka simulator adalah ilustrasi, ini materi pendidikan dan bukan nasihat keuangan atau hukum.

---

## 8. SPESIFIKASI SIMULATOR

Semua simulator: antarmuka Indonesia, label "angka ilustrasi", tombol "Reset", dan satu kalimat "Apa yang harus diperhatikan" di atasnya. Rumus di bawah **wajib** cocok persis dengan konten sesi.

**SIM-01 Repeated Prisoner's Dilemma** (SESI 17)
- Payoff: tergoda (T) 5, kerja sama bersama (R) 3, saling berkhianat (P) 1, dikhianati (S) 0.
- Slider discount factor δ dari 0 sampai 0,95, langkah 0,01.
- Tampilkan: `V_koop = 3 / (1 − δ)` dan `V_deviasi = 5 + δ / (1 − δ)` (dengan strategi grim trigger).
- Grafik dua kurva terhadap δ, dengan garis vertikal pada δ = 0,5 (titik potong). Kerja sama bertahan bila δ ≥ 0,5.
- Mode kedua: bermain N putaran melawan Tit-for-Tat, Selalu Berkhianat, atau Grim Trigger, dengan slider "peluang salah baca" (noise) untuk menunjukkan siklus balas dendam.

**SIM-02 Stag Hunt** (SESI 16, SESI 20)
- Payoff (pemain A, pemain B): stag-stag 4,4; stag-safe 0,2; safe-stag 2,0; safe-safe 2,2.
- Slider p (keyakinan mitra memilih stag), 0 sampai 1.
- Tampilkan `EU(stag) = 4p` dan `EU(safe) = 2`; penanda di p = 0,5.
- Panel skenario: p = 0,6 menghasilkan 2,4 (4 × 0,6); p = 0,3 menghasilkan 1,2 (4 × 0,3). Ada tiga kolom skenario (respons kooperatif, respons buruk, respons paling mungkin) yang diisi pengguna.

**SIM-03 Pot Odds dan Expected Value** (SESI 08, SESI 22)
- Input: pot, biaya call, perkiraan peluang menang.
- `breakeven = call / (pot + call)` dan `EV = p × pot − (1 − p) × call`.
- Contoh bawaan: pot 100, call 50, breakeven 1/3.
- Bagian variance: simulasikan taruhan dengan EV positif sebanyak 20 versus 1000 putaran, tampilkan beberapa lintasan saldo, agar terlihat bahwa pada sampel kecil keberuntungan mendominasi.

**SIM-04 Pemilah Outcome Bias** (SESI 08)
- Tabel 2×2: keputusan baik atau buruk, hasil baik atau buruk. Sel: "menang yang pantas", "sial", "untung bodoh", "kalah yang pantas".
- Sediakan 8 skenario singkat yang diseret ke sel yang benar (skenario ditulis di konten SESI 08).

**SIM-05 BATNA dan ZOPA** (SESI 18, SESI 20)
- Dua slider: batas minimal penjual (reservation point), batas maksimal pembeli.
- Bawaan: 60 dan 85 (zona kesepakatan 60 sampai 85). Preset gaji: 70 dan 85.
- Tampilkan batang tumpang tindih, atau pesan "tidak ada zona kesepakatan" bila terbalik. Catatan tetap: tumpang tindih memungkinkan, tidak menjamin kesepakatan.

**SIM-06 Winner's Curse** (SESI 18)
- Bawaan: tiga tawaran 90, 110, 130; nilai bersama 100. Pemenang (130) membayar 130, selisih bersih −30.
- Mode ekstra **[contoh tambahan]**: Monte Carlo. Setiap penawar menerima estimasi berderau (100 + noise, sebaran normal, deviasi standar bisa diatur), menawar sama dengan estimasinya, pemenang adalah penawar tertinggi. Tampilkan rata-rata selisih bersih pemenang. Beri catatan: ini ilustrasi, bukan klaim frekuensi di dunia nyata.

**SIM-07 Public Good** (SESI 18)
- Bawaan: 4 orang, biaya kontribusi 1, manfaat pribadi 0,5, manfaat total kelompok 2 (4 × 0,5).
- Slider jumlah orang dan manfaat pribadi. Tampilkan tiga batang: manfaat pribadi, manfaat kelompok, biaya.
- Catatan: kontribusi tidak menguntungkan secara pribadi tetapi menguntungkan kelompok.

**SIM-08 Backward Induction (pohon keputusan)** (SESI 17)
- Pohon entry game: A pilih Stay Out (0, 3) atau Enter. Jika Enter, B pilih Fight (−1, 0) atau Accommodate (2, 2).
- Tombol "Selesaikan dari belakang" menyorot langkah B (2 > 0, jadi Accommodate), lalu langkah A (2 > 0, jadi Enter). Hasil: Enter lalu Accommodate.
- Payoff boleh diedit pengguna, solusi dihitung ulang.

**SIM-09 Biaya Sinyal** (SESI 18)
- Hadiah kredensial 2. Biaya untuk kandidat berkemampuan tinggi 1, rendah 3. Selisih bersih +1 dan −1.
- Slider biaya. Tunjukkan kapan sinyal memisahkan tipe (hadiah di antara kedua biaya) dan kapan tidak.
- Catatan tetap: biaya saja tidak cukup, sinyal harus bekerja berbeda antar tipe.

**SIM-10 Matching Pennies** (SESI 18)
- Pemain memilih Heads atau Tails melawan komputer. Pembayaran: 1,−1 / −1,1 / −1,1 / 1,−1.
- Tampilkan ekuilibrium acak 1/2. Mode "komputer membaca pola": bila pengguna dapat ditebak, komputer mengeksploitasi.

**SIM-11 Formulir Audit** (SESI 19, 20, 22, 23)
- Empat formulir: (a) Audit lima titik meja (poker), (b) Audit keputusan 10 menit (game theory), (c) Uji lapangan 7 hari, (d) Tiga pertanyaan sebelum call lagi. Isi persisnya ada di konten sesi. Hasil masuk Jurnal.

**SIM-12 Log Prediksi** (SESI 07, 20)
- Pengguna menulis prediksi yang bisa dibuktikan salah, peluang yakin (0 sampai 100%), dan tanggal cek.
- Saat tanggal tiba, ia mengisi benar atau salah. Hitung skor Brier rata-rata **[contoh tambahan]**: `(p − hasil)²` dengan hasil 1 atau 0. Tampilkan kalibrasi sederhana (kelompok 0 sampai 20, 20 sampai 40, dan seterusnya).

---

## 9. DESAIN DAN GAYA

- Nuansa tenang dan serius: latar putih gading atau abu sangat gelap, satu warna aksen merah bata. Tipografi: serif untuk teori (keterbacaan), sans-serif untuk antarmuka.
- Kartu dan panel dengan sudut sedikit membulat, tanpa bayangan tebal.
- Satu aksi utama per layar. Hindari dashboard penuh angka.
- Teks teori maksimal sekitar 70 karakter per baris di desktop.
- Aturan kata: tulis "angka ilustrasi", bukan "data". Tulis "usulan", bukan "terbukti", untuk jadwal ulang.
- Jangan ada suara, animasi berkedip, atau pesan menekan seperti "kamu tertinggal!".

---

## 10. MILESTONE DAN PENERIMAAN

**M1: Kerangka + SESI 01 penuh.** Beranda, alur 6 langkah, penyimpanan lokal, ekspor dan impor. Konten SESI 01 dan 02.
- Penerimaan: sesi 1 bisa diselesaikan dari awal sampai akhir; teori benar-benar hilang saat menulis ulang; data bertahan setelah refresh; ekspor lalu impor memulihkan data.

**M2: SRS dan Ulasan.** Halaman Ulasan, penjadwal, uji unit tanggal.
- Penerimaan: kartu muncul besok setelah sesi selesai; "Lupa" mengembalikan ke kotak 0; uji unit lulus, termasuk batas bulan dan tahun.

**M3: Semua konten sesi 03 sampai 23.** Ubah setiap blok `## SESI NN` menjadi `content/sNN.js`.
- Penerimaan: tiap sesi memuat semua sub-judul; id kartu unik; tidak ada angka yang berbeda dari file ini (periksa dengan pencarian teks pada angka kunci: 0,5; 3/(1−δ); 5 + δ/(1−δ); 4p; 60 dan 85; 70 dan 85; 90, 110, 130; −30).

**M4: Simulator SIM-01 sampai SIM-12.** Dibuat berurutan sesuai sesi.
- Penerimaan: tiap simulator menampilkan rumus yang sama dengan file ini; label "angka ilustrasi" ada; tombol Reset bekerja; berjalan tanpa galat di konsol.

**M5: Jurnal, Pengaturan, Tentang, build satu berkas.**
- Penerimaan: `node build.mjs` menghasilkan `dist/index.html` yang bisa dibuka dari file dan berfungsi penuh; tampilan nyaman di layar 360 px.

Setelah tiap milestone, jalankan: uji unit, buka halaman di browser, cek konsol bebas galat, cek tab tanpa JavaScript tidak merusak data.

---

## 11. LARANGAN

- Jangan menambah fakta, studi, kutipan, atau angka di luar file ini.
- Jangan menyalin teks panjang dari sumber asli. Konten di file ini sudah berupa ringkasan dan parafrase, pakai apa adanya.
- Jangan menyimpan data pribadi ke server atau layanan luar. Semua lokal.
- Jangan membuat fitur yang mengklaim "meningkatkan IQ strategis" atau memberi skor kecerdasan. Perbaikan diukur dari keputusan yang lebih jelas dan hasil yang teramati.
- Jangan memberi nasihat keuangan, hukum, atau medis pribadi. SESI 11 hanya prinsip umum.

---

## 12. PETA 23 SESI

| # | Tahap | Judul | Sumber |
|---|---|---|---|
| 01 | 0 Cara belajar | How to Learn Faster | Laporan @sauryalogs (4 halaman) |
| 02 | 0 | Metacognition dan Neuroplasticity | Kartu @shipranotes 07 dan 08 |
| 03 | 1 Berpikir jernih | First Principles | Kartu @shipranotes 03 |
| 04 | 1 | Bias saat memutuskan | Kartu @ML_Philosophy 01, 02, 05, 06, 17 |
| 05 | 1 | Bias saat menilai orang | Kartu @ML_Philosophy 04, 11, 14, 10, 18 |
| 06 | 1 | Bias emosi dan motivasi | Kartu @ML_Philosophy 03, 12, 16, 09, 15, 19, 07, 08, 13 |
| 07 | 2 Peluang dan risiko | Probability dan gambler's fallacy | Kartu @shipranotes 18, @ML_Philosophy 20 |
| 08 | 2 | Expected value, variance, outcome bias | Laporan poker hal 6 dan 9 |
| 09 | 2 | Asymmetrical risk, bankroll, tilt | Kartu @shipranotes 19, laporan poker hal 7 |
| 10 | 2 | Behavioral Economics | Kartu @shipranotes 10 |
| 11 | 2 | Financial Literacy dan Economics | Kartu @shipranotes 11 dan 12 |
| 12 | 3 Insentif dan sistem | Incentive Structures | Kartu @shipranotes 02, panduan game theory bab 12 |
| 13 | 3 | Second-Order Thinking | Kartu @shipranotes 04 |
| 14 | 3 | Systems Thinking | Kartu @shipranotes 05 |
| 15 | 3 | Pattern Recognition dan History | Kartu @shipranotes 06 dan 14 |
| 16 | 4 Strategi | Game theory bab 1 sampai 6 | Panduan MentalityOfMenX |
| 17 | 4 | Game theory bab 7 sampai 10 | Panduan MentalityOfMenX |
| 18 | 4 | Game theory bab 11 sampai 16 | Panduan MentalityOfMenX |
| 19 | 4 | Game theory bab 17 sampai 23 | Panduan MentalityOfMenX |
| 20 | 4 | Game theory bab 24 sampai 33 | Panduan MentalityOfMenX |
| 21 | 4 | Poker: tipe pemain dan membaca orang | Laporan poker hal 1 sampai 3 dan 8 |
| 22 | 4 | Poker: posisi dan melipat | Laporan poker hal 4 sampai 6 |
| 23 | 4 | Poker: meja sehari-hari dan audit | Laporan poker hal 10 |

Ditunda (jangan dikerjakan sekarang): Artificial Intelligence, Mathematics, Quantum Mechanics, Geopolitics, Evolutionary Biology, dan 13 judul bagian 2 dari daftar @shipranotes (kartunya belum tersedia).

---

# KONTEN SESI

Format tiap sesi sama. Tanda `::` memisahkan sisi depan dan belakang kartu.

---

## SESI 01: How to Learn Faster

**Tahap:** 0 Cara belajar | **Sumber:** laporan "How to Learn Faster: What Brain Science Says" oleh @sauryalogs (4 halaman, Des 2026), yang merangkum lima studi dan satu ulasan ahli. Studi asli dikutip lewat laporan itu; belum dibuka langsung.

### Tujuan
Memahami lima temuan penelitian tentang cara belajar yang bertahan lama, dan mengubahnya menjadi satu rutinitas yang bisa dicoba.

### Teori

**1. Otak berubah karena latihan panjang (Maguire dkk., 2000, PNAS).**
Belajar bukan sekadar soal usaha, tetapi juga proses fisik. Eleanor Maguire dan rekan di University College London meneliti sopir taksi berlisensi London, yang bertahun-tahun menghafal tata kota. Mereka memindai 16 sopir dan membandingkannya dengan 50 pria kontrol yang bukan sopir taksi. Dua metode dipakai: voxel-based morphometry pada seluruh 50 kontrol, dan penghitungan piksel citra hippocampus pada 16 sopir dibandingkan 16 kontrol seusia. Hippocampus adalah area otak yang terkait memori dan navigasi.
Hasilnya: bagian **posterior** hippocampus lebih besar pada sopir, sedangkan bagian **anterior** lebih besar pada kontrol. Volume hippocampus total tidak berbeda signifikan. Makin lama seseorang menjadi sopir, makin besar posterior kanannya (r = 0,6 menurut voxel-based; r = 0,5 menurut penghitungan piksel, yang tidak mencapai ambang P < 0,05 yang lazim). Satu sopir dengan pengalaman 42 tahun diperlakukan sebagai pencilan dan tidak diikutkan.
Ini perbandingan kelompok, bukan eksperimen. Ia menunjukkan bahwa latihan intens bertahun-tahun berjalan beriringan dengan struktur otak yang berbeda. Ia tidak menunjukkan seberapa cepat perubahan terjadi, tidak menyingkirkan kemungkinan sebagian orang memang sudah berbeda sebelum menjadi sopir, dan tidak berarti setiap keterampilan mengubah otak dengan cara yang sama.

**2. Menguji diri mengalahkan membaca ulang (Roediger & Karpicke, 2006, Psychological Science).**
Kebiasaan belajar paling umum adalah membaca materi lagi. Henry Roediger dan Jeffrey Karpicke (Washington University, St. Louis) mengujinya langsung. Mahasiswa berusia 18 sampai 24 belajar satu bacaan prosa sekitar lima menit. Sebagian lalu membacanya lagi berulang kali. Yang lain mengerjakan satu atau tiga tes mengingat bebas tanpa umpan balik. Tes akhir dilakukan 5 menit, 2 hari, atau 1 minggu kemudian.
Polanya berbalik seiring waktu. Lima menit kemudian: kelompok baca ulang lebih tinggi (81% lawan 75%). Satu minggu kemudian: kelompok uji diri jauh lebih tinggi (61% lawan 40%). Kelompok baca ulang membaca teksnya sekitar 14 kali, kelompok uji diri sekitar 3,4 kali, dan sisa waktunya dipakai berusaha mengingat.
Membaca ulang terasa efektif karena materinya masih segar. Menguji diri terasa lebih sulit, tetapi itulah yang bertahan.

**3. Beri jeda antar sesi belajar (Cepeda dkk., 2006 dan 2008).**
Belajar berjeda berarti membagi waktu belajar menjadi sesi yang dipisahkan jarak. Tinjauan Nicholas Cepeda dkk. (Psychological Bulletin, 2006) menggabungkan 184 artikel, 317 eksperimen, dan 839 penilaian: makin lama sesuatu perlu diingat, makin lama jeda terbaiknya. Studi lanjutan (Psychological Science, 2008) melibatkan 1.350 orang, dengan jeda sampai 3,5 bulan dan tes akhir sampai setahun kemudian.
Jeda terbaik sebagai **bagian dari waktu tunggu** mengecil ketika waktu tunggu membesar: sekitar 20 sampai 40% untuk tes seminggu lagi (kira-kira 1,4 sampai 2,8 hari), dan sekitar 5 sampai 10% untuk tes setahun lagi (kira-kira 18 sampai 37 hari). Kinerja naik dulu lalu turun pelan bila jeda terlalu panjang. Mengebut (cramming) bisa berhasil untuk tes besok, tetapi untuk pengetahuan yang ingin disimpan, beberapa sesi pendek yang tersebar beberapa hari atau minggu lebih baik daripada satu sesi panjang.
Catatan: kebanyakan eksperimen memakai materi verbal (daftar kata, fakta), jadi jeda tepat untuk olahraga, musik, atau pemecahan masalah bisa berbeda.

**4. Tidur sebelum belajar (Yoo dkk., 2007, Nature Neuroscience).**
Peneliti dari Harvard Medical School, Beth Israel Deaconess, dan Brigham and Women's membuat sukarelawan mahasiswa terjaga 35 jam, lalu menunjukkan serangkaian gambar. Setelah tidur pulih, mereka diuji dua hari kemudian. Kelompok kurang tidur mengingat sekitar 19% gambar lebih sedikit. Pemindaian fMRI menunjukkan aktivitas hippocampus yang jauh lebih rendah saat mereka memasukkan gambar ke memori, sesuai peran area itu dalam pembentukan ingatan baru.
Terjaga 35 jam itu ekstrem dan dilakukan di laboratorium. Angka 19% tidak boleh diterapkan pada satu malam yang kurang tidur. Pesan yang aman: lindungi tidur malam sebelum waktu belajar atau tampil.

**5. Teknik mana yang bertahan (Dunlosky dkk., 2013, Psychological Science in the Public Interest).**
John Dunlosky, Katherine Rawson, Elizabeth Marsh, Mitchell Nathan, dan Daniel Willingham meninjau sepuluh teknik belajar yang umum dan menilai seberapa luas manfaatnya. Hanya dua yang mendapat peringkat tertinggi, lima mendapat peringkat terendah.

| Peringkat | Teknik | Artinya |
|---|---|---|
| Tinggi | Practice testing | Menguji diri: kartu hafalan, soal latihan |
| Tinggi | Distributed practice | Belajar tersebar dari waktu ke waktu |
| Sedang | Elaborative interrogation | Menjelaskan mengapa suatu fakta benar |
| Sedang | Self-explanation | Menjelaskan bagaimana ide baru terhubung dengan yang sudah diketahui |
| Sedang | Interleaved practice | Mencampur jenis soal dalam satu sesi |
| Rendah | Summarization | Menulis ringkasan ide utama |
| Rendah | Highlighting | Menandai teks sambil membaca |
| Rendah | Keyword mnemonics | Menghubungkan kata dengan kata kunci dan gambar |
| Rendah | Imagery for text | Membentuk gambaran mental dari teks |
| Rendah | Re-reading | Membaca ulang teks setelah bacaan pertama |

Peringkat rendah tidak berarti tidak pernah berguna. Satu kali baca ulang setelah jeda membantu lebih banyak daripada membaca ulang berulang kali; gambaran mental membantu terutama untuk mengingat sederhana. Peringkat menggambarkan seberapa andal sebuah teknik membantu berbagai pelajar dan materi. Highlight dan baca ulang terasa produktif, tetapi buktinya lebih lemah daripada menguji diri dan belajar berjeda.

**6. Rutinitas yang disusun dari bukti (usulan, bukan program yang teruji).**
1. Belajar, lalu tutup bukunya. Tulis apa yang kamu ingat sebelum melihat lagi.
2. Periksa yang terlewat. Uji dirimu lagi nanti, jangan membaca ulang.
3. Beri jeda antar ulasan. Untuk tes seminggu lagi, ulas setelah beberapa hari. Untuk ingatan setahun, ulas setelah sekitar sebulan.
4. Ganti highlight dengan pertanyaan. Ubah tiap halaman jadi pertanyaan yang bisa dijawab tanpa melihat, dan campur jenis soal bila bisa.
5. Lindungi tidur sebelum hari belajar atau ujian besar.
6. Bersabar. Sopir taksi berlatih bertahun-tahun, jadi perubahan terjadi bertahap.

### Angka dan fakta kunci
- Maguire 2000: 16 sopir taksi vs 50 kontrol; r = 0,6 (voxel-based) dan r = 0,5 (piksel) untuk posterior kanan; satu pencilan 42 tahun.
- Roediger & Karpicke 2006: 5 menit, baca ulang 81% vs uji 75%. 1 minggu, baca ulang 40% vs uji 61%. Baca ulang sekitar 14 kali vs sekitar 3,4 kali.
- Cepeda 2006: 184 artikel, 317 eksperimen, 839 penilaian. Cepeda 2008: 1.350 orang.
- Jeda terbaik: tes 1 minggu, sekitar 20 sampai 40% dari waktu tunggu (1,4 sampai 2,8 hari); tes 1 tahun, sekitar 5 sampai 10% (18 sampai 37 hari).
- Yoo 2007: terjaga 35 jam, sekitar 19% lebih sedikit gambar teringat.
- Dunlosky 2013: 10 teknik; 2 tinggi, 3 sedang, 5 rendah.

### Poin kunci
1. Latihan panjang berjalan beriringan dengan perbedaan struktur otak (studi sopir taksi), tetapi itu perbandingan kelompok, tidak membuktikan sebab-akibat.
2. Membaca ulang unggul jangka pendek (5 menit) tetapi kalah jauh setelah satu minggu dibanding menguji diri (61% vs 40%).
3. Membaca ulang terasa efektif karena materi masih segar.
4. Makin lama sesuatu perlu diingat, makin lama jeda terbaik antar sesi; tetapi sebagai persentase waktu tunggu, jeda terbaik mengecil.
5. Untuk tes seminggu lagi, jeda terbaik sekitar 1,4 sampai 2,8 hari; untuk setahun, sekitar 18 sampai 37 hari.
6. Kurang tidur 35 jam menurunkan ingatan sekitar 19% dan aktivitas hippocampus, tetapi itu kondisi ekstrem.
7. Practice testing dan distributed practice adalah dua teknik berperingkat tertinggi.
8. Highlight, baca ulang, dan rangkuman berperingkat rendah.
9. Rutinitas enam langkah adalah usulan, bukan program yang teruji.
10. Sebagian besar bukti berasal dari studi laboratorium dengan mahasiswa dan materi verbal.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan dengan kata-katamu mengapa menguji diri lebih baik daripada membaca ulang untuk ingatan jangka panjang, sebutkan dua angka dari studi yang mendukungnya, lalu tuliskan rutinitas belajarmu minggu ini dengan jeda ulasan."

### Kuis
**K1.** Satu minggu setelah belajar, kelompok mana yang mengingat lebih banyak dalam studi Roediger & Karpicke 2006?
- A. Kelompok yang membaca ulang berkali-kali
- B. Kelompok yang menguji diri
- C. Keduanya sama
- D. Tidak ada yang mengingat
- **Jawaban: B.** Penguji diri mengingat sekitar 61% dibanding 40% pada kelompok baca ulang, walaupun membaca teksnya jauh lebih sedikit.

**K2.** Lima menit setelah belajar, kelompok baca ulang justru unggul (81% vs 75%). Apa pelajaran terbaiknya?
- A. Membaca ulang selalu lebih baik
- B. Terasa efektif karena materinya masih segar, padahal tidak bertahan
- C. Hasil itu pasti keliru
- D. Menguji diri tidak berguna
- **Jawaban: B.** Keunggulan sesaat itu menjelaskan mengapa membaca ulang terasa produktif, sementara yang bertahan adalah yang sulit diingat.

**K3.** Kamu punya tes dalam seminggu. Berdasarkan Cepeda 2008, kapan jeda ulasan yang paling masuk akal?
- A. Satu jam kemudian
- B. Sekitar 1,4 sampai 2,8 hari kemudian
- C. Sekitar 18 sampai 37 hari kemudian
- D. Tepat di hari tes
- **Jawaban: B.** Untuk jeda tes seminggu, jeda terbaik sekitar 20 sampai 40% dari waktu tunggu. Pilihan C berlaku untuk tes setahun lagi.

**K4.** Studi sopir taksi London paling tepat disimpulkan sebagai?
- A. Membuktikan bahwa latihan membuat hippocampus tumbuh cepat
- B. Perbandingan kelompok yang menunjukkan hubungan, tidak membuktikan sebab-akibat atau kecepatan perubahan
- C. Membuktikan semua keterampilan mengubah otak sama
- D. Membuktikan volume hippocampus total lebih besar pada sopir
- **Jawaban: B.** Volume total tidak berbeda signifikan; yang berbeda adalah bagian posterior dan anterior.

**K5.** Seorang mahasiswa menandai satu bab dengan stabilo lalu membacanya lagi semalam sebelum ujian. Perubahan mana yang paling sesuai dengan temuan di atas?
- A. Menandai lebih banyak
- B. Menutup buku, menulis yang diingat, mengubah tanda menjadi pertanyaan, dan menyebar ulasan beberapa hari
- C. Membaca ulang tiga kali lagi
- D. Begadang agar sempat membaca semuanya
- **Jawaban: B.** Itu menggabungkan menguji diri dan belajar berjeda, dua teknik berperingkat tertinggi. Begadang merugikan karena tidur ikut melindungi ingatan.

**K6.** Mengapa angka 19% dari studi kurang tidur tidak boleh dipakai untuk menilai satu malam kurang tidur biasa?
- A. Karena studinya tidak memakai manusia
- B. Karena terjaga 35 jam di laboratorium adalah kondisi ekstrem dan sampelnya mahasiswa
- C. Karena angkanya salah
- D. Karena tidur tidak mempengaruhi ingatan
- **Jawaban: B.** Kesimpulan yang aman hanya bahwa tidur sebelum belajar atau tampil perlu dilindungi.

### Kartu
- `s01-c01` | Mengapa membaca ulang terasa efektif padahal lemah jangka panjang? :: Karena materinya masih segar; pada tes 5 menit baca ulang unggul (81% vs 75%), tetapi seminggu kemudian kalah (40% vs 61%).
- `s01-c02` | Dua teknik belajar berperingkat tertinggi (Dunlosky 2013)? :: Practice testing (uji diri) dan distributed practice (belajar berjeda).
- `s01-c03` | Lima teknik berperingkat rendah? :: Merangkum, highlight, keyword mnemonics, imagery untuk teks, membaca ulang.
- `s01-c04` | Jeda terbaik untuk tes seminggu lagi (Cepeda 2008)? :: Sekitar 20 sampai 40% dari waktu tunggu, kira-kira 1,4 sampai 2,8 hari.
- `s01-c05` | Jeda terbaik untuk tes setahun lagi? :: Sekitar 5 sampai 10% dari waktu tunggu, kira-kira 18 sampai 37 hari.
- `s01-c06` | Apa temuan studi sopir taksi London dan apa batasnya? :: Posterior hippocampus lebih besar pada sopir dan terkait lama bekerja (r = 0,6), tetapi perbandingan kelompok tidak membuktikan sebab-akibat dan volume total tidak berbeda.
- `s01-c07` | Temuan studi kurang tidur 35 jam (Yoo 2007)? :: Sekitar 19% gambar lebih sedikit teringat dan aktivitas hippocampus lebih rendah; kondisi ekstrem, jangan dipakai untuk satu malam kurang tidur biasa.
- `s01-c08` | Enam langkah rutinitas yang diusulkan? :: Belajar lalu tutup buku dan tulis ingatan; cek yang terlewat; beri jeda ulasan; ubah highlight jadi pertanyaan; lindungi tidur; bersabar.

### Latihan terapan
1. Pilih satu materi yang sedang kamu pelajari sekarang. Tulis jadwal ulasannya pada hari ke-1, ke-3, dan ke-7 dengan tanggal sungguhan.
2. Teknik apa yang paling sering kamu pakai saat belajar (membaca ulang, menandai, merangkum)? Dengan apa kamu menggantinya minggu ini?

### Simulator
Tidak ada. (Latihan terapan memakai halaman Ulasan.)

### Batasan dan catatan
Sebagian besar bukti berasal dari studi laboratorium dengan mahasiswa atau sukarelawan kecil, sering dengan materi verbal. Studi taksi tidak membuktikan sebab-akibat. Studi tidur memakai kondisi ekstrem. Peringkat 2013 adalah penilaian ahli berdasarkan penelitian saat itu. Rutinitas enam langkah adalah usulan, bukan program teruji.

---

## SESI 02: Metacognition dan Neuroplasticity

**Tahap:** 0 Cara belajar | **Sumber:** kartu 07 (Metacognition) dan 08 (Neuroplasticity) dari daftar 33 bidang @shipranotes. Bagian bertanda **[contoh tambahan]** berasal dari penyusun file ini.

### Tujuan
Memakai kesadaran atas cara berpikir untuk menyesuaikan metode belajar, dan memahami bahwa pengulangan membentuk kemampuan, baik yang baik maupun yang buruk.

### Teori

**Metacognition: berpikir tentang caramu berpikir.**
Ide inti: mengetahui bagaimana kamu belajar, di mana kamu macet, dan kapan kamu mungkin salah membuatmu memperbaiki diri lebih cepat. Tiga pelajaran dari kartu:
1. **Cek pemahamanmu.** Uji dirimu, jangan berasumsi sudah paham. (Sambungan langsung ke SESI 01: menguji diri membongkar ilusi paham.)
2. **Perhatikan cara kamu berpikir.** Amati jalan pintas, suasana hati, dan titik buta saat itu terjadi.
3. **Sesuaikan metodemu.** Kalau strategi tidak jalan, ganti strateginya, jangan hanya berusaha lebih keras.
Buku rujukan di kartu: *Make It Stick* (Brown, Roediger & McDaniel), *Learning How to Learn* (Oakley & Sejnowski), *Thinking, Fast and Slow* (Kahneman). Studi pendamping: Kruger & Dunning (1999), "Unskilled and Unaware of It" (dibahas lebih rinci di SESI 04).
**[contoh tambahan]** Dua gerakan metakognitif yang berguna: *memantau* ("seberapa yakin saya, dan apa buktinya?") dan *mengendalikan* ("kalau cara ini gagal tiga kali, apa yang saya ganti?"). Untuk pekerjaan risiko: sebelum menilai suatu risiko, tulis dulu seberapa yakin kamu, lalu bandingkan dengan data setelahnya.

**Neuroplasticity: otak terus berubah.**
Ide inti: otakmu berubah sepanjang hidup; apa yang kamu ulang terus-menerus menjadi lebih mudah dan lebih kuat, sehingga kebiasaan harianmu ikut membentuk siapa dirimu. Tiga pelajaran:
1. **Ulangi yang ingin kamu kuasai.** Keterampilan dibangun lewat pengulangan, bahkan dalam jumlah kecil.
2. **Pilih kebiasaan dengan sengaja.** Kebiasaan buruk menguat dengan cara yang sama seperti yang baik, jadi perhatikan apa yang kamu ulang tanpa berpikir.
3. **Teruslah belajar di usia berapa pun.** Belajar melambat seiring usia, tetapi tidak berhenti.
Buku rujukan: *The Brain That Changes Itself* (Doidge), *Livewired* (Eagleman), *Atomic Habits* (Clear). Studi pendamping di kartu: Maguire dkk. (2000), sopir taksi London, sama dengan SESI 01.

### Angka dan fakta kunci
Tidak ada angka baru. Rujuk studi Maguire 2000 di SESI 01 untuk batasannya (perbandingan kelompok).

### Poin kunci
1. Metacognition = memantau dan menyesuaikan cara berpikir sendiri.
2. Ilusi paham dibongkar dengan menguji diri, bukan merasa sudah tahu.
3. Bila strategi tidak jalan, ganti metode, jangan sekadar menambah usaha.
4. Neuroplasticity: yang diulang menjadi lebih mudah, termasuk kebiasaan buruk.
5. Belajar tetap mungkin di usia berapa pun, hanya lebih lambat.
6. Dua konsep ini saling menopang: kamu memilih apa yang diulang dengan bantuan metakognisi.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan hubungan antara metacognition dan neuroplasticity dalam satu paragraf, lalu beri satu contoh pada kebiasaan belajarmu sendiri (satu kebiasaan yang kamu ingin kuatkan, satu yang kamu ingin hentikan)."

### Kuis
**K1.** Kamu sudah membaca bab tiga kali dan merasa paham. Gerakan metakognitif terbaik?
- A. Membacanya sekali lagi
- B. Menutup bab dan menjelaskan isinya dari ingatan untuk mengecek pemahaman
- C. Percaya perasaan paham itu
- D. Pindah ke bab berikutnya
- **Jawaban: B.** Menguji diri memisahkan "terasa paham" dari "benar-benar bisa".

**K2.** Strategi belajarmu tidak membawa kemajuan selama tiga minggu. Menurut kartu metacognition?
- A. Tambah jam belajar
- B. Ganti metodenya
- C. Berhenti
- D. Tunggu motivasi
- **Jawaban: B.** Pesan kartu: kalau strategi tidak jalan, ubah strateginya, bukan sekadar berusaha lebih keras.

**K3.** Kebiasaan scroll sebelum tidur dilakukan tiap malam. Dari sudut neuroplasticity?
- A. Tidak berpengaruh
- B. Pengulangan membuatnya lebih mudah dan kuat, sama seperti kebiasaan baik
- C. Otak dewasa tidak berubah
- D. Hanya kebiasaan baik yang menguat
- **Jawaban: B.** Kartu menyebut kebiasaan buruk menguat dengan cara yang sama.

**K4.** Pernyataan mana yang sesuai kartu neuroplasticity tentang usia?
- A. Belajar berhenti setelah dewasa
- B. Belajar melambat tetapi tidak berhenti
- C. Hanya anak-anak bisa membentuk keterampilan
- D. Usia tidak berpengaruh sama sekali
- **Jawaban: B.**

### Kartu
- `s02-c01` | Definisi metacognition? :: Berpikir tentang caramu berpikir: tahu cara kamu belajar, di mana macet, kapan mungkin salah.
- `s02-c02` | Tiga pelajaran metacognition? :: Cek pemahaman (uji diri), perhatikan cara berpikir (jalan pintas, suasana hati, titik buta), sesuaikan metode.
- `s02-c03` | Definisi neuroplasticity versi kartu? :: Otak terus berubah sepanjang hidup; yang diulang menjadi lebih mudah dan kuat, sehingga kebiasaan membentuk siapa dirimu.
- `s02-c04` | Tiga pelajaran neuroplasticity? :: Ulangi yang ingin dikuasai; pilih kebiasaan dengan sengaja; teruslah belajar di usia berapa pun.
- `s02-c05` | Kebiasaan buruk dan neuroplasticity? :: Kebiasaan buruk menguat dengan cara yang sama seperti kebiasaan baik.
- `s02-c06` | Jika strategi tidak berhasil? :: Ganti strateginya, bukan sekadar berusaha lebih keras.

### Latihan terapan
1. Sebutkan satu kebiasaan yang sedang kamu ulang tiap hari tanpa dipikirkan. Apakah itu mendukung tujuanmu? Jika tidak, apa penggantinya yang bisa kamu ulang lima menit sehari?
2. Dalam satu pekerjaan atau belajar minggu ini, kapan kamu merasa "sudah paham" tetapi belum teruji? Bagaimana kamu mengujinya?

### Simulator
Tidak ada.

### Batasan dan catatan
Dua kartu ini merangkum gagasan umum. Klaim tentang usia dan kecepatan perubahan otak tidak boleh dibaca sebagai angka pasti. Studi sopir taksi adalah perbandingan kelompok (lihat SESI 01).

---

## SESI 03: First Principles

**Tahap:** 1 Berpikir jernih | **Sumber:** kartu 03 dari daftar @shipranotes. Asal istilah di kartu: Aristoteles, *Posterior Analytics* (sekitar 350 SM).

### Tujuan
Memecah masalah sampai ke hal yang pasti benar, lalu membangun jawaban dari sana, bukan meniru yang dilakukan kebanyakan orang.

### Teori

**Ide inti.** Pecah masalah ke apa yang *pasti* benar, lalu bangun jawabanmu dari sana, alih-alih menyalin yang semua orang lakukan.

**Tiga pelajaran dari kartu:**
1. **Pertanyakan setiap asumsi.** Terus tanya mengapa sesuatu dikerjakan dengan cara tertentu sampai kamu menemukan fakta.
2. **Pisahkan fakta dari kebiasaan.** Bedakan yang benar-benar benar dari yang sekadar tradisi atau konvensi.
3. **Bangun ulang dari dasar.** Gabungkan bagian yang benar menjadi solusi segar milikmu.

Buku rujukan di kartu: *Super Thinking* (Weinberg & McCann), *Zero to One* (Peter Thiel), *How to Solve It* (George Pólya).

**[contoh tambahan] Cara praktis tiga kolom.** Tulis masalahmu, lalu daftarkan semua "yang saya anggap benar" dalam tiga kolom: *Fakta* (bisa dibuktikan), *Kebiasaan atau konvensi* (selalu begitu), *Kepercayaan atau dugaan* (belum diuji). Bangun jawaban hanya dari kolom pertama, lalu uji kolom lainnya satu per satu.

**[contoh tambahan] Contoh risiko.** Pertanyaan "Mengapa kontrol ini wajib dilakukan setiap bulan?" Jika jawabannya hanya "memang sudah dari dulu", itu kebiasaan. Jika jawabannya "karena risiko X berubah dalam hitungan minggu dan dampaknya Y", itu dasar.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Mulai dari yang pasti benar, bukan dari kebiasaan umum.
2. Terus bertanya "mengapa" sampai tiba pada fakta.
3. Pisahkan fakta dari konvensi.
4. Gabungkan fakta menjadi solusi sendiri.
5. Istilahnya berasal dari Aristoteles (sekitar 350 SM).

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan tiga langkah first principles dengan contoh dari pekerjaanmu (satu asumsi yang selama ini kamu terima tanpa dipertanyakan, dan bagaimana kamu mengujinya)."

### Kuis
**K1.** Tim selalu membuat laporan risiko 40 halaman tiap bulan "karena begitu dari dulu". Langkah first principles pertama?
- A. Menambah halaman
- B. Bertanya mengapa laporan itu dibuat dan siapa yang memakainya
- C. Menyalin format perusahaan lain
- D. Mengurangi halaman separuhnya
- **Jawaban: B.** Mulai dengan mempertanyakan asumsi sampai ke fakta tentang kebutuhan sebenarnya.

**K2.** Mana contoh kebiasaan (bukan fakta)?
- A. "Air mendidih pada 100 °C di permukaan laut"
- B. "Kami selalu rapat hari Senin pagi"
- C. "Biaya server kita Rp X per bulan (dari tagihan)"
- D. "Deadline kontrak jatuh pada 31 Januari (dari dokumen)"
- **Jawaban: B.** Itu konvensi yang bisa dipertanyakan, tidak otomatis benar.

**K3.** Apa yang dilakukan pada langkah "bangun ulang dari dasar"?
- A. Menyalin solusi yang paling populer
- B. Menggabungkan bagian yang terbukti benar menjadi solusi baru
- C. Menunggu orang lain memutuskan
- D. Menghapus semua asumsi lalu berhenti
- **Jawaban: B.**

### Kartu
- `s03-c01` | Ide inti first principles? :: Pecah masalah ke apa yang pasti benar lalu bangun jawaban dari sana, bukan menyalin kebanyakan orang.
- `s03-c02` | Tiga langkahnya? :: Pertanyakan asumsi; pisahkan fakta dari kebiasaan; bangun ulang dari dasar.
- `s03-c03` | Asal istilah? :: Aristoteles, Posterior Analytics, sekitar 350 SM.
- `s03-c04` | Cara praktis tiga kolom? :: Fakta, kebiasaan atau konvensi, kepercayaan atau dugaan; bangun hanya dari fakta, uji sisanya.

### Latihan terapan
1. Pilih satu keputusan atau rutinitas kerja yang kamu lakukan "karena sudah begitu". Tulis tiga kolom (fakta, kebiasaan, dugaan) untuk itu.
2. Bagian mana dari rencana kariermu yang berasal dari tradisi atau ekspektasi orang lain, bukan dari fakta yang kamu uji?

### Simulator
Tidak ada.

### Batasan dan catatan
Berpikir dari prinsip dasar mahal dan lambat. Pakai untuk keputusan berdampak besar atau tidak jelas, bukan untuk setiap hal kecil. Pengalaman orang lain tetap berguna sebagai bukti; yang ditolak adalah menerimanya tanpa uji.

---

## SESI 04: Bias saat memutuskan

**Tahap:** 1 Berpikir jernih | **Sumber:** kartu @ML_Philosophy "Hidden Mind" 01 (Dunning-Kruger), 02 (Confirmation Bias), 05 (Anchoring), 06 (Sunk Cost), 17 (Planning Fallacy). Contoh bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Mengenali lima bias yang paling merusak keputusan, beserta satu penangkal praktis untuk masing-masing.

### Teori

**1. Dunning-Kruger (Kruger & Dunning, 1999; kritik: Gignac & Zajenkowski, 2020).**
Pada tes logika, tata bahasa, dan humor, mereka yang skornya paling rendah menilai diri jauh di atas hasil sebenarnya. Menilai keterampilan itu sendiri butuh keterampilan. Penelitian lanjutan mengatakan sebagian pola ini adalah artefak statistik, jadi perlakukan sebagai kecenderungan, bukan hukum.
Penangkal: (1) minta umpan balik dari orang yang paham bidangnya, karena rasa "bagus" milikmu adalah penunjuk lemah di awal; (2) ukur, jangan menebak, pakai tes atau hasil yang bisa dicek; (3) jadilah pemula lebih lama, karena percaya diri di awal itu wajar dan masih banyak yang belum kamu lihat.

**2. Confirmation Bias (Wason, 1960; tinjauan Nickerson, 1998).**
Kita mencari fakta yang cocok dengan keyakinan dan mudah mengabaikan yang tidak. Pada teka-teki klasik Wason, kebanyakan orang menguji tebakan yang hanya bisa membenarkan ide mereka, bukan yang bisa menjatuhkannya. **[contoh tambahan]** Pada tugas 2-4-6, orang menebak aturan "naik dua" lalu menguji 8-10-12 yang selalu "benar", padahal aturan sebenarnya lebih longgar.
Penangkal: (1) coba buktikan dirimu salah: tanya "apa yang akan mengubah pikiranku?" lalu cari itu; (2) baca kasus lawan yang terbaik, versi terkuat dari pihak seberang, ditulis oleh orang yang meyakininya; (3) perlambat saat menyimpulkan hal yang kamu inginkan benar: makin kamu ingin sesuatu benar, makin teliti kamu harus mengecek.

**3. Anchoring (Tversky & Kahneman, 1974, Science).**
Angka pertama yang kita lihat menarik semua tebakan berikutnya, bahkan angka acak. Pada studi klasik, orang yang melihat angka acak tinggi memberi estimasi lebih tinggi daripada yang melihat angka rendah.
Penangkal: (1) sebutkan angka pertama sendiri dalam negosiasi: yang menaruh angka pertama sering menentukan rentang; (2) tentukan nilai versimu sebelum melihat harga: putuskan dulu barang itu layak berapa bagimu; (3) abaikan harga "dulu": harga coret yang lebih tinggi adalah jangkar; nilai manfaatnya, bukan diskonnya.

**4. Sunk Cost (Arkes & Blumer, 1985).**
Kita terus melanjutkan karena sudah mengeluarkan banyak, walau masa depan terlihat lebih buruk. Pada studi lapangan, orang yang membayar penuh tiket musim teater menghadiri lebih banyak pertunjukan di awal musim daripada yang mendapat diskon.
Penangkal: (1) tanya "apakah saya akan memulai ini hari ini?": bila tidak, waktu atau uang yang sudah keluar bukan alasan lanjut; (2) hitung hanya yang di depan: bandingkan untung dan rugi dari titik sekarang, karena yang lalu hilang entah lanjut atau tidak; (3) pasang aturan berhenti sejak awal: tentukan anggaran, tanggal, atau titik tinjau sebelum mulai.

**5. Planning Fallacy (Buehler, Griffin & Ross, 1994; istilah dari Kahneman & Tversky, 1979).**
Kita meremehkan lama tugas kita sendiri, bahkan ketika tugas serupa pernah molor. Mahasiswa yang diminta memperkirakan kapan proyeknya selesai, rata-rata selesai lebih lama dari prediksinya.
Penangkal: (1) pakai data lalu: lihat berapa lama tugas serupa dulu, dan rencanakan dari situ; (2) tambah penyangga waktu: rencana jarang berjalan mulus; (3) pecah tugas besar menjadi langkah kecil: itu memperlihatkan pekerjaan yang tak terlihat.

### Angka dan fakta kunci
Tidak ada angka kunci selain tahun dan nama studi di atas. Dunning-Kruger: pola sebagian adalah artefak statistik (kritik 2020).

### Poin kunci
1. Dunning-Kruger: penilaian diri yang buruk pada yang berkemampuan rendah; sebagian artefak statistik; penangkal: umpan balik luar, ukuran, tetap pemula.
2. Confirmation bias: menguji hanya yang membenarkan; penangkal: coba buktikan diri salah, baca kasus lawan terbaik, perlambat pada kesimpulan favorit.
3. Anchoring: angka pertama menarik estimasi; penangkal: sebut angka pertama sendiri, tentukan nilai dulu, abaikan harga "dulu".
4. Sunk cost: lanjut karena sudah keluar; penangkal: "apakah saya mulai hari ini?", hitung hanya ke depan, pasang aturan berhenti.
5. Planning fallacy: meremehkan waktu tugas sendiri; penangkal: data lalu, penyangga, pecah langkah.

### Pertanyaan tulis ulang
"Tanpa melihat teori: untuk setiap dari lima bias (Dunning-Kruger, confirmation, anchoring, sunk cost, planning fallacy) tulis satu kalimat definisi dan satu penangkal. Lalu sebutkan bias mana yang paling sering kamu lakukan dan buktinya."

### Kuis
**K1.** Kamu sudah enam bulan mengerjakan proyek yang kini jelas tidak menjanjikan, tetapi merasa "sayang kalau berhenti". Bias dan langkah terbaik?
- A. Anchoring; tambah anggaran
- B. Sunk cost; tanya "apakah saya akan memulainya hari ini?" dan hitung hanya yang ke depan
- C. Planning fallacy; perpanjang jadwal
- D. Halo effect; minta pendapat teman
- **Jawaban: B.**

**K2.** Penjual membuka dengan harga Rp 10 juta, lalu kamu menawar Rp 7 juta untuk barang yang sebenarnya kamu nilai Rp 4 juta. Bias dan penangkal?
- A. Anchoring; tentukan nilai versimu sendiri dulu sebelum melihat harga
- B. Confirmation; cari pendapat lawan
- C. Dunning-Kruger; tambah latihan
- D. Sunk cost; teruskan
- **Jawaban: A.**

**K3.** Kamu yakin strategimu benar, lalu hanya mencari artikel yang mendukungnya. Langkah paling tepat?
- A. Cari lebih banyak artikel pendukung
- B. Tanya "apa yang akan mengubah pikiran saya?" dan cari bukti itu, termasuk kasus lawan terbaik
- C. Abaikan semua artikel
- D. Minta rekan yang setuju saja
- **Jawaban: B.**

**K4.** Estimasimu untuk laporan 3 hari, padahal tiga laporan serupa dulu masing-masing memakan 6 hari. Langkah paling tepat?
- A. Percaya estimasi 3 hari
- B. Pakai data lalu (sekitar 6 hari), tambah penyangga, dan pecah langkahnya
- C. Menyalahkan tim
- D. Kerjakan lebih cepat tanpa mengubah rencana
- **Jawaban: B.** Itu penangkal planning fallacy.

**K5.** Mengapa Dunning-Kruger tidak boleh dianggap hukum pasti?
- A. Karena tidak pernah diteliti
- B. Penelitian lanjutan menunjukkan sebagian pola adalah artefak statistik, jadi kecenderungan, bukan hukum
- C. Karena hanya berlaku pada orang cerdas
- D. Karena hanya terjadi di Amerika
- **Jawaban: B.**

### Kartu
- `s04-c01` | Dunning-Kruger dalam satu kalimat? :: Penilai paling lemah pada tes menilai diri jauh di atas hasil nyata; sebagian pola adalah artefak statistik, jadi kecenderungan bukan hukum.
- `s04-c02` | Tiga penangkal Dunning-Kruger? :: Minta umpan balik luar, ukur bukan menebak, jadi pemula lebih lama.
- `s04-c03` | Confirmation bias dan tiga penangkalnya? :: Mencari yang membenarkan; coba buktikan diri salah, baca kasus lawan terbaik, perlambat pada kesimpulan favorit.
- `s04-c04` | Anchoring dan tiga penangkalnya? :: Angka pertama menarik estimasi; sebut angka pertama sendiri, tentukan nilai dulu, abaikan harga "dulu".
- `s04-c05` | Sunk cost dan tiga penangkalnya? :: Lanjut karena sudah keluar; tanya "mulai hari ini?", hitung hanya ke depan, pasang aturan berhenti.
- `s04-c06` | Studi sunk cost Arkes & Blumer 1985? :: Pemegang tiket musim teater berharga penuh lebih sering hadir di awal musim daripada yang mendapat diskon.
- `s04-c07` | Planning fallacy dan tiga penangkalnya? :: Meremehkan waktu tugas sendiri; pakai data lalu, tambah penyangga, pecah jadi langkah kecil.
- `s04-c08` | Pertanyaan pamungkas melawan confirmation bias? :: "Apa yang akan mengubah pikiranku?"

### Latihan terapan
1. Pilih satu proyek, pekerjaan, atau komitmen yang sedang kamu jalani. Jawab: "Kalau saya mulai dari nol hari ini, apakah saya masuk?" Apa yang berubah sejak awal?
2. Ambil satu estimasi waktu yang kamu buat minggu ini. Bandingkan dengan lamanya tugas serupa terakhir kali, lalu revisi dan tambahkan penyangga.
3. Tulis satu keyakinan yang kamu pegang dalam pekerjaan, lalu tulis bukti apa yang akan membuatmu mengubahnya.

### Simulator
SIM-12 (Log Prediksi) untuk melatih estimasi dan kalibrasi.

### Batasan dan catatan
Mengetahui bias tidak menghilangkannya; ia hanya membantumu menangkapnya. Bias bisa dipakai menuduh orang lain; pakai untuk memeriksa dirimu dulu.

---

## SESI 05: Bias saat menilai orang

**Tahap:** 1 Berpikir jernih | **Sumber:** kartu @ML_Philosophy 04 (Halo), 11 (Fundamental Attribution Error), 14 (Pratfall), 10 (Barnum), 18 (Curse of Knowledge).

### Tujuan
Mengenali lima kesalahan ketika kita menilai, mempercayai, atau menjelaskan sesuatu kepada orang lain.

### Teori

**1. Halo Effect (Thorndike, 1920; Nisbett & Wilson, 1977).**
Satu sifat baik membuat kita menganggap sifat lain juga baik. Orang yang tampak percaya diri atau menarik dinilai lebih pintar dan baik tanpa bukti. Thorndike menemukannya ketika perwira militer menilai anak buahnya sendiri.
Penangkal: nilai tiap sifat satu per satu (keahlian, kejujuran, keandalan) bukan satu kesan besar; minta bukti: hasil, contoh kerja, referensi, bukan hanya kesan pertama; waspadai kesan pertamamu sendiri, karena orang lain membangun seluruh gambaran tentangmu dari hal pertama yang mereka lihat.

**2. Fundamental Attribution Error (Ross, Amabile & Steinmetz, 1977; Jones & Harris, 1967).**
Kita menjelaskan perilaku orang lain dari siapa mereka, dan perilaku sendiri dari situasi. Pada studi permainan kuis, penanya dinilai lebih berpengetahuan daripada peserta, padahal peran dibagi secara acak.
Penangkal: tanya apa situasinya, pikirkan tekanan, stres, dan aturan yang mereka hadapi sebelum menghakimi; pakai standar yang sama untuk dirimu dan orang lain; ingat bahwa peran menyembunyikan kemampuan, karena aturan dan peran menentukan apa yang sempat diperlihatkan seseorang.

**3. Pratfall Effect (Aronson, Willerman & Floyd, 1966).**
Kesalahan kecil bisa membuat orang yang sangat mampu lebih disukai. Pada studi aslinya, orang yang sangat baik di kuis lalu menumpahkan kopi dinilai lebih menarik, sedangkan orang biasa yang melakukan hal sama dinilai kurang.
Penangkal (atau lebih tepatnya, pemakaian): akui kesalahan dengan cepat, katakan "saya keliru" tanpa dalih, itu membangun kepercayaan; jangan memalsukan kekurangan, efek ini butuh kompetensi nyata dan kesalahan yang dibuat-buat terasa palsu; lepaskan perfeksionisme, orang terhubung dengan yang tampak nyata, bukan yang tanpa cela.

**4. Barnum Effect (Forer, 1949; nama dari Meehl, 1956).**
Orang menerima pernyataan samar sebagai kebenaran pribadi. Dalam demonstrasi kelas Forer, 39 mahasiswa masing-masing menerima deskripsi "pribadi" yang sama dan menilai kecocokannya 4,26 dari 5.
Penangkal: cari yang spesifik, wawasan nyata bisa salah, sedangkan kalimat seperti "kamu kadang meragukan dirimu" cocok untuk siapa saja; tanya apakah akan cocok untuk orang asing juga, bila ya, pernyataan itu tidak memberimu informasi; nikmati kuis, jangan patuhi, horoskop dan kuis kepribadian menyenangkan, tetapi jangan ambil keputusan besar darinya.

**5. Curse of Knowledge (Camerer, Loewenstein & Weber, 1989).**
Setelah tahu sesuatu, sulit membayangkan tidak mengetahuinya. Orang yang lebih berpengetahuan tidak bisa mengabaikan apa yang mereka tahu saat memprediksi apa yang akan dilakukan orang yang kurang tahu.
Penangkal: mulai dari contoh, cerita atau kasus konkret dulu, baru aturan; uji pada pemula, minta orang baru menjelaskan balik dengan kata-katanya sendiri; buang jargon, kata yang kamu pakai tiap hari bisa tak bermakna bagi orang lain.
**[contoh tambahan]** Saat menulis laporan risiko untuk direksi, mulai dari satu skenario nyata sebelum menyebut istilah teknis.

### Angka dan fakta kunci
- Barnum: 39 mahasiswa, nilai kecocokan 4,26 dari 5 (Forer, 1949).

### Poin kunci
1. Halo: satu sifat baik meluas ke sifat lain; nilai tiap sifat sendiri, minta bukti.
2. FAE: orang lain dijelaskan dari karakter, diri sendiri dari situasi; tanya situasi, pakai standar sama.
3. Pratfall: kesalahan kecil orang kompeten meningkatkan kesukaan; akui cepat, jangan palsukan, lepas perfeksionisme.
4. Barnum: pernyataan samar terasa pribadi (4,26/5, 39 mahasiswa); cari yang spesifik, tanya apakah cocok untuk siapa saja.
5. Curse of knowledge: sulit membayangkan tidak tahu; mulai dengan contoh, uji pada pemula, buang jargon.

### Pertanyaan tulis ulang
"Tanpa melihat teori: tulis satu kalimat tentang tiap lima efek dan satu aturan praktis yang akan kamu pakai saat (a) menilai kandidat atau rekan kerja, (b) menjelaskan sesuatu kepada orang baru."

### Kuis
**K1.** Kandidat tampil sangat percaya diri dan rapi, lalu kamu menganggapnya pasti kompeten. Bias dan penangkal?
- A. Halo effect; minta bukti tiap sifat (hasil kerja, referensi)
- B. Barnum effect; baca horoskop
- C. Pratfall; minta ia berbuat salah
- D. Anchoring; tawar gajinya
- **Jawaban: A.**

**K2.** Rekanmu terlambat mengirim laporan, dan kamu menyimpulkan ia malas. Saat kamu sendiri terlambat, itu karena kemacetan. Bias?
- A. Fundamental attribution error
- B. Halo effect
- C. Barnum effect
- D. Mere exposure
- **Jawaban: A.** Kamu menilai orang lain lewat karakter, dirimu lewat situasi.

**K3.** Kamu membaca "Kamu orang yang kuat tetapi kadang meragukan dirimu" dan merasa itu persis tentangmu. Pertanyaan pengecek?
- A. Apakah ini akan cocok untuk orang asing juga?
- B. Siapa yang menulisnya?
- C. Berapa banyak yang membagikannya?
- D. Apakah saya menyukainya?
- **Jawaban: A.**

**K4.** Dalam presentasi ke tim baru, kamu memakai banyak singkatan internal. Efek dan perbaikan?
- A. Curse of knowledge; mulai dari contoh, uji pada pemula, buang jargon
- B. Halo; tambah slide
- C. Pratfall; sengaja salah
- D. FAE; tanyakan situasi
- **Jawaban: A.**

**K5.** Pimpinan kompeten mengaku "saya keliru di angka ini" di depan tim. Menurut pratfall effect, kemungkinan dampaknya?
- A. Dinilai kurang kompeten oleh semua orang
- B. Bisa lebih disukai, asalkan kompetensinya nyata dan kesalahannya tidak dibuat-buat
- C. Tidak berdampak apa pun
- D. Dinilai lebih menarik hanya jika sengaja berbuat salah
- **Jawaban: B.**

### Kartu
- `s05-c01` | Halo effect? :: Satu sifat baik membuat kita menganggap sifat lain juga baik; Thorndike 1920, perwira menilai anak buah.
- `s05-c02` | Tiga penangkal halo? :: Nilai tiap sifat sendiri, minta bukti (hasil, contoh kerja, referensi), waspadai kesan pertamamu.
- `s05-c03` | Fundamental attribution error? :: Perilaku orang lain dijelaskan dari karakter, perilaku sendiri dari situasi; studi kuis: penanya dinilai lebih pintar padahal peran acak.
- `s05-c04` | Tiga penangkal FAE? :: Tanya situasinya, pakai standar sama, ingat peran menyembunyikan kemampuan.
- `s05-c05` | Pratfall effect? :: Kesalahan kecil membuat orang yang sangat mampu lebih disukai; yang biasa-biasa saja tidak; Aronson dkk. 1966, tumpahan kopi.
- `s05-c06` | Tiga aturan pratfall? :: Akui kesalahan cepat, jangan palsukan kekurangan, lepaskan perfeksionisme.
- `s05-c07` | Barnum effect dan angkanya? :: Pernyataan samar diterima sebagai pribadi; 39 mahasiswa menilai kecocokannya 4,26 dari 5 (Forer 1949).
- `s05-c08` | Tes cepat melawan Barnum? :: Tanya apakah pernyataan itu akan cocok untuk orang asing juga.
- `s05-c09` | Curse of knowledge? :: Setelah tahu, sulit membayangkan tidak tahu; Camerer, Loewenstein & Weber 1989.
- `s05-c10` | Tiga penangkal curse of knowledge? :: Mulai dari contoh, uji pada pemula, buang jargon.

### Latihan terapan
1. Ingat satu orang yang kamu nilai buruk atau baik karena satu kesan. Tulis tiga bukti spesifik untuk tiap sifat yang kamu nilai (keahlian, kejujuran, keandalan).
2. Pikirkan satu konflik dengan rekan kerja. Apa tekanan atau aturan situasional yang mungkin mereka hadapi yang belum kamu pertimbangkan?
3. Ambil satu penjelasan teknis yang sering kamu berikan. Tulis ulang dengan contoh pertama dan tanpa jargon.

### Simulator
Tidak ada.

### Batasan dan catatan
Ini kecenderungan umum yang ditemukan di studi tertentu. Jangan memakainya untuk mendiagnosis orang lain atau menebak karakter mereka.

---

## SESI 06: Bias emosi dan motivasi

**Tahap:** 1 Berpikir jernih | **Sumber:** kartu @ML_Philosophy 03 (Cognitive Dissonance), 12 (IKEA), 16 (Negativity Bias), 09 (Peak-End), 15 (Learned Helplessness), 19 (Zeigarnik), 07 (Mere Exposure), 08 (Benjamin Franklin), 13 (Paradox of Choice). Sembilan topik, jadi sesi ini boleh dipecah dua (06a: 03, 12, 16, 09; 06b: 15, 19, 07, 08, 13).

### Tujuan
Memahami cara emosi, kebiasaan, dan rasa memiliki membelokkan penilaian, dan apa yang bisa dilakukan tentangnya.

### Teori

**1. Cognitive Dissonance (Festinger, 1957; Festinger & Carlsmith, 1959).**
Ketika tindakan dan keyakinan bertabrakan, rasanya tidak nyaman dan perbaikan termudah sering mengubah keyakinan. Pada eksperimen klasik, orang yang dibayar 1 dolar untuk mengatakan bahwa tugas membosankan itu menyenangkan, kemudian menilai tugas itu lebih menyenangkan daripada orang yang dibayar 20 dolar.
Penangkal: tangkap dalih, saat kamu mulai menjelaskan mengapa pilihan buruk itu tak apa-apa, berhenti dan tanya apakah itu benar; ubah tindakan, bukan ceritanya: bila yang kamu lakukan bertabrakan dengan nilaimu, perbaiki perilakunya; pilih komitmen dengan hati-hati, orang membela apa yang sudah mereka katakan dan lakukan, jadi pilih langkah pertama dengan sengaja.

**2. IKEA Effect (Norton, Mochon & Ariely, 2012).**
Kita lebih menghargai sesuatu bila ikut membuatnya. Dalam eksperimen, orang yang merakit kotak IKEA atau melipat origami bersedia membayar lebih untuk hasil buatannya sendiri dibanding orang lain.
Penangkal: libatkan tim dan keluarga dalam rencana, mereka akan mendukungnya; periksa karyamu dengan dingin, kamu mungkin melebih-lebihkan hasilmu, minta pandangan jujur; nilai hasil, bukan jam kerja, kerja keras tidak membuat ide menjadi baik, lihat apa yang dihasilkannya.

**3. Negativity Bias (Baumeister, Bratslavsky, Finkenauer & Vohs, 2001).**
Peristiwa buruk dan kritik terasa lebih berat daripada hal baik yang sama besarnya. Peninjauan mereka atas riset tentang peristiwa, hubungan, belajar, dan memori menemukan yang buruk lebih kuat daripada yang baik di banyak bidang.
Penangkal: hitung yang baik dengan sengaja, tulis yang berjalan baik; tunggu sebelum bereaksi pada kabar buruk, reaksi pertama melebih-lebihkan, tidurkan dulu sebelum memutuskan; buat momen baik berarti, ucapkan terima kasih dan beri tahu orang apa yang mereka lakukan dengan baik; kritik menempel lebih kuat, jadi pujian perlu lebih sering.

**4. Peak-End Rule (Kahneman dkk., 1993; Redelmeier & Kahneman, 1996).**
Kita mengingat pengalaman terutama lewat momen paling intens dan akhirnya, bukan rata-rata atau lamanya. Pada tes air dingin, orang memilih mengulang percobaan yang lebih lama karena berakhir sedikit kurang menyakitkan.
Penangkal (dan pemakaian): akhiri dengan nada tinggi, tutup rapat, perjalanan, dan presentasi dengan baik; rancang satu momen menonjol dalam sehari, acara, atau produk; ingat bagian tengahnya juga, sebelum menilai suatu pengalaman, pikirkan seluruhnya.

**5. Learned Helplessness (Seligman & Maier, 1967; pembaruan: Maier & Seligman, 2016).**
Pada eksperimen awal, setelah mengalami kegagalan yang tak bisa diubah, hewan berhenti mencoba bahkan ketika jalan keluar tersedia. Pada 2016 peneliti merevisi gagasannya: sikap pasif adalah bawaan, dan yang harus dipelajari adalah bahwa kamu punya kendali.
Penangkal: temukan satu hal yang bisa kamu kendalikan, ambil tindakan kecil dengan hasil jelas, itu memutus pola; pertanyakan "tidak ada yang berhasil", gagal di satu situasi tidak membuktikan situasi berikutnya sama; cari dukungan, bila merasa macet dalam waktu lama, bicaralah pada orang yang kamu percaya atau profesional.

**6. Zeigarnik Effect (Zeigarnik, 1927; Masicampo & Baumeister, 2011; Ghibellini & Meier, 2025).**
Klaim klasiknya: kita lebih mengingat tugas yang belum selesai. Meta-analisis 2025 tidak menemukan keunggulan ingatan secara keseluruhan. Satu studi menemukan bahwa membuat rencana spesifik mengurangi pikiran mengganggu tentang tujuan yang belum selesai.
Penerapan: tulis langkah berikutnya (apa, kapan, di mana), rencana jelas bisa menenangkan lingkaran di kepala; tangkap lingkaran terbuka dengan daftar agar tidak berputar di kepala; buat langkah pertama kecil, lima menit memulai menurunkan tekanan untuk mengerjakan semuanya.

**7. Mere-Exposure Effect (Zajonc, 1968; meta-analisis Bornstein, 1989).**
Kita cenderung menyukai sesuatu setelah sering melihatnya, tanpa alasan lain; Zajonc menemukannya dengan kata tak bermakna, simbol, dan foto. Meta-analisis menemukan efeknya nyata tetapi mendatar setelah banyak pengulangan.
Penerapan: sering muncul, kehadiran yang terlihat membuat orang akrab denganmu; waspadai keakraban, menyukai sesuatu hanya karena ada di mana-mana bukan alasan mempercayainya; beri hal baru beberapa kesempatan, reaksi pertama pada lagu, makanan, atau gagasan asing bisa melunak.

**8. Benjamin Franklin Effect (Jecker & Landy, 1969).**
Membantu seseorang bisa membuatmu lebih menyukainya. Franklin menulis bahwa ia mengambil hati seorang rival dengan meminta meminjam buku langka. Pada studi Jecker dan Landy, orang yang memberi bantuan menilai peminta lebih positif. Bukti ini kecil dan lebih tua.
Penerapan: minta bantuan kecil, permintaan kecil menunjukkan kepercayaan dan bisa membuka hubungan; biarkan orang membantumu, membantu membuat mereka merasa terlibat padamu; jaga tetap kecil dan ucapkan terima kasih, tuntutan besar yang terus-menerus melelahkan, balas budi mereka.

**9. Paradox of Choice (Iyengar & Lepper, 2000; meta-analisis Scheibehenne dkk., 2010).**
Lebih banyak pilihan bisa membuat memilih lebih sulit dan kurang memuaskan. Meta-analisis menemukan efek rata-rata mendekati nol, jadi bergantung pada situasi, misalnya saat pilihan sulit dibandingkan.
Penerapan: kurangi pilihan, tiga kandidat, bukan tiga puluh; tetapkan kriteria dulu, tulis yang penting sebelum mulai menjelajah; pilih yang "cukup baik", mengejar yang sempurna sering memakan lebih banyak waktu daripada nilainya.

### Angka dan fakta kunci
- Dissonance: 1 dolar vs 20 dolar untuk menyebut tugas membosankan itu menyenangkan; kelompok 1 dolar menilainya lebih menyenangkan.
- Paradox of choice: meta-analisis menunjukkan efek rata-rata mendekati nol.
- Zeigarnik: meta-analisis 2025 tidak menemukan keunggulan memori keseluruhan.

### Poin kunci
1. Dissonance: orang mengubah keyakinan agar cocok dengan tindakan (1 dolar vs 20 dolar); tangkap dalih, ubah tindakan.
2. IKEA effect: menilai tinggi buatan sendiri; nilai hasil, bukan jam kerja.
3. Negativity bias: yang buruk terasa lebih berat; tunggu sebelum bereaksi, hitung yang baik.
4. Peak-end: ingatan ditentukan puncak dan akhir; akhiri dengan baik, rancang satu momen menonjol.
5. Learned helplessness: versi 2016: pasif adalah bawaan, yang dipelajari adalah kendali; cari satu hal yang bisa dikendalikan.
6. Zeigarnik: klaim klasik tidak didukung meta-analisis 2025; rencana spesifik mengurangi pikiran mengganggu.
7. Mere exposure: keakraban menumbuhkan rasa suka tetapi mendatar; jangan menyamakan akrab dengan layak dipercaya.
8. Franklin effect: membantu membuat orang menyukaimu; bukti kecil dan lama.
9. Paradox of choice: efek rata-rata mendekati nol; kurangi pilihan, tetapkan kriteria, pilih yang cukup baik.

### Pertanyaan tulis ulang
"Tanpa melihat teori: pilih tiga dari sembilan efek, jelaskan masing-masing dalam dua kalimat, lalu sebutkan satu yang temuannya telah direvisi atau dikritik dan apa revisinya."

### Kuis
**K1.** Kamu menginvestasikan banyak jam pada rancangan sendiri dan yakin hasilnya bagus. Orang lain menilainya biasa. Efek dan langkah?
- A. IKEA effect; minta pandangan jujur dan nilai hasilnya, bukan jam kerja
- B. Negativity bias; abaikan mereka
- C. Peak-end; ubah akhirnya
- D. Mere exposure; tampilkan lebih sering
- **Jawaban: A.**

**K2.** Setelah menerima satu kritik dan sepuluh pujian, kamu terus memikirkan kritik itu. Efek dan langkah?
- A. Negativity bias; tulis hal yang berjalan baik dan tunggu sebelum bereaksi
- B. Paradox of choice; kurangi pilihan
- C. Zeigarnik; tulis rencana
- D. Franklin effect; minta bantuan
- **Jawaban: A.**

**K3.** Kamu merasa "tidak ada yang berhasil" setelah beberapa kegagalan. Langkah paling sesuai dengan revisi 2016 pada learned helplessness?
- A. Menyerah karena itu bawaan
- B. Cari satu hal yang bisa dikendalikan dan ambil tindakan kecil; bila macet lama, cari dukungan
- C. Mengulang hal yang sama lebih keras
- D. Abaikan perasaan itu
- **Jawaban: B.** Menurut revisi, pasif adalah bawaan, dan yang dipelajari adalah bahwa kamu punya kendali.

**K4.** Pernyataan mana yang tepat tentang Zeigarnik effect menurut kartu?
- A. Tugas belum selesai pasti lebih diingat
- B. Meta-analisis 2025 tidak menemukan keunggulan ingatan keseluruhan, tetapi rencana spesifik mengurangi pikiran mengganggu
- C. Efeknya terbukti hanya pada anak-anak
- D. Efeknya terbukti hanya pada orang dewasa
- **Jawaban: B.**

**K5.** Kamu ingin acara kantor berkesan. Menurut peak-end rule?
- A. Perbanyak durasi agar rata-ratanya tinggi
- B. Rancang satu momen menonjol dan akhiri dengan baik
- C. Pastikan tengahnya sempurna saja
- D. Jangan merancang apa pun
- **Jawaban: B.**

**K6.** Kamu mengejar "paket paling sempurna" selama berminggu-minggu di antara tiga puluh opsi. Langkah paling sesuai?
- A. Tambah opsi
- B. Tetapkan kriteria dulu, kerucutkan jadi tiga kandidat, pilih yang cukup baik
- C. Tunggu opsi baru
- D. Tanya semua teman
- **Jawaban: B.**

### Kartu
- `s06-c01` | Eksperimen cognitive dissonance 1957 dan 1959? :: Dibayar 1 dolar untuk menyebut tugas membosankan itu menyenangkan membuat orang kemudian menilainya lebih menyenangkan daripada yang dibayar 20 dolar.
- `s06-c02` | Tiga pelajaran dissonance? :: Tangkap dalih, ubah tindakan bukan cerita, pilih komitmen dengan hati-hati.
- `s06-c03` | IKEA effect? :: Orang yang ikut membuat sesuatu menilainya lebih tinggi; Norton, Mochon & Ariely 2012.
- `s06-c04` | Penangkal IKEA effect? :: Periksa karyamu dengan dingin dan nilai hasil, bukan jam kerja.
- `s06-c05` | Negativity bias dan tiga langkah? :: Yang buruk lebih berat daripada yang baik; hitung yang baik, tunggu sebelum bereaksi, buat momen baik berarti.
- `s06-c06` | Peak-end rule? :: Pengalaman diingat dari momen puncak dan akhirnya; akhiri dengan baik, rancang satu momen menonjol.
- `s06-c07` | Revisi learned helplessness 2016? :: Pasif adalah bawaan; yang harus dipelajari adalah bahwa kamu punya kendali.
- `s06-c08` | Status Zeigarnik effect? :: Meta-analisis 2025: tidak ada keunggulan memori keseluruhan; rencana spesifik mengurangi pikiran mengganggu.
- `s06-c09` | Mere-exposure effect dan batasnya? :: Sering melihat meningkatkan rasa suka (Zajonc 1968) tetapi mendatar setelah banyak pengulangan (Bornstein 1989).
- `s06-c10` | Franklin effect dan kualitas buktinya? :: Pemberi bantuan menyukai penerima lebih; bukti kecil dan lebih tua (Jecker & Landy 1969).
- `s06-c11` | Status paradox of choice? :: Meta-analisis (Scheibehenne 2010) menemukan efek rata-rata mendekati nol; bergantung situasi.
- `s06-c12` | Tiga aturan melawan terlalu banyak pilihan? :: Kurangi pilihan, tetapkan kriteria dulu, pilih yang cukup baik.

### Latihan terapan
1. Satu keputusan yang kamu bela mati-matian: apakah itu karena bukti, atau karena kamu sudah mengatakannya atau melakukannya (dissonance)?
2. Ingat satu bagian rencana yang kamu buat sendiri dan sangat kamu sukai. Siapa yang bisa menilainya dengan dingin, dan apa yang akan kamu tanyakan?
3. Ada tugas yang menggantung dan terus membebani kepala? Tulis langkah berikutnya dengan apa, kapan, dan di mana.

### Simulator
Tidak ada.

### Batasan dan catatan
Beberapa efek di sesi ini temuannya direvisi atau dikritik (learned helplessness, Zeigarnik, paradox of choice, mere exposure). Franklin effect berbasis bukti kecil dan lama. Learned helplessness: bila perasaan macet berlangsung lama dan mengganggu hidup sehari-hari, bicara dengan orang tepercaya atau profesional; materi ini bukan pengganti bantuan profesional.

---

## SESI 07: Probability dan Gambler's Fallacy

**Tahap:** 2 Peluang dan risiko | **Sumber:** kartu @shipranotes 18 (Probability); kartu @ML_Philosophy 20 (Gambler's Fallacy); contoh perhitungan dari panduan game theory bab 27. Bagian bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Berpikir dalam peluang, memperbarui keyakinan dengan bukti, dan tidak menyamakan keberuntungan dengan kemampuan.

### Teori

**Probability: cara mengukur ketidakpastian.** Ia membantu memutuskan dengan informasi tidak lengkap dan mencegahmu tertipu oleh keberuntungan. Tiga pelajaran dari kartu:
1. **Pikirkan dalam peluang, bukan kepastian.** Tanya seberapa mungkin sesuatu, bukan apakah itu akan terjadi.
2. **Perbarui dengan bukti baru.** Ubah keyakinanmu begitu fakta datang.
3. **Jangan menyamakan keberuntungan dengan kemampuan.** Hasil baik bisa datang dari keputusan buruk, dan sebaliknya.
Buku rujukan: *Fooled by Randomness* (Taleb), *Superforecasting* (Tetlock & Gardner), *Thinking in Bets* (Annie Duke). Asal gagasan di kartu: Thomas Bayes (1763), *An Essay towards solving a Problem in the Doctrine of Chances*.

**Gambler's Fallacy (Tversky & Kahneman, 1971; Chen, Moskowitz & Shue, 2016).** Setelah serangkaian hasil, kita merasa hasil sebaliknya "sudah giliran". Tetapi koin yang adil tidak punya ingatan. Chen dkk. menemukan hakim suaka, petugas kredit, dan wasit bisbol cenderung memutuskan berlawanan dengan keputusan mereka sendiri yang baru lalu. Tiga pelajaran:
1. **Ingat: tiap percobaan baru.** Lemparan, putaran, dan dadu lalu tidak "membayar kembali".
2. **Nilai tiap kasus sendiri.** Saat meninjau orang atau pekerjaan, jangan menyeimbangkannya dengan yang terakhir.
3. **Curigai "saya sudah giliran".** Perasaan bahwa keberuntungan harus berbalik bukan bukti.

**[contoh tambahan] Hitungan dasar.** Peluang lima kepala berturut-turut pada koin adil = (1/2)^5 = 1/32 (sekitar 3,1%). Tetapi setelah empat kepala, peluang kepala berikutnya tetap 1/2. Peluang rangkaian lengkap kecil, peluang langkah berikutnya tidak berubah.

**[contoh tambahan] Memperbarui keyakinan (Bayes) pada contoh risiko.** Angka berikut ilustrasi. Misalkan 1% transaksi adalah penipuan; sistem peringatan menangkap 90% penipuan dan salah menandai 5% transaksi sah. Dari 10.000 transaksi: 100 penipuan, 90 tertangkap; 9.900 sah, 495 salah ditandai. Total peringatan 585, hanya 90 yang nyata: sekitar **15,4%**. Peringatan yang tampak akurat tetap sering salah bila kejadiannya jarang. Pelajaran: peluang awal (base rate) menentukan seberapa besar bukti baru boleh mengubah keyakinan.

**Menimbang keyakinan dengan skenario (dari panduan game theory bab 27).** Bila peluang mitra memilih proyek sulit kamu taksir 60%, nilai harapan mencoba = 4 × 0,6 = 2,4 dibanding 2 untuk pilihan aman. Bila taksirannya 30%, nilainya 4 × 0,3 = 1,2. Ini perhitungan bersyarat dengan angka karangan, bukan peluang terukur. Tanyakan apakah pilihanmu bertahan terhadap kesalahan wajar pada taksiran itu. Bila peluang tak bisa ditaksir dengan bertanggung jawab, pakai skenario: respons kooperatif, respons buruk, respons paling mungkin, dan cari kerugian yang tak bisa dibalik.

### Angka dan fakta kunci
- Bayes 1763. Tversky & Kahneman 1971. Chen, Moskowitz & Shue 2016.
- [contoh tambahan] (1/2)^5 = 1/32; contoh peringatan penipuan 15,4%.
- 4 × 0,6 = 2,4; 4 × 0,3 = 1,2; pembanding 2 (angka karangan).

### Poin kunci
1. Berpikir dalam peluang: tanya seberapa mungkin, bukan apakah akan terjadi.
2. Perbarui keyakinan saat bukti baru datang.
3. Hasil baik tidak membuktikan keputusan baik, dan sebaliknya.
4. Gambler's fallacy: hasil lalu tidak mengubah peluang percobaan independen berikutnya.
5. Hakim, petugas kredit, dan wasit pun cenderung memutuskan berlawanan dengan keputusan terakhir mereka.
6. Peluang awal (base rate) penting saat menilai bukti.
7. Taksiran peluang adalah keyakinan, bukan fakta; uji ketahanan keputusan terhadap kesalahan taksiran.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan perbedaan antara 'peluang lima kepala berturut-turut' dan 'peluang kepala berikutnya setelah empat kepala', lalu beri satu contoh dari pekerjaanmu di mana kamu bisa tergoda berpikir 'sudah giliran'."

### Kuis
**K1.** Tim audit tidak menemukan temuan besar selama lima kuartal. Seorang manajer berkata "sudah waktunya ada temuan besar". Kesalahan berpikir?
- A. Gambler's fallacy
- B. Halo effect
- C. Anchoring
- D. Planning fallacy
- **Jawaban: A.** Rangkaian tenang tidak menjadikan temuan besar "terhutang".

**K2.** Koin adil keluar kepala empat kali. Peluang kepala pada lemparan berikutnya?
- A. 1/32
- B. Lebih kecil dari 1/2
- C. 1/2
- D. Lebih besar dari 1/2
- **Jawaban: C.** Tiap lemparan independen.

**K3.** Pada contoh peringatan penipuan (1% penipuan, tangkap 90%, salah tanda 5%), sekitar berapa persen peringatan yang benar-benar penipuan?
- A. 90%
- B. 95%
- C. Sekitar 15%
- D. 1%
- **Jawaban: C.** Dari 585 peringatan, 90 nyata (sekitar 15,4%). Base rate rendah membuat banyak peringatan palsu.

**K4.** Seseorang menang besar pada taruhan yang dasar pemikirannya buruk. Pelajaran yang benar?
- A. Keputusannya baik karena hasilnya baik
- B. Hasil baik bisa datang dari keputusan buruk; jangan mengambil pelajaran dari hasil saja
- C. Ulangi taruhan yang sama
- D. Abaikan peluang
- **Jawaban: B.**

### Kartu
- `s07-c01` | Tiga pelajaran probability? :: Berpikir dalam peluang bukan kepastian; perbarui dengan bukti baru; jangan samakan keberuntungan dengan kemampuan.
- `s07-c02` | Asal gagasan probability di kartu? :: Thomas Bayes, 1763.
- `s07-c03` | Gambler's fallacy? :: Merasa setelah satu rangkaian, hasil sebaliknya "sudah giliran", padahal koin adil tidak punya ingatan.
- `s07-c04` | Studi Chen, Moskowitz & Shue 2016? :: Hakim suaka, petugas kredit, dan wasit bisbol cenderung memutuskan berlawanan dengan keputusan terakhir mereka sendiri.
- `s07-c05` | Tiga pelajaran gambler's fallacy? :: Tiap percobaan baru; nilai tiap kasus sendiri; curigai "saya sudah giliran".
- `s07-c06` | Peluang lima kepala berturut-turut vs peluang kepala berikutnya? :: Lima berturut-turut = 1/32; kepala berikutnya setelah empat kepala tetap 1/2.
- `s07-c07` | Mengapa peringatan "akurat 90%" bisa sering salah? :: Base rate rendah: contoh 1% penipuan, 5% salah tanda menghasilkan hanya sekitar 15% peringatan yang nyata.

### Latihan terapan
1. Tulis satu keputusan terakhirmu yang hasilnya baik atau buruk. Nilai kualitas keputusannya dari informasi yang kamu punya saat itu, terpisah dari hasil.
2. Tulis dua prediksi pekerjaan yang bisa dibuktikan salah, lengkap dengan peluang yakinmu (0 sampai 100%) dan tanggal cek, di simulator Log Prediksi.

### Simulator
SIM-12 (Log Prediksi), SIM-02 (Stag Hunt, untuk panel skenario 60% dan 30%).

### Batasan dan catatan
Contoh Bayes dan angka skenario adalah ilustrasi, bukan data terukur. Kartu probability hanya memberi prinsip; rumus Bayes lengkap tidak dibahas di sumber.

---

## SESI 08: Expected Value, Variance, dan Outcome Bias

**Tahap:** 2 Peluang dan risiko | **Sumber:** laporan "What Poker Teaches You About Life" (@ML_Philosophy), halaman 6 (bab 16 pot odds) dan 9 (bab 25 sampai 28). Tanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Menilai keputusan dari kualitas penalarannya dan rata-rata jangka panjangnya, bukan dari satu hasil.

### Teori

**Expected Value (EV): rata-rata, bukan cerita.**
EV adalah nilai sebuah keputusan secara rata-rata bila bisa diulang berkali-kali. Keputusan dengan EV positif unggul seiring waktu walau kalah hari ini; EV negatif merugikan seiring waktu walau menang hari ini. Pemain kuat tidak bertanya "apakah saya menang di tangan ini?" Mereka bertanya "apakah ini menguntungkan bila saya membuat keputusan yang sama seribu kali?" Pertanyaan itu menghapus banyak drama.
Dalam hidup: nilai kebiasaan dan pilihan dari yang cenderung dihasilkannya selama bulan dan tahun. Menabung, berlatih, belajar, dan kejujuran biasanya membayar pelan. Kebanyakan keputusan buruk terasa enak di awal.

**Pot odds dalam bahasa sederhana (bab 16).**
Pot odds membandingkan biaya sebuah call dengan hadiah menang. Misalkan pot berisi 100 chip dan kamu harus membayar 50 untuk lanjut. Kamu mempertaruhkan 50 untuk menang 100, jadi call impas bila kamu menang satu dari tiga kali. Bila peluangmu lebih baik dari itu, call menguntungkan dalam jangka panjang. Bila lebih buruk, tidak menguntungkan, seberapa pun kamu menyukai kartumu. Angka ini ilustrasi sederhana.
Rumus (untuk simulator): impas = biaya call / (pot + biaya call) = 50 / 150 = 1/3. EV call dengan peluang menang p = p × pot − (1 − p) × call. Pada p = 1/3: 33,3 − 33,3 = 0.
Dalam hidup: sebelum mengejar sesuatu, timbang harganya terhadap hadiah realistis dan peluang jujurmu untuk mendapatkannya. Peluang yang menggoda tetap bisa berharga buruk.

**Variance: mengapa pemain bagus bisa kalah.**
Variance adalah ayunan hasil jangka pendek di sekitar rata-rata jangka panjang. Pemain terampil bisa kalah berminggu-minggu sementara pemain ceroboh menang. Pada sampel kecil, keberuntungan mendominasi; pada sampel besar, keterampilan terlihat.
Dalam hidup: strategi yang sehat bisa menghasilkan bulan buruk, dan strategi sembrono bisa menghasilkan tahun beruntung. Jangan meninggalkan proses yang baik setelah satu hasil buruk, dan jangan menyalin yang buruk karena sekali berhasil.

**Outcome bias (menilai dari kartu yang datang).**
Outcome bias adalah kebiasaan menilai keputusan dari hasilnya, bukan dari seberapa masuk akal ia saat dibuat. Pemain poker menyebutnya "resulting". Tabel 2×2:

| | Hasil baik | Hasil buruk |
|---|---|---|
| **Keputusan baik** | Menang yang pantas | Sial (bad luck) |
| **Keputusan buruk** | Untung bodoh (dumb luck) | Kalah yang pantas |

Sel yang menyesatkan adalah "sial" dan "untung bodoh". Dalam hidup: tinjau keputusan hanya dengan apa yang kamu ketahui saat itu. Jika alasannya sehat dan hasilnya buruk, pertahankan prosesnya. Jika hasilnya baik tetapi alasannya buruk, perbaiki prosesnya sebelum keberuntungan habis.
Aturan lapangan dari laporan: nilai keputusan dari informasi yang kamu punya, bukan dari kartu yang datang berikutnya.

**Reputasi sebagai "table image" (bab 28).**
Citra mejamu adalah cara orang lain melihatmu dari semua yang pernah kamu lakukan. Pemain yang dikenal sering menggertak lebih sering di-call; yang dikenal jujur lebih dipercaya. Dalam hidup: tiap interaksi menambah citramu. Kemenangan jangka pendek lewat melebih-lebihkan, memotong sudut, atau melanggar janji kecil dibayar kemudian, ketika orang berhenti percaya.

**[contoh tambahan] Variance dalam manajemen risiko.** Satu kuartal tanpa insiden tidak membuktikan kontrolmu baik; satu insiden tidak membuktikan kontrolmu buruk. Ulas keputusan kontrol dari desain dan informasi saat itu, dan lihat tren dari banyak periode.

### Angka dan fakta kunci
- Pot 100, call 50: risiko 50 untuk menang 100; impas satu dari tiga.
- Impas = 50 / (100 + 50) = 1/3.
- Tabel outcome bias 2×2 (empat sel).

### Poin kunci
1. EV: nilai rata-rata jika keputusan diulang; EV positif menang seiring waktu walau kalah hari ini.
2. Pertanyaan EV: "Apakah ini menguntungkan bila saya memutuskan hal yang sama seribu kali?"
3. Pot odds: bandingkan biaya dengan hadiah dan peluang jujur (pot 100, call 50, impas 1/3).
4. Variance: ayunan jangka pendek; keberuntungan mendominasi sampel kecil, keterampilan terlihat di sampel besar.
5. Jangan tinggalkan proses baik setelah satu hasil buruk; jangan tiru proses buruk karena sekali berhasil.
6. Outcome bias: menilai keputusan dari hasil; empat sel: menang pantas, sial, untung bodoh, kalah pantas.
7. Tinjau keputusan memakai informasi saat itu.
8. Reputasi dibentuk oleh semua yang pernah kamu lakukan; kemenangan cepat dengan jalan pintas dibayar kemudian.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan perbedaan 'keputusan buruk dengan hasil baik' dan 'keputusan baik dengan hasil buruk', beri satu contoh nyata dari pekerjaan atau keuanganmu, dan tulis pertanyaan EV yang akan kamu ajukan pada keputusan itu."

### Kuis
**K1.** Pot 100, kamu harus bayar 50. Berapa peluang menang minimum agar call impas?
- A. 1/2
- B. 1/3
- C. 1/4
- D. 2/3
- **Jawaban: B.** 50 / (100 + 50) = 1/3.

**K2.** Kamu mengambil keputusan dengan riset lengkap dan penalaran sehat, tetapi hasilnya buruk karena kejadian tak terduga. Sel mana?
- A. Menang yang pantas
- B. Sial (keputusan baik, hasil buruk)
- C. Untung bodoh
- D. Kalah yang pantas
- **Jawaban: B.** Pertahankan proses; jangan menghukum keputusan karena hasilnya.

**K3.** Strategi sehat membuatmu merugi dua bulan beruntun. Respons paling tepat?
- A. Langsung membuang strategi
- B. Tinjau apakah penalaran dan informasi masih sehat; ingat variance di sampel kecil
- C. Gandakan taruhan
- D. Salin strategi orang yang kebetulan menang
- **Jawaban: B.**

**K4.** Seseorang menang karena keputusan yang dibuat tanpa pertimbangan. Apa yang dianjurkan laporan?
- A. Rayakan, tidak perlu ubah apa pun
- B. Perbaiki prosesnya sebelum keberuntungan habis
- C. Ulangi yang sama
- D. Abaikan hasilnya
- **Jawaban: B.**

**K5.** Mengapa mengejar peluang yang "menggoda" bisa tetap berharga buruk?
- A. Karena peluang tidak penting
- B. Karena harga (biaya) dibanding hadiah dan peluang jujurmu bisa tidak menguntungkan, apa pun perasaanmu
- C. Karena selalu terlalu mahal
- D. Karena hanya orang lain yang menang
- **Jawaban: B.**

### Kartu
- `s08-c01` | Apa itu expected value (EV)? :: Nilai rata-rata sebuah keputusan bila bisa diulang berkali-kali.
- `s08-c02` | Pertanyaan EV pemain kuat? :: "Apakah ini menguntungkan bila saya membuat keputusan yang sama seribu kali?"
- `s08-c03` | Rumus impas pot odds dan contohnya? :: Biaya call / (pot + biaya call); pot 100, call 50 menghasilkan 1/3.
- `s08-c04` | Apa itu variance? :: Ayunan hasil jangka pendek di sekitar rata-rata jangka panjang; keberuntungan mendominasi sampel kecil.
- `s08-c05` | Apa itu outcome bias? :: Menilai keputusan dari hasilnya, bukan dari penalaran dan informasi saat keputusan dibuat; disebut juga "resulting".
- `s08-c06` | Empat sel tabel keputusan dan hasil? :: Menang pantas (baik, baik), sial (baik, buruk), untung bodoh (buruk, baik), kalah pantas (buruk, buruk).
- `s08-c07` | Aturan lapangan outcome bias? :: Nilai keputusan dari informasi yang kamu punya, bukan dari kartu yang datang berikutnya.
- `s08-c08` | Apa itu table image? :: Cara orang lain melihatmu berdasarkan semua yang pernah kamu lakukan; gertakan membuatmu lebih sering di-call.

### Latihan terapan
1. Pilih satu keputusan besar dalam setahun terakhir. Isi tabel: apakah keputusannya baik atau buruk berdasarkan informasi saat itu, dan hasilnya baik atau buruk? Di sel mana ia jatuh?
2. Tulis satu kebiasaan yang EV-nya positif tetapi terasa lambat atau tidak enak (menabung, belajar, jujur), dan satu pilihan yang terasa enak tetapi EV-nya negatif.

### Simulator
SIM-03 (Pot Odds dan EV), SIM-04 (Pemilah Outcome Bias). Delapan skenario untuk SIM-04 **[contoh tambahan]**:
1. Menyetujui vendor setelah uji tuntas lengkap; vendor bangkrut karena krisis mendadak. (Baik, buruk: sial)
2. Menyetujui vendor tanpa cek apa pun; vendor ternyata berkinerja baik. (Buruk, baik: untung bodoh)
3. Memakai kontrol yang dirancang dari analisis risiko; tidak ada insiden tahun ini. (Baik, baik: menang pantas)
4. Mengabaikan peringatan sistem; tidak ada insiden bulan itu. (Buruk, baik: untung bodoh)
5. Mengabaikan peringatan sistem; terjadi insiden. (Buruk, buruk: kalah pantas)
6. Menolak proyek karena risikonya melebihi toleransi yang disepakati; proyek pesaing kebetulan sukses. (Baik, buruk: sial)
7. Memilih investasi berdasarkan analisis dan batas kerugian jelas; hasilnya baik. (Baik, baik: menang pantas)
8. Menaruh seluruh tabungan di satu hal karena "firasat"; hasilnya buruk. (Buruk, buruk: kalah pantas)

### Batasan dan catatan
Angka pot odds adalah ilustrasi sederhana. Laporan sumber menyatakan: istilah poker bersifat informal, angka adalah ilustrasi, bukan data terukur, dan materi bersifat edukatif, bukan dorongan untuk berjudi.

---

## SESI 09: Asymmetrical Risk, Bankroll, dan Tilt

**Tahap:** 2 Peluang dan risiko | **Sumber:** kartu @shipranotes 19 (Asymmetrical Risk) dan laporan poker halaman 7 (bab 18 sampai 20).

### Tujuan
Memilih taruhan dengan kerugian terbatas dan potensi besar, menjaga diri tetap bertahan, dan tidak memutuskan saat emosi.

### Teori

**Asymmetrical Risk (kartu).** Sebagian taruhan punya kerugian kecil dan potensi untung besar; yang lain sebaliknya. Cari yang pertama dan hindari yang kedua. Tiga pelajaran:
1. **Batasi kerugianmu.** Jangan mempertaruhkan lebih dari yang sanggup kamu tanggung.
2. **Cari untung besar.** Ambil taruhan di mana kemenangan membayar jauh lebih besar daripada biaya kekalahan.
3. **Bertahan dulu.** Tetap berada dalam permainan membuat taruhan bagus berbunga.
Buku rujukan: *Antifragile* dan *The Black Swan* (Taleb), *Fortune's Formula* (Poundstone). Sumber di kartu: John L. Kelly Jr. (1956), "A New Interpretation of Information Rate". Kartu tidak menyajikan rumus.

**Bankroll Management (bab 18).** Bankroll adalah uang yang kamu sisihkan untuk poker. Pemain terampil bisa tetap bangkrut jika duduk di permainan terlalu besar, karena rangkaian nasib buruk biasa bisa mengakhiri kariernya. Prinsipnya: ukur setiap risiko sehingga kalau salah pun kamu masih bisa bertahan. Pemain yang tetap bermain memberi keterampilannya waktu untuk muncul; pemain yang bangkrut tidak.
**Hidup punya lebih dari satu bankroll:**
- **Uang:** jangan mempertaruhkan sewa, tabungan, atau jaring pengaman pada satu taruhan, kesepakatan, atau ide.
- **Energi:** jangan menghabiskan semuanya pada satu orang, proyek, atau minggu. Kelelahan adalah kebangkrutan perlahan.
- **Kesehatan:** tidur, gerak, dan pemulihan adalah cadangan yang dibutuhkan semua keputusan lain.
- **Reputasi:** kepercayaan dibangun lambat dan hilang cepat; jangan mempertaruhkannya demi jalan pintas.
Aturan lapangan: ukur setiap risiko sehingga salah tidak menyingkirkanmu dari permainan.

**Tilt (bab 19 dan 20).** Tilt adalah istilah poker untuk mengambil keputusan emosional setelah ada yang salah. Kerugian menyakitkan, hinaan, atau rangkaian nasib buruk mendorong pemain mengejar kerugian, memainkan tangan yang biasanya dilipat, atau ingin menghukum satu lawan tertentu. Kerugian pertama jarang yang mahal; kerusakan nyata datang dari keputusan setelahnya saat mencoba impas. Hal sama berlaku setelah berdebat, ditolak, atau melakukan kesalahan publik: reaksinya sering lebih mahal daripada kejadiannya.
**Tanda kamu sedang tilt:**
- Kamu mencoba memenangkan kembali sesuatu, bukan mengambil keputusan baik.
- Kamu ingin membuktikan satu orang salah.
- Kamu bertindak lebih cepat dan berpikir lebih sedikit.
- Kamu menaikkan taruhan untuk menghapus perasaan buruk.
**Obatnya (bab 20): menjauh dari meja.** Berhenti bermain, istirahat, akhiri sesi, kembali di hari lain. Kartunya akan ada besok, begitu pula peluangnya. Dalam hidup: jangan mengirim pesan itu, menandatangani kesepakatan itu, atau membuat keputusan besar saat masih membawa kerugian terakhir. Biarkan perasaan mengendap dulu.
Aturan lapangan: setelah pukulan buruk, jangan buat komitmen baru sampai kamu tenang.

**[contoh tambahan] Asimetri dalam manajemen risiko.** Kontrol murah yang menutup skenario kerugian besar (kerugian dibatasi, potensi kerusakan dihindari) adalah ide asimetris. Menerima risiko kecil yang bisa berakibat fatal demi penghematan kecil adalah kebalikannya.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Risiko asimetris: kerugian kecil, potensi besar; cari itu, hindari kebalikannya.
2. Tiga pelajaran: batasi kerugian, cari untung besar, bertahan dulu.
3. Bankroll: ukur risiko sehingga salah masih bisa bertahan.
4. Hidup punya empat bankroll: uang, energi, kesehatan, reputasi.
5. Tilt: keputusan emosional setelah ada yang salah; kerusakan terbesar datang dari keputusan lanjutan saat mencoba impas.
6. Tanda tilt: ingin menang kembali, ingin membuktikan seseorang salah, bertindak lebih cepat dan berpikir lebih sedikit, menaikkan taruhan.
7. Obat: menjauh dari meja; setelah pukulan buruk, jangan buat komitmen baru sampai tenang.

### Pertanyaan tulis ulang
"Tanpa melihat teori: sebutkan empat bankroll dalam hidupmu dan tulis untuk masing-masing satu batas yang tak boleh dilanggar. Lalu tulis tiga tanda tilt dan satu aturan pribadimu saat kamu mengenalinya."

### Kuis
**K1.** Mana yang paling mendekati taruhan asimetris yang dianjurkan kartu?
- A. Kerugian besar, untung kecil
- B. Kerugian terbatas, potensi untung jauh lebih besar
- C. Kerugian dan untung sama
- D. Kerugian tak terbatas, untung besar
- **Jawaban: B.**

**K2.** Pemain terampil bisa bangkrut karena?
- A. Keterampilan hilang
- B. Duduk di permainan yang terlalu besar sehingga nasib buruk biasa bisa menghabisinya
- C. Selalu kalah
- D. Tidak pernah melipat
- **Jawaban: B.**

**K3.** Setelah kehilangan banyak uang di satu keputusan, kamu ingin segera "menutup" kerugian dengan taruhan lebih besar. Itu?
- A. Strategi jitu
- B. Tanda tilt; berhenti dan jangan buat komitmen baru sampai tenang
- C. Variance
- D. Bankroll management yang baik
- **Jawaban: B.**

**K4.** Kamu sedang sangat kesal pada email atasan dan hendak membalas dengan tegas malam ini. Aturan lapangan paling sesuai?
- A. Kirim sekarang agar jelas
- B. Jangan membuat komitmen atau pesan penting sampai tenang
- C. Tambahkan lebih banyak argumen
- D. Kirim ke semua orang
- **Jawaban: B.**

**K5.** Empat "bankroll" dalam hidup menurut laporan?
- A. Uang, energi, kesehatan, reputasi
- B. Uang, waktu, ilmu, jabatan
- C. Uang, teman, mobil, rumah
- D. Hanya uang
- **Jawaban: A.**

### Kartu
- `s09-c01` | Risiko asimetris? :: Taruhan dengan kerugian kecil dan potensi untung besar; cari itu, hindari kebalikannya.
- `s09-c02` | Tiga pelajaran risiko asimetris? :: Batasi kerugian, cari untung besar, bertahan dulu.
- `s09-c03` | Prinsip bankroll management? :: Ukur setiap risiko sehingga kalau salah kamu masih bisa bertahan.
- `s09-c04` | Empat bankroll hidup? :: Uang, energi, kesehatan, reputasi.
- `s09-c05` | Apa itu tilt? :: Mengambil keputusan emosional setelah ada yang salah; sering lebih mahal daripada kejadian awalnya.
- `s09-c06` | Empat tanda tilt? :: Ingin menang kembali, ingin membuktikan seseorang salah, bertindak lebih cepat dan berpikir lebih sedikit, menaikkan taruhan untuk menghapus perasaan buruk.
- `s09-c07` | Obat tilt? :: Menjauh dari meja; tidak membuat komitmen baru sampai tenang.
- `s09-c08` | Sumber kartu risiko asimetris? :: John L. Kelly Jr. (1956), "A New Interpretation of Information Rate".

### Latihan terapan
1. Untuk tiap bankroll (uang, energi, kesehatan, reputasi), tulis kondisi saat ini dan satu batas pelindung.
2. Ingat satu keputusan yang kamu buat saat emosi tinggi. Apa tanda tilt-nya dan apa yang akan kamu lakukan lain kali?

### Simulator
SIM-03 (variance di bagian lintasan saldo). SIM-11 (formulir "Tiga pertanyaan sebelum call lagi" bisa dipakai juga untuk refleksi).

### Batasan dan catatan
Kartu risiko asimetris tidak memberi rumus ukuran taruhan; jangan menambahkannya. Materi ini bukan nasihat keuangan pribadi dan bukan dorongan berjudi.

---

## SESI 10: Behavioral Economics

**Tahap:** 2 Peluang dan risiko | **Sumber:** kartu @shipranotes 10. Studi kartu: Kahneman & Tversky (1979), Prospect Theory. Bagian **[contoh tambahan]** dari penyusun file.

### Tujuan
Memahami bahwa keputusan manusia (termasuk soal uang) mengikuti pola yang bisa diprediksi, lalu merancang pilihan untuk manusia sungguhan.

### Teori
Orang tidak memutuskan seperti kalkulator sempurna. Emosi, kebiasaan, dan pembingkaian membentuk pilihan uang kita dengan cara yang sering bisa ditebak. Tiga pelajaran dari kartu:
1. **Default menentukan banyak hal.** Orang biasanya memegang pilihan yang paling mudah, jadi aturlah default dengan bijak.
2. **Kehilangan lebih menyakitkan daripada keuntungan menyenangkan.** Takut rugi membuat orang bertahan terlalu lama atau menghindari taruhan yang baik.
3. **Rancang untuk manusia sungguhan.** Buat pilihan baik menjadi mudah, jangan mengandalkan tekad.
Buku rujukan: *Nudge* (Thaler & Sunstein), *Misbehaving* (Thaler), *Predictably Irrational* (Ariely).

**Hubungan dengan sesi sebelumnya.** Anchoring, sunk cost, IKEA effect, dan paradox of choice (SESI 04 dan 06) adalah contoh pola yang dipelajari bidang ini.

**[contoh tambahan] Terapan di bidang risiko.** (a) Default: pengaturan akses dibuat paling terbatas sejak awal, orang harus meminta untuk menambah. (b) Aversi kerugian: dalam rapat selera risiko, kerugian yang mungkin terasa lebih besar daripada keuntungan yang setara sehingga keputusan bisa terlalu konservatif; bandingkan keduanya dengan angka. (c) Rancang untuk manusia: ganti "ingatkan orang untuk patuh" dengan proses yang membuat jalur benar menjadi jalur termudah.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Orang tidak memutuskan seperti kalkulator sempurna; pola keputusan bisa diprediksi.
2. Default menentukan banyak: tentukan default dengan sengaja.
3. Kerugian terasa lebih menyakitkan daripada keuntungan menyenangkan: bisa membuat bertahan terlalu lama atau menghindari taruhan bagus.
4. Rancang pilihan baik agar mudah, jangan mengandalkan tekad.
5. Studi pendamping: Prospect Theory (Kahneman & Tversky, 1979).

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan tiga pelajaran behavioral economics dengan satu contoh untuk masing-masing dari kehidupan keuanganmu atau pekerjaanmu."

### Kuis
**K1.** Tabungan otomatis dipotong dari gaji kecuali kamu menolak. Prinsip yang bekerja?
- A. Default menentukan banyak
- B. Anchoring
- C. Halo effect
- D. Gambler's fallacy
- **Jawaban: A.**

**K2.** Seseorang menolak taruhan yang menguntungkan secara rata-rata karena "takut rugi". Itu menggambarkan?
- A. Kerugian terasa lebih menyakitkan daripada keuntungan yang setara menyenangkan
- B. Mere exposure
- C. Curse of knowledge
- D. Barnum effect
- **Jawaban: A.**

**K3.** Pendekatan "rancang untuk manusia sungguhan" paling sesuai dengan?
- A. Mengirim pengingat lebih sering saja
- B. Membuat pilihan baik menjadi jalur termudah
- C. Mengandalkan disiplin
- D. Menghukum yang gagal
- **Jawaban: B.**

**K4.** Siapa penulis studi Prospect Theory yang dicantumkan kartu dan tahunnya?
- A. Kahneman & Tversky, 1979
- B. Thaler & Sunstein, 2008
- C. Arkes & Blumer, 1985
- D. Maguire, 2000
- **Jawaban: A.**

### Kartu
- `s10-c01` | Tiga pelajaran behavioral economics? :: Default menentukan banyak; kerugian lebih menyakitkan daripada keuntungan menyenangkan; rancang untuk manusia sungguhan.
- `s10-c02` | Mengapa default penting? :: Orang biasanya bertahan pada pilihan termudah, jadi pengaturnya sangat berpengaruh.
- `s10-c03` | Akibat aversi kerugian? :: Bertahan terlalu lama atau menghindari taruhan yang baik.
- `s10-c04` | Studi pendamping kartu? :: Prospect Theory (Kahneman & Tversky, 1979).
- `s10-c05` | Tiga buku rujukan? :: Nudge (Thaler & Sunstein), Misbehaving (Thaler), Predictably Irrational (Ariely).

### Latihan terapan
1. Pilih satu kebiasaan baik yang ingin kamu pertahankan. Rancang default yang membuatnya otomatis (misalnya jadwal tetap, pemotongan otomatis, lingkungan yang disiapkan).
2. Dalam keputusan keuangan atau karier terakhirmu, apakah ada keputusan yang dibelokkan oleh rasa takut rugi? Tulis apa yang terjadi bila dihitung dengan angka.

### Simulator
Tidak ada.

### Batasan dan catatan
Kartu hanya meringkas gagasan umum. Jangan menarik klaim angka (misalnya "rugi terasa dua kali lipat") karena tidak ada di sumber.

---

## SESI 11: Financial Literacy dan Economics

**Tahap:** 2 Peluang dan risiko | **Sumber:** kartu @shipranotes 11 (Financial Literacy) dan 12 (Economics). Studi/sumber kartu: Lusardi & Mitchell (2014), "The Economic Importance of Financial Literacy"; F. A. Hayek (1945), "The Use of Knowledge in Society".

### Tujuan
Memahami prinsip umum uang dan pilihan terbatas. Ini prinsip pendidikan umum, bukan nasihat keuangan pribadi.

### Teori

**Financial Literacy: memahami cara kerja uang** (dari mencari, menabung, sampai berinvestasi dan berutang) agar kamu mengendalikan uang, bukan dikendalikan olehnya. Tiga pelajaran:
1. **Belanjakan lebih sedikit daripada penghasilan.** Selisih antara penghasilan dan pengeluaran adalah awal kekayaan.
2. **Biarkan bunga majemuk bekerja.** Mulai lebih awal dan bertahan dalam investasi karena waktu melakukan banyak pekerjaan.
3. **Hindari utang mahal.** Bunga tinggi diam-diam memakan uang yang sedang kamu bangun.
Buku rujukan: *The Psychology of Money* (Housel), *The Little Book of Common Sense Investing* (Bogle), *The Simple Path to Wealth* (JL Collins).

**Economics: ilmu tentang bagaimana orang menghadapi sumber daya terbatas.** Ia menjelaskan harga, pekerjaan, pertukaran, dan mengapa tiap pilihan punya biaya. Tiga pelajaran:
1. **Segalanya punya pertukaran (trade-off).** Memilih satu hal berarti melepas yang lain.
2. **Berpikir di margin.** Nilai langkah berikutnya yang kamu ambil, bukan rata-rata keseluruhan.
3. **Harga membawa informasi.** Harga menunjukkan apa yang langka dan memandu apa yang dilakukan orang.
Buku rujukan: *Basic Economics* (Sowell), *Economics in One Lesson* (Hazlitt), *The Worldly Philosophers* (Heilbroner).

**[contoh tambahan] Biaya peluang dan margin.** Jam yang kamu pakai untuk satu sumber belajar adalah jam yang tidak dipakai untuk lainnya (biaya peluang). Berpikir di margin: bukan "apakah materi ini berguna?" tetapi "apakah satu jam berikutnya pada materi ini lebih berguna daripada satu jam berikutnya pada yang lain?"

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Belanja lebih sedikit daripada penghasilan: selisihnya awal kekayaan.
2. Bunga majemuk: mulai awal dan bertahan karena waktu banyak bekerja.
3. Hindari utang berbunga tinggi.
4. Ekonomi: sumber daya terbatas, sehingga tiap pilihan punya biaya.
5. Semua pilihan punya trade-off.
6. Berpikir di margin: nilai langkah berikutnya, bukan rata-rata.
7. Harga membawa informasi tentang kelangkaan.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan tiga pelajaran financial literacy dan tiga pelajaran economics. Lalu tulis satu keputusan minggu ini yang kamu nilai dengan berpikir di margin dan trade-off yang kamu lepaskan."

### Kuis
**K1.** Mana yang awal kekayaan menurut kartu financial literacy?
- A. Selisih antara penghasilan dan pengeluaran
- B. Memiliki kartu kredit
- C. Memakai semua gaji
- D. Berutang untuk investasi
- **Jawaban: A.**

**K2.** Mengapa "mulai lebih awal" penting pada bunga majemuk?
- A. Waktu melakukan sebagian besar pekerjaan
- B. Agar lebih berisiko
- C. Agar pajak lebih rendah
- D. Karena angka tak berubah
- **Jawaban: A.**

**K3.** Berpikir di margin berarti?
- A. Menilai rata-rata keseluruhan
- B. Menilai langkah berikutnya yang akan diambil
- C. Menilai masa lalu
- D. Menghindari semua keputusan
- **Jawaban: B.**

**K4.** Menurut kartu economics, apa yang disampaikan harga?
- A. Informasi tentang apa yang langka, yang memandu perilaku orang
- B. Hanya nilai moral
- C. Tidak ada informasi
- D. Keinginan pemerintah
- **Jawaban: A.**

**K5.** Seseorang memegang utang berbunga tinggi sambil menabung dengan imbal hasil rendah. Prinsip kartu yang paling terkait?
- A. Hindari utang mahal karena bunga tinggi diam-diam memakan uang yang kamu bangun
- B. Mere exposure
- C. Halo effect
- D. Peak-end rule
- **Jawaban: A.**

### Kartu
- `s11-c01` | Tiga pelajaran financial literacy? :: Belanja lebih sedikit daripada penghasilan; biarkan bunga majemuk bekerja; hindari utang mahal.
- `s11-c02` | Tiga pelajaran economics? :: Segalanya punya trade-off; berpikir di margin; harga membawa informasi.
- `s11-c03` | Apa artinya berpikir di margin? :: Menilai langkah berikutnya yang akan diambil, bukan rata-rata keseluruhan.
- `s11-c04` | Sumber kartu financial literacy dan economics? :: Lusardi & Mitchell (2014); Hayek (1945), "The Use of Knowledge in Society".
- `s11-c05` | Apa itu biaya peluang (contoh tambahan)? :: Nilai pilihan terbaik berikutnya yang dilepas ketika kamu memilih sesuatu.

### Latihan terapan
1. Tulis satu pilihan waktu atau uang bulan ini dan trade-off-nya: apa yang kamu lepaskan?
2. Hitung selisih penghasilan dan pengeluaranmu bulan lalu. Apakah arahnya sesuai tujuanmu? (Jawaban tetap pribadi di jurnalmu.)

### Simulator
Tidak ada.

### Batasan dan catatan
Ini prinsip pendidikan umum dari kartu, bukan nasihat keuangan, pajak, atau investasi pribadi. Jangan menambahkan angka imbal hasil, bunga, atau rekomendasi produk.

---

## SESI 12: Incentives dan Public Good

**Tahap:** 3 Sistem dan insentif | **Sumber:** kartu @shipranotes tentang Incentives (studi pendamping: Gneezy & Rustichini, 2000) dan contoh public good dari panduan game theory (bab 20 sampai 21). Penjelasan bertanda **[contoh tambahan]** dari penyusun file. Claude Code: bila kartu aslinya tidak ada di file ini, jangan menambah klaim di luar yang tertulis.

### Tujuan
Membaca perilaku lewat insentif yang berlaku, bukan lewat niat yang diumumkan, dan memahami mengapa kepentingan pribadi bisa merusak hasil bersama.

### Teori

**Incentives: orang mengikuti insentif.**
Ide inti: perilaku sering lebih mudah dijelaskan oleh apa yang diberi imbalan dan dihukum daripada oleh apa yang dikatakan orang. Pertanyaan praktis: "Apa yang sebenarnya diberi imbalan di sini?"
**[contoh tambahan]** Tiga pertanyaan diagnosis: (1) Siapa yang untung dan siapa yang rugi bila hal ini terjadi? (2) Apa yang diukur dan dihargai, bukan yang diucapkan? (3) Apa cara termudah untuk memenuhi ukuran itu tanpa mencapai tujuan sebenarnya?

**Studi pendamping: Gneezy & Rustichini (2000), "A Fine Is a Price".**
Peneliti memasang denda bagi orang tua yang terlambat menjemput anak di penitipan anak. Keterlambatan justru bertambah, karena denda mengubah masalah moral ("tidak enak merepotkan guru") menjadi harga yang bisa dibayar. Pelajaran umum: insentif uang bisa menggeser norma sosial dan membuat perilaku buruk terasa boleh dibeli. Ini satu studi; jangan menggeneralisasi menjadi "denda selalu gagal".

**Public good: kepentingan pribadi vs hasil bersama (panduan game theory).**
Ilustrasi (angka karangan): empat orang. Menyumbang biaya 1 bagi yang menyumbang, tetapi setiap sumbangan menghasilkan manfaat 0,5 bagi tiap orang di kelompok, dan total manfaat kelompok dari satu sumbangan 2 (4 orang × 0,5). Secara pribadi, menyumbang rugi: bayar 1, terima 0,5. Secara kelompok, menyumbang untung: biaya 1, manfaat 2. Maka tiap orang tergoda tidak menyumbang (free riding), walau semua lebih baik bila semua menyumbang. Ini bentuk umum dilema sosial.
Penangkal yang dibahas di panduan, dalam ide umum: ubah insentif (membuat menyumbang menguntungkan secara pribadi), tegakkan aturan bersama, bangun reputasi sehingga pelanggar dikenali, atau buat pengulangan sehingga masa depan ikut dihitung (lihat SESI 18).
**[contoh tambahan] Contoh kerja.** Satu tim wajib memperbarui register risiko. Tiap orang yang memperbaruinya menghabiskan waktu, tetapi seluruh tim diuntungkan oleh register yang akurat. Bila tidak ada yang melihat siapa menyumbang, kebanyakan orang menunda. Perbaikan: buat kontribusi terlihat dan terukur.

### Angka dan fakta kunci
- Public good (angka karangan): 4 orang; biaya sumbangan 1; manfaat pribadi 0,5; manfaat kelompok 2.
- Gneezy & Rustichini 2000: denda keterlambatan di penitipan anak diikuti keterlambatan yang lebih banyak.

### Poin kunci
1. Perilaku lebih mudah dijelaskan oleh apa yang diberi imbalan daripada oleh niat yang diucapkan.
2. Insentif uang bisa menggeser norma sosial: denda bisa menjadi harga.
3. Public good: menyumbang rugi secara pribadi (1 vs 0,5) tetapi untung bagi kelompok (1 vs 2).
4. Free riding: semua lebih baik bila semua menyumbang, tetapi tiap orang tergoda tidak menyumbang.
5. Cara memperbaiki: ubah insentif, buat aturan, bangun reputasi, manfaatkan pengulangan.
6. Diagnosis sistem, bukan menyalahkan orang.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan dengan angka contoh public good mengapa tiap orang tergoda tidak menyumbang, lalu jelaskan studi Gneezy & Rustichini dan pelajarannya. Terakhir, tulis satu situasi kerjamu di mana insentif yang berlaku bertentangan dengan tujuan yang dinyatakan."

### Kuis
**K1.** Pada contoh public good (biaya 1, manfaat pribadi 0,5), mengapa seseorang rasional memilih tidak menyumbang?
- A. Karena tidak peduli kelompok
- B. Karena menyumbang memberinya rugi pribadi (bayar 1, terima 0,5), walaupun manfaat kelompok 2
- C. Karena manfaat kelompok lebih kecil dari biaya
- D. Karena semua orang pasti menyumbang
- **Jawaban: B.**

**K2.** Hasil studi penitipan anak (Gneezy & Rustichini 2000) paling tepat diringkas?
- A. Denda selalu mengurangi pelanggaran
- B. Denda bisa mengubah norma menjadi harga, sehingga keterlambatan justru bertambah
- C. Denda tidak berpengaruh
- D. Orang tua tidak peduli anak
- **Jawaban: B.**

**K3.** Total manfaat kelompok dari satu sumbangan pada contoh (4 orang, 0,5 per orang)?
- A. 0,5
- B. 1
- C. 2
- D. 4
- **Jawaban: C.**

**K4.** Pertanyaan diagnosis paling berguna saat orang berperilaku merugikan tujuan bersama?
- A. "Siapa yang jahat?"
- B. "Apa yang sebenarnya diberi imbalan di sini?"
- C. "Siapa yang malas?"
- D. "Siapa yang paling keras suaranya?"
- **Jawaban: B.**

### Kartu
- `s12-c01` | Pertanyaan inti incentives? :: "Apa yang sebenarnya diberi imbalan di sini?"
- `s12-c02` | Studi Gneezy & Rustichini 2000? :: Denda untuk orang tua yang terlambat di penitipan anak diikuti keterlambatan yang bertambah; denda menjadi harga.
- `s12-c03` | Angka public good di panduan (karangan)? :: 4 orang; biaya 1; manfaat pribadi 0,5; manfaat kelompok 2.
- `s12-c04` | Apa itu free riding? :: Menikmati manfaat bersama tanpa menyumbang; semua lebih baik bila semua menyumbang, tetapi tiap orang tergoda tidak.
- `s12-c05` | Empat cara memperbaiki dilema public good? :: Ubah insentif, buat aturan, bangun reputasi, manfaatkan pengulangan.

### Latihan terapan
1. Pilih satu proses di tempat kerjamu. Apa yang diukur, apa yang diberi imbalan, dan apa cara termudah memenuhi ukuran tanpa mencapai tujuan sebenarnya?
2. Pikirkan satu kontribusi bersama yang kamu tunda. Ubah satu hal agar kontribusi itu terlihat atau menguntungkanmu secara pribadi.

### Simulator
SIM-09 (Public Good).

### Batasan dan catatan
Angka public good adalah ilustrasi. Studi denda adalah satu penelitian pada satu konteks; jangan menjadikannya aturan umum.

---

## SESI 13: Second-Order Thinking

**Tahap:** 3 Sistem dan insentif | **Sumber:** kartu @shipranotes tentang Second-Order Thinking (asal gagasan di kartu: Robert K. Merton, 1936, "The Unanticipated Consequences of Purposive Social Action"). Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Menanyakan "lalu apa?" sebelum memutuskan, agar konsekuensi tak terduga tidak mengejutkan.

### Teori
Ide inti: pikirkan bukan hanya dampak langsung sebuah keputusan, tetapi dampak dari dampaknya. Sebagian besar keputusan buruk terlihat baik pada tahap pertama dan merugikan pada tahap kedua atau ketiga.
**[contoh tambahan] Cara praktis tiga langkah.** (1) Tulis dampak langsung. (2) Untuk tiap dampak, tanya "lalu apa?" dan "siapa yang akan bereaksi, dan bagaimana?" (3) Tanyakan apa yang terjadi bila keputusan ini diulang seribu kali atau diterapkan semua orang.
**[contoh tambahan] Contoh risiko.** Memperketat satu kontrol yang menyulitkan pekerjaan sehari-hari (dampak pertama: kontrol lebih kuat). Dampak kedua: orang mencari jalan pintas di luar sistem (shadow process), sehingga risiko bergeser ke tempat yang tidak terlihat. Pelajaran: kontrol yang tidak mempertimbangkan reaksi manusia bisa menambah risiko.
**Hubungan dengan sesi lain.** Insentif (SESI 12) menentukan reaksi tahap kedua; backward induction (SESI 17) adalah versi formal dari melihat ke depan.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Dampak langsung baru tahap pertama; tanya "lalu apa?"
2. Reaksi orang lain terhadap keputusanmu adalah bagian dari dampak.
3. Keputusan yang terlihat baik pada tahap satu bisa merugikan pada tahap dua atau tiga.
4. Akar gagasan: Merton (1936) tentang konsekuensi tak terantisipasi.
5. Uji dengan "bagaimana bila diulang seribu kali atau dilakukan semua orang?"

### Pertanyaan tulis ulang
"Tanpa melihat teori: tulis satu keputusan terbaru, lalu uraikan dampak langsung, dua dampak tahap kedua, dan siapa yang akan bereaksi."

### Kuis
**K1.** Perusahaan menaikkan target penjualan tinggi-tinggian untuk memotivasi tim. Dampak tahap kedua yang paling mungkin?
- A. Semua orang bekerja lebih jujur
- B. Sebagian orang mencari jalan pintas atau memanipulasi angka agar target tampak tercapai
- C. Tidak ada dampak
- D. Semua target tercapai
- **Jawaban: B.** Reaksi terhadap insentif adalah bagian dari dampak.

**K2.** Pertanyaan paling inti berpikir tingkat kedua?
- A. "Siapa yang setuju?"
- B. "Lalu apa?"
- C. "Berapa biayanya?"
- D. "Kapan selesai?"
- **Jawaban: B.**

**K3.** Siapa dan tahun asal gagasan konsekuensi tak terantisipasi yang dicantumkan kartu?
- A. Merton, 1936
- B. Kahneman, 1979
- C. Meadows, 1999
- D. Nash, 1950
- **Jawaban: A.**

### Kartu
- `s13-c01` | Ide inti second-order thinking? :: Pikirkan dampak dari dampak, bukan hanya dampak langsung.
- `s13-c02` | Pertanyaan kuncinya? :: "Lalu apa?" dan "siapa yang akan bereaksi dan bagaimana?"
- `s13-c03` | Akar gagasan di kartu? :: Robert K. Merton, 1936, tentang konsekuensi tak terantisipasi dari tindakan bertujuan.
- `s13-c04` | Uji pelengkap? :: "Bagaimana bila keputusan ini diulang seribu kali atau dilakukan semua orang?"

### Latihan terapan
1. Ambil satu aturan atau kontrol yang kamu usulkan atau terima. Tulis dampak tahap kedua dan tahap ketiga.
2. Pilih satu keputusan pribadi minggu ini. Siapa yang akan bereaksi, dan bagaimana?

### Simulator
Tidak ada.

### Batasan dan catatan
Berpikir tingkat kedua tidak menjamin ramalan akurat; ia mengurangi kejutan. Jangan menggunakannya sebagai alasan lumpuh analisis.

---

## SESI 14: Systems Thinking

**Tahap:** 3 Sistem dan insentif | **Sumber:** kartu @shipranotes tentang Systems Thinking (asal gagasan di kartu: Donella Meadows, 1999, "Leverage Points: Places to Intervene in a System"). Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Melihat masalah sebagai hubungan antar bagian yang saling memengaruhi, bukan sebagai kesalahan satu orang.

### Teori
Ide inti: hasil muncul dari struktur hubungan antar bagian sebuah sistem, termasuk umpan balik, jeda waktu, dan aturan, bukan hanya dari orang di dalamnya. Memperbaiki satu bagian tanpa melihat hubungannya sering memindahkan masalah.
**[contoh tambahan] Alat dasar.**
- *Umpan balik penguat:* hasil memperbesar penyebabnya (kepercayaan menumbuhkan kerja sama, yang menumbuhkan kepercayaan).
- *Umpan balik penyeimbang:* hasil mengoreksi penyebabnya (termostat).
- *Jeda waktu:* sebab dan akibat terpisah waktu, sehingga orang menyimpulkan keliru.
- *Titik ungkit (leverage points):* tempat kecil di sistem yang perubahan kecilnya membawa dampak besar. Meadows (1999) mengurutkan tempat intervensi dari yang lemah (mengubah angka dan parameter) ke yang kuat (mengubah tujuan dan pola pikir sistem). Kartu tidak merinci urutan lengkapnya; Claude Code tidak boleh menambahkannya sebagai fakta.
**[contoh tambahan] Contoh risiko.** Insiden berulang di satu tim. Penjelasan orang: "tim ceroboh". Penjelasan sistem: beban kerja, alat yang buruk, dan insentif yang menghargai kecepatan. Mengganti orang tanpa mengubah sistem biasanya mengulang masalah.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Hasil muncul dari struktur hubungan, bukan hanya dari orang.
2. Perbaikan satu bagian bisa memindahkan masalah.
3. Umpan balik penguat dan penyeimbang membentuk perilaku sistem.
4. Jeda waktu menipu penilaian sebab-akibat.
5. Titik ungkit: tempat kecil yang membawa dampak besar (Meadows, 1999).
6. Diagnosis sistem sebelum menyalahkan individu.

### Pertanyaan tulis ulang
"Tanpa melihat teori: gambarkan satu masalah berulang di tempat kerjamu sebagai sistem (bagian, umpan balik, jeda waktu), lalu tulis satu titik ungkit yang mungkin."

### Kuis
**K1.** Satu tim terus mengalami keterlambatan meskipun anggotanya berganti. Penjelasan sistem yang paling mungkin?
- A. Semua orang malas
- B. Struktur beban kerja dan insentif yang sama menghasilkan hasil yang sama
- C. Kebetulan
- D. Tim terlalu pintar
- **Jawaban: B.**

**K2.** Termostat yang mematikan pemanas saat suhu naik adalah contoh?
- A. Umpan balik penguat
- B. Umpan balik penyeimbang
- C. Titik ungkit
- D. Free riding
- **Jawaban: B.**

**K3.** Mengapa jeda waktu berbahaya bagi penilaian?
- A. Karena sebab dan akibat terpisah waktu sehingga orang menyimpulkan keliru
- B. Karena selalu menunda keputusan
- C. Karena mengurangi biaya
- D. Karena menghapus umpan balik
- **Jawaban: A.**

**K4.** Penulis dan tahun gagasan titik ungkit yang dicantumkan kartu?
- A. Meadows, 1999
- B. Merton, 1936
- C. Chase & Simon, 1973
- D. Durant, 1968
- **Jawaban: A.**

### Kartu
- `s14-c01` | Ide inti systems thinking? :: Hasil muncul dari struktur hubungan antar bagian, bukan hanya dari orang di dalamnya.
- `s14-c02` | Umpan balik penguat vs penyeimbang? :: Penguat memperbesar penyebabnya; penyeimbang mengoreksi penyebabnya.
- `s14-c03` | Mengapa jeda waktu penting? :: Sebab dan akibat terpisah waktu sehingga mudah menarik kesimpulan keliru.
- `s14-c04` | Titik ungkit? :: Tempat kecil di sistem yang perubahan kecilnya membawa dampak besar; Meadows 1999.
- `s14-c05` | Mengapa mengganti orang sering tidak menyelesaikan masalah? :: Struktur yang sama mengulang hasil yang sama.

### Latihan terapan
1. Pilih satu masalah berulang. Tulis tiga bagian sistemnya, satu umpan balik, dan satu jeda waktu.
2. Tulis satu perubahan kecil pada aturan, informasi, atau insentif yang mungkin menjadi titik ungkit.

### Simulator
Tidak ada.

### Batasan dan catatan
Alat dasar bertanda [contoh tambahan] adalah penjelasan umum penyusun file, bukan isi kartu. Urutan titik ungkit Meadows tidak dirinci di sumber studi ini; verifikasi bila hendak diajarkan.

---

## SESI 15: Pattern Recognition dan History

**Tahap:** 3 Sistem dan insentif | **Sumber:** kartu @shipranotes tentang Pattern Recognition (studi di kartu: Chase & Simon, 1973, "Perception in Chess") dan History (rujukan: Will & Ariel Durant, 1968, *The Lessons of History*). Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Mengenali pola yang berulang dalam situasi dan sejarah, tanpa menyimpulkan lebih dari yang bisa didukung.

### Teori

**Pattern Recognition.**
Ide inti: ahli melihat struktur, bukan detail terpisah. Studi Chase & Simon (1973) membandingkan master catur dengan pemula; master mengingat posisi bidak yang bermakna jauh lebih baik, tetapi tidak lebih baik pada posisi acak, karena mereka mengingat pola (chunk), bukan bidak satu per satu. Kemampuan ahli dibangun dari ribuan contoh, bukan dari bakat tunggal.
**[contoh tambahan]** Untuk melatih: kumpulkan banyak kasus nyata (insiden, negosiasi, keputusan), tulis polanya, lalu uji pola itu pada kasus berikutnya. Bahaya: melihat pola di mana tidak ada (SESI 07: acak terlihat berpola).

**History.**
Ide inti: sejarah memberi bank besar kasus tentang cara orang, kelompok, dan institusi sungguh berperilaku. Kartu merujuk *The Lessons of History* (Durant, 1968) sebagai pengantar singkat. Pelajaran umum: perilaku manusia berubah lebih lambat daripada teknologi; membaca banyak kasus mengurangi kejutan.
**[contoh tambahan]** Batas: sejarah analogi, bukan ramalan; kasus yang dipilih mudah dipakai untuk membenarkan yang sudah kamu yakini (confirmation bias, SESI 04).

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Ahli mengenali pola (chunk), bukan detail terpisah.
2. Master catur unggul pada posisi bermakna tetapi tidak pada posisi acak (Chase & Simon 1973).
3. Pola dibangun dari banyak contoh; kumpulkan kasus dan uji.
4. Bahaya: melihat pola di data acak.
5. Sejarah adalah bank kasus perilaku manusia; pakai sebagai analogi, bukan ramalan.
6. Waspadai memilih kasus yang membenarkan keyakinan awal.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan temuan Chase & Simon dalam dua kalimat, lalu tulis satu pola yang pernah kamu lihat berulang di pekerjaanmu dan satu kasus yang bisa membantahnya."

### Kuis
**K1.** Mengapa master catur mengingat posisi bermakna lebih baik daripada pemula, tetapi tidak pada posisi acak?
- A. Mereka punya ingatan sempurna
- B. Mereka mengingat pola (chunk) bermakna, bukan bidak satu per satu
- C. Pemula tidak berusaha
- D. Posisi acak lebih mudah
- **Jawaban: B.**

**K2.** Bahaya utama pattern recognition?
- A. Melihat pola di tempat yang sebenarnya acak
- B. Terlalu banyak data
- C. Tidak ada bahaya
- D. Terlalu cepat belajar
- **Jawaban: A.**

**K3.** Cara memakai sejarah yang paling tepat?
- A. Sebagai ramalan pasti
- B. Sebagai bank kasus analogi, dengan waspada terhadap pemilihan kasus yang membenarkan keyakinan
- C. Diabaikan
- D. Hanya untuk hafalan tanggal
- **Jawaban: B.**

**K4.** Buku rujukan kartu History?
- A. The Lessons of History (Will & Ariel Durant, 1968)
- B. Thinking, Fast and Slow
- C. Atomic Habits
- D. Nudge
- **Jawaban: A.**

### Kartu
- `s15-c01` | Temuan Chase & Simon 1973? :: Master catur mengingat posisi bermakna jauh lebih baik, tetapi tidak pada posisi acak; mereka mengingat pola (chunk).
- `s15-c02` | Cara membangun pola? :: Dari banyak contoh nyata; kumpulkan kasus, tulis pola, uji pada kasus berikutnya.
- `s15-c03` | Bahaya pattern recognition? :: Melihat pola di data yang acak.
- `s15-c04` | Peran sejarah? :: Bank kasus perilaku manusia untuk analogi, bukan ramalan pasti.
- `s15-c05` | Rujukan kartu History? :: Will & Ariel Durant, The Lessons of History, 1968.

### Latihan terapan
1. Tulis tiga kasus nyata dari pekerjaanmu dan satu pola yang menghubungkannya. Lalu cari satu kasus yang tidak cocok.
2. Pikirkan satu keyakinan yang kamu dukung dengan "sejarah". Apakah kamu memilih kasus yang cocok saja?

### Simulator
SIM-12 (Log Prediksi) untuk menguji polamu.

### Batasan dan catatan
Rincian studi catur di atas adalah ringkasan umum studi tersebut; verifikasi bila hendak dikutip. Kartu tidak memberi angka.

---

## SESI 16: Game Theory 1, Peta Permainan, Dilema, dan Keseimbangan

**Tahap:** 4 Strategi dan interaksi | **Sumber:** panduan game theory karya MentalityOfMenX (11 halaman, 33 subbab), bab 1 sampai 6 menurut pemetaan penyusun. Rujukan di panduan: [1] sampai [9] (lihat Lampiran). Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Menggambarkan sebuah situasi sebagai permainan, membaca matriks hasil, dan mengenali keseimbangan serta jebakan di dalamnya.

### Teori

**Peta tujuh pertanyaan.** Sebelum memilih langkah, diagnosis permainannya dengan tujuh pertanyaan: (1) Siapa pemainnya? (2) Apa pilihan tiap pemain? (3) Apa hasil yang diinginkan tiap pemain? (4) Siapa bergerak lebih dulu, atau bersamaan? (5) Apa yang diketahui tiap pemain? (6) Apakah permainan diulang? (7) Apakah ada cara membuat janji terpercaya atau mengubah aturan?
Aturan lapangan: diagnosis permainan, bukan orangnya. Bila hasilnya buruk, tanya dulu struktur apa yang membuat hasil itu masuk akal bagi tiap pemain.

**Dilema tahanan (Prisoner's Dilemma).** Dua pemain, masing-masing memilih Kooperasi (K) atau Menghianati (H). Nilai hasil (angka ilustrasi, pemain baris dulu):

| | Lawan K | Lawan H |
|---|---|---|
| **Saya K** | 3, 3 | 0, 5 |
| **Saya H** | 5, 0 | 1, 1 |

Apa pun pilihan lawan, H memberimu lebih banyak (5 > 3 bila lawan K; 1 > 0 bila lawan H). Maka H adalah *strategi dominan* bagi keduanya, dan hasilnya (1, 1) lebih buruk bagi keduanya daripada (3, 3). Pelajaran: pilihan yang rasional secara individu bisa menghasilkan hasil yang buruk bersama. Ini struktur banyak situasi nyata: perang harga, lomba senjata, sumber daya bersama (hubungkan ke public good, SESI 12).

**Nash equilibrium.** Kombinasi pilihan di mana tidak ada pemain yang untung dengan mengubah pilihannya sendiri sendirian, selama lainnya tetap. Pada dilema tahanan, (H, H) adalah satu-satunya Nash equilibrium. Ingat: equilibrium tidak berarti baik, hanya stabil. **[contoh tambahan]** Tes cepat: untuk tiap sel matriks, tanya "bila saya sendiri berubah, apakah saya untung?" Bila tidak ada yang untung, sel itu equilibrium.

**Stag hunt (perburuan rusa) dan keyakinan.** Dua pemburu memilih Rusa (butuh kerja sama) atau Kelinci (aman, tidak butuh siapa pun). Hasil (ilustrasi): keduanya Rusa 4, 4; Rusa sendirian dan lawan Kelinci 0 untuknya dan 2 untuk lawan; keduanya Kelinci 2, 2.

| | Lawan Rusa | Lawan Kelinci |
|---|---|---|
| **Saya Rusa** | 4, 4 | 0, 2 |
| **Saya Kelinci** | 2, 0 | 2, 2 |

Ada dua equilibrium: (Rusa, Rusa) dan (Kelinci, Kelinci). Pilihan bergantung pada seberapa yakin kamu bahwa mitra memilih Rusa. Bila peluang mitra memilih Rusa adalah p, nilai harapan memilih Rusa = 4p, sedangkan Kelinci selalu 2. Rusa lebih baik bila 4p ≥ 2, yaitu p ≥ 0,5. Pada p = 0,6 nilainya 2,4; pada p = 0,3 nilainya 1,2. Pelajaran: dalam permainan koordinasi, keyakinan tentang orang lain adalah variabel kunci, dan mengurangi ketidakpastian (komunikasi, bukti kecil kepercayaan) mengubah hasil. Angka ini ilustrasi, bukan data terukur.

**Titik fokus (focal points).** Ketika ada banyak equilibrium dan tidak bisa berkomunikasi, orang cenderung memilih opsi yang menonjol atau jelas bersama (Schelling). **[contoh tambahan]** Dua orang harus bertemu di sebuah kota tanpa berjanji; banyak yang memilih tempat paling terkenal pada jam siang. Terapan: buat kesepakatan menonjol dengan aturan sederhana, satu tempat, satu waktu, satu angka bulat.

### Angka dan fakta kunci
- Matriks dilema tahanan: 3,3 / 0,5 / 5,0 / 1,1.
- Stag hunt: 4,4 / 0,2 / 2,0 / 2,2; EU(Rusa) = 4p; ambang p = 0,5; p = 0,6 → 2,4; p = 0,3 → 1,2.
- Tujuh pertanyaan peta permainan.

### Poin kunci
1. Diagnosis permainan dengan tujuh pertanyaan; diagnosis struktur, bukan orang.
2. Dilema tahanan: pengkhianatan adalah strategi dominan, tetapi hasil bersama (1,1) lebih buruk daripada kerja sama (3,3).
3. Nash equilibrium: tidak ada pemain yang untung mengubah pilihan sendirian; stabil tidak berarti baik.
4. Stag hunt: kerja sama bisa stabil; nilai bergantung pada keyakinan p tentang mitra; ambang p ≥ 0,5.
5. Titik fokus membantu koordinasi tanpa komunikasi.
6. Angka adalah ilustrasi.

### Pertanyaan tulis ulang
"Tanpa melihat teori: gambarkan dilema tahanan dengan angka, jelaskan mengapa H dominan namun hasilnya buruk, lalu hitung kapan stag hunt layak dicoba (ambang p). Terakhir, pilih satu situasi nyatamu dan jawab tujuh pertanyaan peta permainan."

### Kuis
**K1.** Pada matriks 3,3 / 0,5 / 5,0 / 1,1, apa strategi dominan?
- A. Kooperasi
- B. Menghianati
- C. Tidak ada
- D. Bergantian
- **Jawaban: B.** Apa pun pilihan lawan, H memberi lebih banyak (5 > 3 dan 1 > 0).

**K2.** Berapa nilai harapan memilih Rusa bila peluang mitra memilih Rusa 60%?
- A. 2
- B. 2,4
- C. 3
- D. 4
- **Jawaban: B.** 4 × 0,6 = 2,4, lebih besar dari 2 (Kelinci).

**K3.** Pada p = 0,3, mana yang lebih masuk akal?
- A. Rusa, karena 1,2 > 2
- B. Kelinci, karena 2 > 1,2
- C. Sama saja
- D. Tidak bisa dihitung
- **Jawaban: B.**

**K4.** Mengapa (H, H) disebut Nash equilibrium meski hasilnya buruk?
- A. Karena terbaik bagi keduanya
- B. Karena tidak ada pemain yang untung dengan mengubah pilihan sendirian
- C. Karena pasti dipilih
- D. Karena dilarang
- **Jawaban: B.**

**K5.** Dua rekan harus memutuskan lokasi rapat tanpa bisa berkomunikasi. Alat yang membantu?
- A. Titik fokus: opsi yang menonjol bersama
- B. Strategi dominan
- C. Backward induction
- D. Zero-sum
- **Jawaban: A.**

**K6.** Pernyataan mana yang tepat tentang stag hunt?
- A. Hanya ada satu equilibrium
- B. Ada dua equilibrium; hasil bergantung pada keyakinan tentang mitra
- C. Selalu berakhir pada Kelinci
- D. Selalu berakhir pada Rusa
- **Jawaban: B.**

### Kartu
- `s16-c01` | Tujuh pertanyaan peta permainan? :: Siapa pemain; apa pilihan; apa hasil yang diinginkan; siapa bergerak dulu atau bersamaan; apa yang diketahui; apakah diulang; adakah cara membuat janji terpercaya atau mengubah aturan.
- `s16-c02` | Matriks dilema tahanan (ilustrasi)? :: Keduanya K: 3,3; saya K lawan H: 0,5; saya H lawan K: 5,0; keduanya H: 1,1.
- `s16-c03` | Mengapa H dominan? :: Apa pun pilihan lawan, H memberi lebih banyak, tetapi (H,H) = 1,1 lebih buruk bagi keduanya daripada (K,K) = 3,3.
- `s16-c04` | Definisi Nash equilibrium? :: Tidak ada pemain yang untung mengubah pilihan sendirian selama lainnya tetap; stabil bukan berarti baik.
- `s16-c05` | Stag hunt dan ambang keyakinan? :: Rusa bernilai 4p, Kelinci 2; Rusa layak bila p ≥ 0,5.
- `s16-c06` | Dua contoh hitungan stag hunt? :: p = 0,6 → 2,4; p = 0,3 → 1,2.
- `s16-c07` | Titik fokus? :: Opsi yang menonjol bersama yang dipilih orang untuk berkoordinasi tanpa komunikasi.
- `s16-c08` | Aturan lapangan diagnosis? :: Diagnosis permainannya, bukan orangnya.

### Latihan terapan
1. Pilih satu situasi nyata (negosiasi, proyek bersama, harga). Isi tujuh pertanyaan peta permainan dan gambar matriks kasarnya.
2. Dalam satu kerja sama yang kamu pertimbangkan, taksir p (peluang mitra bekerja sama) dan hitung apakah p ≥ 0,5. Apa yang bisa kamu lakukan untuk menaikkan p dengan bukti, bukan harapan?

### Simulator
SIM-01 (Dilema Tahanan dan Matriks), SIM-02 (Stag Hunt).

### Batasan dan catatan
Semua angka adalah ilustrasi. Pemetaan nomor bab ke sesi ini adalah rencana penyusun; Claude Code atau pengguna sebaiknya mencocokkan dengan halaman panduan asli bila ada selisih. Bagian titik fokus (Schelling) dan tes equilibrium sel adalah penjelasan umum, bukan angka dari panduan.

---

## SESI 17: Game Theory 2, Pengulangan, Reputasi, dan Berpikir ke Belakang

**Tahap:** 4 Strategi dan interaksi | **Sumber:** panduan game theory, bab 7 sampai 10 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Memahami mengapa kerja sama bisa bertahan bila ada masa depan, dan bagaimana melihat ke depan untuk memilih langkah sekarang.

### Teori

**Permainan berulang dan bayangan masa depan.**
Dilema tahanan yang dimainkan sekali menghasilkan pengkhianatan. Bila pemain bertemu lagi dan peduli pada masa depan, kerja sama bisa stabil. Faktor diskonto δ (antara 0 dan 1) mengukur seberapa berharga masa depan dibanding sekarang; δ tinggi berarti masa depan penting.
Dengan hasil T = 5 (godaan), R = 3 (kerja sama), P = 1 (hukuman), S = 0 (korban), dan strategi yang menghukum pengkhianatan dengan pengkhianatan selamanya:
- Nilai bila terus bekerja sama: V_koop = 3 / (1 − δ).
- Nilai bila berkhianat sekarang lalu dibalas selamanya: V_deviasi = 5 + δ × 1 / (1 − δ).
- Kerja sama bertahan bila V_koop ≥ V_deviasi, yaitu δ ≥ 0,5.
**[contoh tambahan] Pemeriksaan.** Pada δ = 0,5: V_koop = 3 / 0,5 = 6; V_deviasi = 5 + 0,5 × 1 / 0,5 = 5 + 1 = 6. Sama; ini ambangnya. Pada δ = 0,8: V_koop = 15; V_deviasi = 5 + 0,8 × 5 = 9. Kerja sama menang. Pada δ = 0,2: V_koop = 3,75; V_deviasi = 5 + 0,2 × 1,25 = 5,25. Berkhianat menang.
Pelajaran: kerja sama tumbuh bila (a) bertemu lagi, (b) masa depan berarti, (c) pengkhianatan terdeteksi dan bisa dibalas. Angka ini ilustrasi.

**Tit-for-tat.** Mulai dengan bekerja sama, lalu tiru langkah terakhir lawan. Kuat karena *baik* (mulai kooperatif), *tegas* (membalas pengkhianatan), *pemaaf* (kembali kooperatif bila lawan kembali), dan *jelas* (mudah dipahami lawan). Dalam turnamen Axelrod strategi sederhana ini unggul; batas: pada dunia dengan kesalahan atau salah baca, tit-for-tat bisa terjebak dalam saling balas, sehingga sedikit pemaafan membantu. **[contoh tambahan]** Kesimpulan praktis: jangan menjadi orang yang pertama berkhianat, balas dengan setara, dan beri jalan kembali.

**Reputasi sebagai aset.** Dalam permainan berulang dengan banyak orang, reputasi memperpanjang bayangan masa depan: orang yang tak kamu temui lagi bisa mendengar tentangmu. Mengorbankan reputasi demi satu keuntungan cepat biasanya mahal (lihat SESI 08 tentang table image).

**Backward induction (berpikir dari akhir).**
Untuk permainan bergerak bergantian, mulai dari langkah terakhir, tentukan apa yang rasional di sana, lalu mundur. Contoh *entry game* (ilustrasi): Perusahaan baru memilih Masuk atau Tidak Masuk. Bila Tidak Masuk, hasil (0 untuk pendatang, 3 untuk petahana). Bila Masuk, petahana memilih Melawan (−1 untuk pendatang, 0 untuk petahana) atau Mengakomodasi (2 untuk pendatang, 2 untuk petahana). Mundur: bila pendatang masuk, petahana lebih suka Mengakomodasi (2 > 0). Mengetahui itu, pendatang memilih Masuk (2 > 0). Ancaman "Saya akan melawan" tidak terpercaya, karena saat saatnya tiba melawan merugikan petahana sendiri.
Pelajaran: ancaman dan janji hanya berarti bila terpercaya. Ketika kamu membaca ancaman lawan, tanya apakah melaksanakannya masih menguntungkan bagi mereka saat itu tiba.

**Komitmen yang terpercaya.** Untuk membuat ancaman atau janji terpercaya, ubah insentifmu sendiri: kontrak dengan penalti, investasi yang tak bisa ditarik, taruhan publik, atau aturan yang mengikat tangan. **[contoh tambahan]** Kunci pintu jadwal: mengumumkan tenggat kepada orang yang akan menagih membuat penundaan lebih mahal. Komitmen terhadap diri masa depan bekerja sama; lihat SESI 19.

### Angka dan fakta kunci
- Hasil: T5, R3, P1, S0.
- V_koop = 3/(1−δ); V_deviasi = 5 + δ/(1−δ); kerja sama bertahan bila δ ≥ 0,5.
- Pemeriksaan: δ = 0,5 → 6 vs 6; δ = 0,8 → 15 vs 9; δ = 0,2 → 3,75 vs 5,25.
- Entry game: Tidak Masuk (0,3); Masuk lalu Melawan (−1,0) atau Mengakomodasi (2,2).

### Poin kunci
1. Satu kali main mengarah pada pengkhianatan; pengulangan dan masa depan yang berarti mendukung kerja sama.
2. Kerja sama bertahan bila δ ≥ 0,5 pada angka ilustrasi.
3. Tit-for-tat: baik, tegas, pemaaf, jelas.
4. Reputasi memperpanjang bayangan masa depan.
5. Backward induction: mulai dari akhir, lalu mundur.
6. Ancaman tak terpercaya bila melaksanakannya merugikan pengancam.
7. Komitmen terpercaya mengubah insentif sendiri.

### Pertanyaan tulis ulang
"Tanpa melihat teori: tulis rumus V_koop dan V_deviasi, tunjukkan mengapa ambangnya δ = 0,5, lalu selesaikan entry game dengan backward induction dan jelaskan mengapa ancaman petahana tidak terpercaya."

### Kuis
**K1.** Pada contoh, kerja sama bertahan bila δ minimal berapa?
- A. 0,2
- B. 0,5
- C. 0,8
- D. 1
- **Jawaban: B.** V_koop = V_deviasi pada δ = 0,5 (6 = 6).

**K2.** Pada δ = 0,2, mana yang lebih besar?
- A. V_koop (3,75)
- B. V_deviasi (5,25)
- C. Sama
- D. Tidak bisa dihitung
- **Jawaban: B.** Masa depan kurang berarti, jadi berkhianat menang.

**K3.** Pada entry game, apa langkah petahana setelah pendatang masuk?
- A. Melawan, karena 0 > 2
- B. Mengakomodasi, karena 2 > 0
- C. Keluar
- D. Tidak ada pilihan
- **Jawaban: B.**

**K4.** Mengapa ancaman "saya akan melawan" tidak terpercaya?
- A. Karena petahana tidak kuat
- B. Karena saat saatnya tiba, melawan memberi petahana 0 sedangkan mengakomodasi 2
- C. Karena pendatang tidak percaya apa pun
- D. Karena aturan melarang
- **Jawaban: B.**

**K5.** Mana sifat tit-for-tat yang BUKAN dari daftar?
- A. Baik
- B. Tegas
- C. Pemaaf
- D. Berkhianat lebih dulu
- **Jawaban: D.**

**K6.** Cara paling langsung membuat janji terpercaya?
- A. Berjanji lebih keras
- B. Mengubah insentif sendiri (penalti, investasi tak bisa ditarik, komitmen publik)
- C. Mengancam lebih sering
- D. Menunggu
- **Jawaban: B.**

### Kartu
- `s17-c01` | Hasil ilustrasi permainan berulang? :: T = 5, R = 3, P = 1, S = 0.
- `s17-c02` | Rumus V_koop? :: 3 / (1 − δ).
- `s17-c03` | Rumus V_deviasi? :: 5 + δ / (1 − δ), yaitu 5 sekarang lalu 1 selamanya.
- `s17-c04` | Ambang kerja sama? :: δ ≥ 0,5 (pada angka ilustrasi).
- `s17-c05` | Empat sifat tit-for-tat? :: Baik, tegas, pemaaf, jelas.
- `s17-c06` | Apa itu backward induction? :: Mulai dari langkah terakhir, tentukan pilihan rasional, lalu mundur.
- `s17-c07` | Entry game, hasilnya? :: Tidak Masuk (0,3); Masuk lalu Melawan (−1,0) atau Mengakomodasi (2,2); petahana akan mengakomodasi, pendatang masuk.
- `s17-c08` | Kapan ancaman terpercaya? :: Bila melaksanakannya masih menguntungkan pengancam saat tiba waktunya, atau bila ia telah mengikat dirinya.
- `s17-c09` | Empat cara membuat komitmen terpercaya? :: Kontrak dengan penalti, investasi yang tak bisa ditarik, taruhan atau pengumuman publik, aturan yang mengikat tangan.

### Latihan terapan
1. Pilih satu hubungan kerja jangka panjang. Apakah masa depan berarti (δ tinggi) bagi kedua pihak? Apa yang bisa kamu lakukan agar pengkhianatan lebih mudah terdeteksi dan dibalas dengan setara?
2. Pikirkan satu ancaman yang pernah kamu terima atau ucapkan. Selesaikan dengan backward induction: apakah melaksanakannya menguntungkan pengancam?

### Simulator
SIM-05 (Permainan Berulang, δ), SIM-06 (Backward Induction, Entry Game).

### Batasan dan catatan
Rumus dan angka adalah ilustrasi dengan strategi "balas selamanya" (grim trigger), versi sederhana. Hasil turnamen Axelrod disebut secara umum; verifikasi detail bila akan dikutip.

---

## SESI 18: Game Theory 3, Sinyal, Informasi, dan Negosiasi

**Tahap:** 4 Strategi dan interaksi | **Sumber:** panduan game theory, bab 11 sampai 16 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Membaca dan mengirim sinyal yang kredibel, menimbang omongan murah, dan menyusun negosiasi dari alternatif terbaik (BATNA) dan zona kesepakatan (ZOPA).

### Teori

**Informasi tidak simetris.** Satu pihak tahu lebih banyak (kualitas diri, kondisi barang, niat). Pihak lain tidak bisa memeriksa langsung dan harus menebak dari tanda.

**Sinyal mahal membedakan tipe.**
Sebuah sinyal bermakna bila lebih mahal ditiru oleh yang tidak punya kualitas itu. Ilustrasi (angka karangan): sebuah sertifikasi atau portofolio memberi imbalan 2. Bagi orang yang memang mampu, biaya memperolehnya 1, sehingga hasil bersih +1 (2 − 1). Bagi orang yang tidak mampu, biayanya 3, hasil bersih −1 (2 − 3). Maka hanya yang mampu mau mengambil sinyal itu, dan pengamat bisa menyimpulkan. Pelajaran: sinyal yang murah bagi semua orang tidak membedakan siapa pun.
**[contoh tambahan] Terapan.** Hasil kerja yang bisa diperiksa (portofolio, kasus nyata, proyek terbuka) lebih berharga daripada klaim "saya teliti". Saat menilai orang lain, tanya: apakah sinyal ini mahal bagi yang tidak mampu?

**Cheap talk (omongan murah).**
Pernyataan yang tidak punya biaya dan tidak bisa diperiksa hanya informatif bila kepentingan pembicara dan pendengar searah. Bila kepentingan bertentangan, janji atau klaim murah tidak terlalu berarti. Bobot terbaik diberikan pada tindakan yang menelan biaya bagi pembicara bila ia berbohong. Aturan lapangan: "perhatikan tindakan, bukan kata-kata."

**BATNA dan ZOPA.**
- **BATNA** (Best Alternative To a Negotiated Agreement): pilihan terbaikmu bila negosiasi gagal. Ia menentukan batas terendah yang kamu terima, dan kekuatan tawarmu.
- **Reservation point:** harga paling buruk yang masih kamu terima, ditentukan oleh BATNA.
- **ZOPA** (Zone of Possible Agreement): rentang di antara reservation point kedua pihak di mana kesepakatan mungkin. Bila rentangnya tidak tumpang tindih, tidak ada kesepakatan yang saling menguntungkan.
Contoh umum (angka karangan): penjual tidak mau menjual di bawah 60, pembeli tidak mau membayar di atas 85. ZOPA = 60 sampai 85.

**Contoh kerja: negosiasi gaji (angka karangan, satuan bebas).**
Kandidat tidak mau di bawah 70 (karena BATNA-nya menawarkan itu). Perusahaan sanggup sampai 85. ZOPA = 70 sampai 85. Perusahaan membuka dengan 72. Karena angka pertama berfungsi sebagai jangkar (SESI 04), kandidat tidak harus menerima rentang yang ditentukan lawan: ia bisa menyebut angka yang didukung data pasar dan nilai tambahnya, misalnya mendekati ujung atas ZOPA, dan menyiapkan pembenaran. Titik tengah ZOPA adalah 77,5; bukan prediksi, hanya acuan.
Langkah umum: (1) Perkuat BATNA sebelum bernegosiasi (tawaran lain, opsi tetap di tempat sekarang). (2) Tetapkan reservation point tertulis sebelum rapat. (3) Taksir reservation point lawan dari informasi yang ada. (4) Kaji bukan hanya harga tetapi juga isu lain (bonus, peran, jadwal, pelatihan) agar nilai kesepakatan bertambah. (5) Jangan menerima di bawah reservation point karena tekanan atau tilt (SESI 09).

**[contoh tambahan] Kasus kerja: peluncuran.**
Claude Code: kasus "launch worked case" ada di panduan asli; detail angkanya tidak tersimpan di ringkasan penyusun. Gunakan templat ini sampai teks asli diverifikasi: dua tim perlu menentukan tanggal peluncuran. Setiap tim punya BATNA (menunda atau menjalankan sendiri), reservation point, dan masalah koordinasi (SESI 16). Langkah: tulis pemain, pilihan, hasil, siapa bergerak dulu, dan komitmen apa yang membuat tanggal terpercaya.

### Angka dan fakta kunci
- Sinyal: imbalan 2; biaya 1 dan 3; hasil +1 dan −1.
- ZOPA contoh: 60 sampai 85 (penjual min 60, pembeli maks 85).
- Kasus gaji (angka karangan): kandidat min 70, perusahaan maks 85, ZOPA 70 sampai 85, tawaran buka 72.

### Poin kunci
1. Informasi tidak simetris menciptakan masalah menebak kualitas.
2. Sinyal bermakna bila mahal ditiru oleh yang tidak punya kualitasnya.
3. Cheap talk berarti bila kepentingan searah; kalau tidak, nilai tindakan.
4. BATNA menentukan kekuatan tawar dan reservation point.
5. ZOPA adalah rentang antara dua reservation point.
6. Perkuat BATNA dan tetapkan reservation point sebelum negosiasi.
7. Angka pertama adalah jangkar; susun pembenaran angkamu dari data.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan dengan angka sinyal mengapa sinyal mahal membedakan tipe, definisikan BATNA, reservation point, dan ZOPA, lalu terapkan pada satu negosiasi nyata atau hipotetismu."

### Kuis
**K1.** Pada contoh sinyal (imbalan 2; biaya 1 untuk mampu, 3 untuk tidak mampu), hasil bersih untuk orang tidak mampu?
- A. +1
- B. −1
- C. 0
- D. +2
- **Jawaban: B.** 2 − 3 = −1, jadi ia tidak mau mengambil sinyal.

**K2.** Mengapa sinyal yang murah bagi semua orang tidak berguna?
- A. Karena tidak terlihat
- B. Karena tidak membedakan tipe yang mampu dan tidak
- C. Karena terlalu mahal
- D. Karena ilegal
- **Jawaban: B.**

**K3.** ZOPA pada penjual min 60 dan pembeli maks 85?
- A. 60 sampai 85
- B. Di bawah 60
- C. Di atas 85
- D. Tidak ada
- **Jawaban: A.**

**K4.** Dalam kasus gaji (kandidat min 70, perusahaan maks 85, tawaran buka 72), apa langkah terbaik menurut materi?
- A. Menerima 72 karena itu angka pertama
- B. Menyebut angka yang didukung data pasar dan nilai tambah, sambil memperkuat BATNA dan mempertahankan reservation point 70
- C. Mengancam pergi tanpa alternatif
- D. Menunggu
- **Jawaban: B.**

**K5.** Apa yang paling bisa dipercaya saat kepentingan bertentangan?
- A. Janji murah
- B. Tindakan yang menelan biaya bagi pembicara bila ia berbohong
- C. Teriakan
- D. Pujian
- **Jawaban: B.**

**K6.** Apa itu BATNA?
- A. Tawaran pertama
- B. Pilihan terbaikmu bila negosiasi gagal
- C. Harga rata-rata pasar
- D. Titik tengah ZOPA
- **Jawaban: B.**

### Kartu
- `s18-c01` | Apa itu sinyal mahal? :: Tanda yang lebih mahal ditiru oleh yang tidak punya kualitasnya, sehingga membedakan tipe.
- `s18-c02` | Angka contoh sinyal? :: Imbalan 2; biaya 1 (mampu) dan 3 (tidak mampu); hasil bersih +1 dan −1.
- `s18-c03` | Cheap talk berarti kapan? :: Bila kepentingan pembicara dan pendengar searah; kalau tidak, pantau tindakan.
- `s18-c04` | Definisi BATNA? :: Best Alternative To a Negotiated Agreement: pilihan terbaik bila negosiasi gagal.
- `s18-c05` | Definisi ZOPA? :: Rentang antara reservation point kedua pihak di mana kesepakatan mungkin.
- `s18-c06` | Contoh ZOPA di panduan (karangan)? :: Penjual min 60, pembeli maks 85, ZOPA 60 sampai 85.
- `s18-c07` | Kasus gaji (karangan)? :: Kandidat min 70, perusahaan maks 85, ZOPA 70 sampai 85, tawaran buka 72, titik tengah 77,5.
- `s18-c08` | Lima langkah negosiasi? :: Perkuat BATNA; tetapkan reservation point tertulis; taksir lawan; kaji isu selain harga; jangan menerima di bawah reservation point karena tekanan.

### Latihan terapan
1. Pilih satu negosiasi yang akan datang. Tulis BATNA, reservation point, taksiran reservation point lawan, dan satu isu di luar harga yang bisa menambah nilai.
2. Pilih satu klaim murah yang kamu terima baru-baru ini. Tindakan apa yang bisa kamu periksa untuk membuktikannya?

### Simulator
SIM-07 (Sinyal dan Biaya), SIM-08 (BATNA dan ZOPA, preset gaji 70 sampai 85).

### Batasan dan catatan
Semua angka adalah ilustrasi dan bukan data pasar. Bagian "kasus peluncuran" adalah templat penyusun sampai teks asli diverifikasi. Ini bukan nasihat gaji pribadi.

---

## SESI 19: Game Theory 4, Kutukan Pemenang, Zero-Sum, Karier, dan Etika

**Tahap:** 4 Strategi dan interaksi | **Sumber:** panduan game theory, bab 17 sampai 23 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.

### Tujuan
Menghindari kutukan pemenang, mengenali permainan zero-sum dan acak, menerapkan permainan ke karier dan reputasi, dan mengetahui batas serta etika menggunakan strategi.

### Teori

**Winner's curse (kutukan pemenang).**
Dalam lelang di mana nilai sebenarnya sama bagi semua tetapi tiap penawar punya taksiran berbeda, pemenang cenderung penawar yang paling optimistis, dan bisa membayar lebih dari nilai. Ilustrasi (angka karangan): nilai sebenarnya 100. Tiga penawar menaksir dan menawar 90, 110, dan 130. Pemenang adalah 130 dan membayar 130 untuk sesuatu yang bernilai 100, yaitu rugi 30 (100 − 130 = −30). Pelajaran: menang di lelang adalah informasi, yaitu bahwa taksiranmu mungkin yang tertinggi. Cara mengurangi: tawar di bawah taksiranmu, sesuai seberapa banyak orang bersaing; tetapkan batas atas sebelum mulai; curigai kemenangan yang terlalu mudah. **[contoh tambahan]** Berlaku pada rekrutmen (menawar gaji tinggi karena persaingan) atau akuisisi proyek.

**Zero-sum dan matching pennies.**
Zero-sum: keuntungan satu pihak adalah kerugian pihak lain. Tidak ada kerja sama yang menciptakan nilai bersama. Matching pennies (ilustrasi): dua pemain memilih Kepala atau Ekor; bila sama, pemain A menang, bila beda, pemain B menang. Tidak ada strategi murni yang stabil: bila kamu dapat ditebak, lawan memanfaatkannya. Solusinya acak: memilih tiap sisi dengan peluang 1/2 membuatmu tidak bisa dieksploitasi. Pelajaran: dalam permainan murni kompetitif yang berulang, jangan ada pola yang bisa dibaca. **[contoh tambahan]** Waspada: sebagian besar situasi hidup bukan zero-sum; menganggap semua sebagai kompetisi menghilangkan peluang kerja sama dan menaikkan biaya (SESI 17).

**Karier, hubungan, reputasi, dan komitmen kepada diri masa depan.**
Ide panduan: banyak keputusan hidup adalah permainan berulang dengan orang yang sama atau jaringan yang saling bicara. Reputasi dibangun lewat tindakan konsisten yang mahal bila dipalsukan. Komitmen kepada diri masa depan adalah permainan antara dirimu sekarang dan dirimu nanti, yang kepentingannya bisa berbeda (menunda vs menyesal). Alat: aturan tertulis, penalti, pengaturan lingkungan, dan akuntabilitas pihak ketiga (SESI 10 tentang default).
**[contoh tambahan]** Pertanyaan audit: "Siapa yang akan bertemu aku lagi? Apa yang mereka ketahui tentangku? Tindakan apa yang membuatku sulit berbohong kepada diriku nanti?"

**Batas kekuatan dan uji etika.**
Teori permainan membantu diagnosis dan perancangan, bukan pembenar manipulasi. Batas: model menyederhanakan, angka diperkirakan, pemain nyata punya emosi dan norma. Uji etika (versi ringkas): (1) Apakah aku nyaman bila langkahku terlihat oleh pihak lain? (2) Apakah kesepakatannya tetap baik bagi pihak lain bila mereka tahu seluruh informasi? (3) Apakah aku memakai kelemahan orang, atau menciptakan nilai bersama? Bila jawaban pertama atau kedua "tidak", itu tanda bahaya.

### Angka dan fakta kunci
- Winner's curse: nilai 100; tawaran 90, 110, 130; pemenang 130 rugi 30.
- Matching pennies: peluang 1/2.

### Poin kunci
1. Pemenang lelang nilai-bersama cenderung penaksir paling optimistis; menang bisa berarti membayar terlalu tinggi.
2. Kurangi dengan menawar di bawah taksiran, menetapkan batas atas, dan mencurigai kemenangan mudah.
3. Zero-sum: untung satu pihak adalah rugi pihak lain; matching pennies tidak punya strategi murni stabil; acak 1/2 tidak bisa dieksploitasi.
4. Kebanyakan hidup bukan zero-sum.
5. Reputasi dan komitmen diri masa depan adalah permainan berulang.
6. Teori permainan untuk diagnosis, bukan manipulasi; gunakan uji etika.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan winner's curse dengan angka 90/110/130, jelaskan mengapa matching pennies menuntut acak, lalu tulis tiga pertanyaan uji etikamu sebelum memakai strategi dalam negosiasi."

### Kuis
**K1.** Nilai sebenarnya 100; tiga penawar menawar 90, 110, 130. Berapa hasil bersih pemenang?
- A. +30
- B. 0
- C. −30
- D. −10
- **Jawaban: C.** 100 − 130 = −30.

**K2.** Mengapa menang lelang bisa menjadi kabar buruk?
- A. Karena tidak ada hadiah
- B. Karena menang menunjukkan taksiranmu mungkin yang paling optimistis
- C. Karena lelang ilegal
- D. Karena selalu seri
- **Jawaban: B.**

**K3.** Pada matching pennies, strategi yang tidak bisa dieksploitasi?
- A. Selalu Kepala
- B. Memilih tiap sisi dengan peluang 1/2
- C. Bergantian pasti
- D. Meniru lawan
- **Jawaban: B.**

**K4.** Mana contoh situasi yang BUKAN zero-sum?
- A. Dua tim membagi kue tetap tanpa memperbesarnya
- B. Dua perusahaan bekerja sama membuat produk yang menguntungkan keduanya
- C. Satu kursi terakhir diperebutkan
- D. Satu penghargaan untuk satu orang
- **Jawaban: B.**

**K5.** Tanda bahaya uji etika?
- A. Aku nyaman bila langkahku terlihat
- B. Aku tidak nyaman bila langkahku terlihat pihak lain
- C. Kesepakatan baik bagi dua pihak
- D. Aku menciptakan nilai bersama
- **Jawaban: B.**

### Kartu
- `s19-c01` | Apa itu winner's curse? :: Pemenang lelang nilai-bersama cenderung penaksir paling optimistis dan bisa membayar lebih dari nilai.
- `s19-c02` | Angka winner's curse? :: Nilai 100; tawaran 90, 110, 130; pemenang 130 rugi 30.
- `s19-c03` | Tiga cara mengurangi winner's curse? :: Tawar di bawah taksiran, tetapkan batas atas sebelum mulai, curigai kemenangan mudah.
- `s19-c04` | Definisi zero-sum? :: Keuntungan satu pihak adalah kerugian pihak lain.
- `s19-c05` | Matching pennies? :: Tidak ada strategi murni stabil; acak dengan peluang 1/2 membuatmu tidak bisa dieksploitasi.
- `s19-c06` | Mengapa jangan menganggap semua zero-sum? :: Kebanyakan hidup bukan zero-sum; sikap kompetitif menghilangkan peluang kerja sama dan menaikkan biaya.
- `s19-c07` | Komitmen kepada diri masa depan? :: Permainan antara dirimu sekarang dan nanti; alatnya aturan tertulis, penalti, pengaturan lingkungan, akuntabilitas pihak ketiga.
- `s19-c08` | Tiga pertanyaan uji etika? :: Nyamankah bila langkahku terlihat; tetap baikkah bagi pihak lain bila tahu semua; apakah aku memakai kelemahan atau menciptakan nilai.

### Latihan terapan
1. Ingat satu keputusan di mana kamu "menang" dengan mudah (tawaran diterima, harga disetujui). Apakah itu tanda kamu terlalu optimistis?
2. Pilih satu situasi yang kamu anggap zero-sum. Apakah ada cara memperbesar nilai bersama?
3. Tulis satu aturan tertulis atau pengaturan lingkungan yang melindungi dirimu nanti dari keputusan dirimu saat ini.

### Simulator
SIM-10 (Kutukan Pemenang), SIM-11 (Matching Pennies dan formulir "Tiga pertanyaan sebelum call lagi").

### Batasan dan catatan
Angka adalah ilustrasi. Sebagian kerangka (uji etika tiga pertanyaan, pertanyaan audit reputasi) adalah rangkuman penyusun file dari semangat panduan; Claude Code harus menandainya **[contoh tambahan]** di UI.

---

## SESI 20: Game Theory 5, Praktik, Audit Keputusan, dan Penutup

**Tahap:** 4 Strategi dan interaksi | **Sumber:** panduan game theory, bab 24 sampai 33 menurut pemetaan penyusun (uji lapangan 7 hari, audit keputusan 10 menit, kesalahan umum, glosarium, kesimpulan, audit sumber). **Peringatan untuk Claude Code:** teks asli daftar "empat tuas" dan "sepuluh kesalahan" tidak tersimpan utuh di ringkasan penyusun. Versi di bawah ditulis ulang penyusun sebagai ringkasan semangat panduan dan semuanya bertanda **[contoh tambahan]**. Tampilkan tanda itu di UI.

### Tujuan
Mengubah teori menjadi kebiasaan: audit keputusan sepuluh menit, uji lapangan tujuh hari, dan daftar kesalahan yang paling sering terjadi.

### Teori

**Ekspektasi sebagai asumsi, bukan fakta.**
Angka-angka di panduan, termasuk panel skenario stag hunt (p = 0,6 memberi 2,4; p = 0,3 memberi 1,2), adalah asumsi untuk melatih penalaran. Cara memakainya dengan jujur: tulis taksiranmu sebagai asumsi, uji apakah keputusan bertahan bila taksiran salah wajar, dan bila peluang tak bisa ditaksir dengan bertanggung jawab, pakai skenario (kooperatif, buruk, paling mungkin) dan cari kerugian yang tak bisa dibalik.

**Empat tuas mengubah permainan [contoh tambahan].**
Bila hasil permainan buruk, jangan hanya menekan lawan; ubah permainannya lewat satu dari empat tuas:
1. *Imbalan:* ubah untung dan rugi (insentif, penalti, bagi hasil).
2. *Informasi:* ubah siapa tahu apa (transparansi, sinyal mahal, verifikasi).
3. *Waktu dan pengulangan:* buat masa depan berarti (kontrak berkelanjutan, reputasi, tahap).
4. *Aturan dan urutan:* ubah siapa bergerak dulu, komitmen, atau pihak yang terlibat.

**Audit keputusan sepuluh menit [contoh tambahan].**
Untuk satu keputusan yang melibatkan orang lain, isi dalam sepuluh menit:
1. Tulis keputusan dan pihak lain yang terlibat.
2. Tujuh pertanyaan peta permainan (SESI 16), satu baris tiap jawaban.
3. Strategi dominan atau ancaman tak terpercaya apa yang ada?
4. Apa BATNA-ku, reservation point-ku, dan taksiran milik mereka?
5. Apakah ini sekali main atau berulang? Berapa berartinya masa depan?
6. Informasi apa yang tidak simetris? Sinyal apa yang bisa kuperiksa?
7. Taksiran peluang apa yang kupakai? Tulis sebagai asumsi dan uji bila salah wajar.
8. Tuas mana dari empat tuas yang bisa kuubah?
9. Uji etika (SESI 19).
10. Tulis satu langkah berikutnya dan satu tanggal tinjau.

**Uji lapangan tujuh hari [contoh tambahan].**
Selama satu minggu, tiap hari pilih satu interaksi (rapat, negosiasi kecil, permintaan bantuan) dan beri nama permainannya dalam satu kalimat. Hari 1 sampai 2: peta permainan. Hari 3 sampai 4: cari insentif dan sinyal. Hari 5: tulis satu ancaman atau janji dan uji kepercayaannya. Hari 6: tulis BATNA untuk satu situasi. Hari 7: tinjau, apa yang paling mengubah caramu bertindak? Catat di Jurnal dan tinjau pada hari ke-14.

**Sepuluh kesalahan umum [contoh tambahan].**
1. Menganggap angka ilustrasi sebagai data nyata.
2. Menganggap semua situasi zero-sum.
3. Menyalahkan orang, bukan menganalisis struktur.
4. Percaya ancaman yang merugikan pengancam sendiri.
5. Mengancam tanpa komitmen terpercaya.
6. Mengabaikan BATNA sebelum bernegosiasi.
7. Menerima angka pertama lawan tanpa jangkar sendiri.
8. Menganggap omongan murah sebagai bukti.
9. Mengabaikan pengulangan dan reputasi.
10. Memakai teori untuk memanipulasi, bukan untuk menciptakan nilai.

**Penutup panduan.** Intinya: dalam situasi yang melibatkan orang lain, hasilmu bergantung pada pilihan mereka, jadi petakan permainannya, tanya apa yang mereka inginkan dan ketahui, dan cari tuas yang bisa kamu ubah. Teori ini membantu berpikir, bukan menggantikan penilaian.

**Audit sumber panduan.** Panduan menyebut rujukan [1] sampai [9] (di antaranya Stanford Encyclopedia of Philosophy tentang Game Theory dan Prisoner's Dilemma, MIT OpenCourseWare 15.040 dan 15.025, kuliah Open Yale ECON-159, dan daftar periksa negosiasi Harvard PON). Claude Code harus membuka dan memverifikasi tautannya sebelum menampilkannya sebagai rujukan; penyusun file belum membukanya.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Angka panduan adalah asumsi untuk melatih penalaran; uji ketahanan keputusan terhadap taksiran yang salah.
2. Empat tuas: imbalan, informasi, waktu dan pengulangan, aturan dan urutan. [contoh tambahan]
3. Audit sepuluh menit memaksa pemetaan sebelum bertindak. [contoh tambahan]
4. Uji lapangan tujuh hari menanamkan kebiasaan memberi nama permainan. [contoh tambahan]
5. Kesalahan paling mahal: menyalahkan orang, mempercayai ancaman kosong, mengabaikan BATNA.
6. Teori untuk berpikir, bukan menggantikan penilaian.

### Pertanyaan tulis ulang
"Tanpa melihat teori: tulis empat tuas dan satu contoh tiap tuas dari situasi nyatamu. Lalu lakukan audit sepuluh menit pada satu keputusan yang akan kamu ambil minggu ini."

### Kuis
**K1.** Angka p = 0,6 dan p = 0,3 pada panel skenario paling tepat dianggap sebagai?
- A. Data pasar
- B. Asumsi untuk melatih penalaran
- C. Peluang pasti
- D. Prediksi
- **Jawaban: B.**

**K2.** Bila peluang tidak bisa ditaksir dengan bertanggung jawab, langkah yang dianjurkan?
- A. Tebak saja
- B. Pakai skenario (kooperatif, buruk, paling mungkin) dan cari kerugian yang tak bisa dibalik
- C. Hindari keputusan
- D. Gandakan taruhan
- **Jawaban: B.**

**K3.** Mana yang BUKAN salah satu tuas yang ditulis penyusun?
- A. Imbalan
- B. Informasi
- C. Aturan dan urutan
- D. Intimidasi
- **Jawaban: D.**

**K4.** Mengapa kesalahan "menyalahkan orang" mahal?
- A. Karena membuat lupa mendiagnosis struktur yang membuat hasil itu masuk akal
- B. Karena menghemat waktu
- C. Karena pasti benar
- D. Karena tidak berpengaruh
- **Jawaban: A.**

**K5.** Sebelum menampilkan tautan rujukan panduan di aplikasi, apa yang harus dilakukan?
- A. Menampilkannya apa adanya
- B. Memverifikasinya dengan membukanya
- C. Menghapus semua rujukan
- D. Mengubah isinya
- **Jawaban: B.**

### Kartu
- `s20-c01` | Status angka di panduan? :: Asumsi untuk melatih penalaran, bukan data terukur.
- `s20-c02` | Langkah bila peluang tidak bisa ditaksir? :: Pakai skenario kooperatif, buruk, dan paling mungkin; cari kerugian yang tak bisa dibalik.
- `s20-c03` | Empat tuas [contoh tambahan]? :: Imbalan, informasi, waktu dan pengulangan, aturan dan urutan.
- `s20-c04` | Sepuluh langkah audit keputusan [contoh tambahan]? :: Tulis keputusan dan pihak; tujuh pertanyaan peta; dominan atau ancaman; BATNA dan reservation point; sekali atau berulang; informasi dan sinyal; asumsi peluang; tuas; uji etika; langkah dan tanggal tinjau.
- `s20-c05` | Inti uji lapangan tujuh hari [contoh tambahan]? :: Tiap hari satu interaksi diberi nama permainannya; hari 6 tulis BATNA, hari 7 tinjau, tinjau ulang hari ke-14.
- `s20-c06` | Tiga kesalahan paling mahal? :: Menyalahkan orang bukan struktur, mempercayai ancaman kosong, mengabaikan BATNA.
- `s20-c07` | Pesan penutup? :: Petakan permainan, tanya apa yang mereka inginkan dan ketahui, cari tuas yang bisa diubah; teori membantu berpikir, bukan menggantikan penilaian.

### Latihan terapan
1. Lakukan audit sepuluh menit pada satu keputusan minggu ini dan simpan di Jurnal.
2. Mulai uji lapangan tujuh hari. Tulis tanggal mulai dan jadwal tinjau hari ke-14.

### Simulator
SIM-01 sampai SIM-12 tersedia untuk latihan ulang; SIM-12 (Log Prediksi) untuk mencatat asumsi peluang.

### Batasan dan catatan
Empat tuas, audit sepuluh menit, uji tujuh hari, dan daftar sepuluh kesalahan adalah rangkuman penyusun, bukan salinan panduan; verifikasi terhadap halaman asli sebelum mengajarkannya sebagai isi panduan.

---

## SESI 21: Poker 1, Tipe Pemain, Posisi, dan Ego

**Tahap:** 4 Strategi dan interaksi | **Sumber:** laporan "What Poker Teaches You About Life" (@ML_Philosophy, 10 halaman, 33 poin), halaman 1 sampai 3 dan 8 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file. Peringatan: istilah poker informal, angka adalah ilustrasi, materi edukatif dan bukan dorongan berjudi.

### Tujuan
Memakai poker sebagai laboratorium berpikir: membaca tipe orang, memahami bahwa posisi dan informasi memberi keunggulan, dan mengenali ego, sunk cost, serta tindakan di atas kata-kata.

### Teori

**Empat tipe pemain.**
- **Nit:** sangat selektif; hanya bermain tangan sangat kuat. Aman tetapi mudah dibaca dan sering melewatkan peluang.
- **Calling station:** terlalu sering menyamakan taruhan, jarang menaikkan atau melipat. Sulit digertak, tetapi membayar banyak.
- **Maniac:** menaikkan dan menggertak berlebihan. Menekan tetapi tidak stabil dan rentan bila dilawan dengan tenang.
- **Tight-aggressive (TAG):** selektif tetapi agresif saat bermain. Umumnya gaya paling seimbang.
Pelajaran hidup: orang punya kecenderungan stabil. Kenali kecenderunganmu sendiri dan kecenderungan lawan bicara; sesuaikan caramu dengan tipe di hadapanmu. **[contoh tambahan]** Dalam rapat: nit adalah yang menolak semua risiko, calling station yang menyetujui semua tanpa menilai, maniac yang menekan dengan klaim berlebihan, TAG yang selektif tetapi tegas.

**Posisi di meja.** Posisi berarti kapan kamu bertindak dibanding lawan. Yang bertindak belakangan melihat lebih banyak informasi sebelum memutuskan. Urutan umum: blinds (memasang taruhan awal, bertindak paling depan setelah kartu dibagikan, posisi paling sulit), UTG (Under the Gun, bertindak pertama pada putaran awal), middle position dan cutoff (di tengah dan menjelang akhir), button (terakhir bertindak, paling informatif). Pelajaran: dalam hidup, informasi sering datang bila kamu menunggu orang lain menunjukkan langkahnya lebih dulu; tetapi menunda juga ada biaya. Tanyakan siapa yang bertindak dulu dan apa yang sudah terlihat (SESI 16, pertanyaan 4).

**Sunk cost di meja.** Chip yang sudah masuk pot bukan milikmu lagi; keputusan berikutnya harus menilai masa depan saja (SESI 04). Pemain buruk melanjutkan karena "sudah terlanjur menaruh".

**Ego.** Ingin terlihat benar, membalas hinaan, atau membuktikan diri menggeser keputusan dari EV ke harga diri. **[contoh tambahan]** Tanda: kamu menjelaskan keputusan kepada penonton, bukan kepada angka.

**Tindakan di atas kata-kata (halaman 8).** Orang berbohong lewat kata, jarang lewat taruhan yang mahal. Pantau tindakan: apa yang orang bayar, risikokan, atau korbankan (SESI 18).

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Empat tipe: nit, calling station, maniac, TAG; kenali tipe sendiri dan lawan.
2. Posisi: bertindak belakangan memberi informasi lebih banyak.
3. Urutan: blinds, UTG, middle dan cutoff, button.
4. Sunk cost: nilai masa depan, bukan chip yang sudah masuk.
5. Ego menggeser keputusan dari EV ke harga diri.
6. Percayai tindakan mahal, bukan kata-kata.

### Pertanyaan tulis ulang
"Tanpa melihat teori: sebutkan empat tipe pemain dengan satu contoh dari kehidupan kerjamu, jelaskan keunggulan posisi, dan tulis satu situasi di mana egomu menggeser keputusanmu."

### Kuis
**K1.** Pemain selalu menyamakan taruhan dan jarang melipat. Tipe?
- A. Nit
- B. Calling station
- C. Maniac
- D. TAG
- **Jawaban: B.**

**K2.** Mengapa posisi di button menguntungkan?
- A. Karena bertindak terakhir sehingga melihat paling banyak informasi
- B. Karena kartu lebih baik
- C. Karena tidak ada taruhan
- D. Karena bertindak pertama
- **Jawaban: A.**

**K3.** Chip yang sudah masuk pot harus diperlakukan sebagai?
- A. Alasan terkuat untuk lanjut
- B. Sunk cost: yang dinilai hanya masa depan
- C. Milik lawan
- D. Cadangan
- **Jawaban: B.**

**K4.** Mana yang paling bisa dipercaya dari lawan?
- A. Kata-katanya
- B. Tindakan yang menelan biaya baginya
- C. Nadanya
- D. Reputasi tanpa bukti
- **Jawaban: B.**

### Kartu
- `s21-c01` | Nit? :: Pemain sangat selektif, hanya bermain tangan sangat kuat.
- `s21-c02` | Calling station? :: Terlalu sering menyamakan taruhan, jarang menaikkan atau melipat.
- `s21-c03` | Maniac? :: Menaikkan dan menggertak berlebihan.
- `s21-c04` | TAG? :: Tight-aggressive: selektif tetapi agresif saat bermain.
- `s21-c05` | Urutan posisi di meja? :: Blinds, UTG, middle position dan cutoff, button.
- `s21-c06` | Mengapa posisi belakang unggul? :: Melihat lebih banyak informasi sebelum memutuskan.
- `s21-c07` | Aturan tindakan vs kata? :: Percayai tindakan yang menelan biaya, bukan kata-kata.

### Latihan terapan
1. Tulis tipe yang paling mirip gayamu dalam rapat atau negosiasi. Apa risikonya dan apa yang kamu lewatkan?
2. Ingat satu keputusan di mana egomu ikut campur. Apa yang akan kamu lakukan bila tak ada yang melihat?

### Simulator
Tidak ada. (Formulir SIM-11 bisa dipakai untuk refleksi.)

### Batasan dan catatan
Rincian posisi dan deskripsi tipe dirangkum secara umum; cocokkan dengan halaman 1 sampai 3 dan 8 laporan asli. Bukan dorongan berjudi.

---

## SESI 22: Poker 2, Membaca Pola, Rentang, dan Informasi

**Tahap:** 4 Strategi dan interaksi | **Sumber:** laporan poker, halaman 4 sampai 6 menurut pemetaan penyusun (pot odds dan EV sudah dibahas di SESI 08). Peringatan: detail halaman 4 dan 5 tidak tersimpan utuh di ringkasan penyusun; isi di bawah mencakup yang tercatat dan tambahan bertanda **[contoh tambahan]**.

### Tujuan
Mengambil keputusan di bawah informasi tidak lengkap dengan memperkirakan rentang kemungkinan, bukan satu tebakan tunggal.

### Teori

**Pola dan rentang (ranges).**
Pemain kuat tidak menebak satu kartu lawan; mereka memperkirakan rentang tangan yang masuk akal berdasarkan tindakan lawan sejauh ini, lalu menyempitkannya seiring informasi baru. Pelajaran: ganti "dia pasti punya X" dengan "dia mungkin punya salah satu dari ini, dengan peluang kira-kira ini".
**[contoh tambahan] Terapan.** Saat menilai niat rekan atau lawan, tulis tiga hipotesis dengan perkiraan peluang, dan catat bukti yang akan menggeser peluang itu.

**Pola.** Perilaku berulang membocorkan informasi. Dua arah: (1) membaca pola orang lain (kapan mereka agresif, kapan pasif) tanpa menilai dari satu kejadian; (2) mengelola polamu sendiri agar tidak bisa dieksploitasi (SESI 19, matching pennies).

**Keputusan dari informasi tersedia.** Lanjutkan SESI 08: nilai pot odds, EV, dan variance sebelum memutuskan; jangan memutuskan karena rasa. **[contoh tambahan]** Tiga pertanyaan sebelum lanjut: (1) Apa rentang kemungkinan lawan? (2) Berapa peluangku dibanding harga yang kubayar? (3) Apakah aku memutuskan karena angka atau karena perasaan?

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Pikirkan rentang kemungkinan, bukan satu tebakan.
2. Perbarui rentang dengan tiap informasi baru (SESI 07).
3. Perilaku berulang membocorkan pola; baca pola orang lain dan kelola polamu sendiri.
4. Sebelum lanjut, bandingkan peluang dengan harga dan periksa apakah kamu memutuskan karena perasaan.

### Pertanyaan tulis ulang
"Tanpa melihat teori: jelaskan perbedaan 'menebak satu kartu' dan 'memperkirakan rentang', lalu terapkan pada satu orang yang sulit kamu baca di pekerjaanmu."

### Kuis
**K1.** Perbedaan menebak satu kartu dan memperkirakan rentang?
- A. Rentang menuntut kepastian
- B. Rentang menampung beberapa kemungkinan dengan peluang dan diperbarui bukti
- C. Sama saja
- D. Rentang tidak memakai informasi
- **Jawaban: B.**

**K2.** Mengapa polamu sendiri perlu dikelola?
- A. Agar tidak bisa dieksploitasi
- B. Agar lebih cepat
- C. Agar lebih murah
- D. Tidak perlu
- **Jawaban: A.**

**K3.** Mana pertanyaan sebelum lanjut yang BUKAN dari daftar?
- A. Apa rentang lawan?
- B. Apakah peluangku sebanding dengan harga?
- C. Apakah aku memutuskan karena angka atau perasaan?
- D. Siapa yang paling keras suaranya?
- **Jawaban: D.**

### Kartu
- `s22-c01` | Apa itu rentang (range)? :: Himpunan kemungkinan tangan lawan yang masuk akal berdasarkan tindakannya, yang diperbarui seiring informasi.
- `s22-c02` | Dua arah soal pola? :: Membaca pola orang lain tanpa menilai dari satu kejadian, dan mengelola polamu agar tidak bisa dieksploitasi.
- `s22-c03` | Tiga pertanyaan sebelum lanjut [contoh tambahan]? :: Apa rentang lawan; apakah peluangku sebanding dengan harga; apakah aku memutuskan karena angka atau perasaan.

### Latihan terapan
1. Pilih satu orang yang perilakunya tak jelas. Tulis tiga hipotesis dengan peluang dan satu bukti yang akan menggesernya.
2. Cek apakah ada pola kebiasaanmu yang mudah ditebak orang lain dan merugikanmu.

### Simulator
SIM-03 (Pot Odds dan EV), SIM-12 (Log Prediksi).

### Batasan dan catatan
Sesi ini sengaja ringkas karena detail halaman 4 dan 5 tidak terverifikasi. Claude Code: sebelum mengajarkan lebih dalam, minta pengguna menyertakan ulang halaman asli. Bukan dorongan berjudi.

---

## SESI 23: Poker 3, Audit Meja Lima Poin

**Tahap:** 4 Strategi dan interaksi | **Sumber:** laporan poker, halaman 10 (penutup). Lima poin audit asli tidak tersimpan utuh di ringkasan penyusun. Versi di bawah adalah rangkuman penyusun yang menggabungkan seluruh sesi dan bertanda **[contoh tambahan]**; ganti dengan teks asli bila tersedia.

### Tujuan
Mengubah pelajaran poker menjadi daftar periksa lima poin sebelum keputusan penting.

### Teori

**Audit meja lima poin [contoh tambahan].**
1. **Posisi dan informasi:** Siapa bertindak dulu? Apa yang sudah kuketahui, dan apa yang belum? (SESI 16, 21)
2. **Pemain dan rentang:** Siapa lawanku dan tipe apa mereka? Apa rentang kemungkinan mereka? (SESI 21, 22)
3. **Peluang dan harga:** Apa EV-nya? Berapa pot odds-ku? Apakah ini keputusan yang akan kuambil seribu kali? (SESI 08)
4. **Keadaanku:** Apakah aku tilt, bertindak karena ego, atau mengejar kerugian? Apakah bankroll-ku (uang, energi, kesehatan, reputasi) aman bila aku salah? (SESI 09)
5. **Reputasi dan jangka panjang:** Bagaimana langkah ini terlihat bagi orang yang akan bertemu aku lagi? Apakah aku siap menilai keputusan ini dari prosesnya, bukan hasilnya? (SESI 08, 17)

**Penutup.** Poker mengajarkan menilai keputusan dari proses, mengelola risiko agar bertahan, dan membaca orang lewat tindakan. Itu bukan izin untuk berjudi.

### Angka dan fakta kunci
Tidak ada angka kunci pada sesi ini. Claude Code: jangan menambah angka.

### Poin kunci
1. Audit lima poin: posisi dan informasi; pemain dan rentang; peluang dan harga; keadaan sendiri; reputasi dan jangka panjang. [contoh tambahan]
2. Nilai keputusan dari proses, bukan hasil.
3. Jaga bankroll agar tetap bermain.

### Pertanyaan tulis ulang
"Tanpa melihat teori: tulis lima poin audit dan terapkan pada satu keputusan penting yang sedang kamu hadapi."

### Kuis
**K1.** Mana yang termasuk lima poin audit?
- A. Peluang dan harga
- B. Siapa yang paling keras bicara
- C. Jam makan siang
- D. Warna kartu
- **Jawaban: A.**

**K2.** Poin keadaanku mengingatkan pada?
- A. Tilt, ego, dan bankroll
- B. Pot odds saja
- C. Zero-sum
- D. Focal point
- **Jawaban: A.**

### Kartu
- `s23-c01` | Lima poin audit meja [contoh tambahan]? :: Posisi dan informasi; pemain dan rentang; peluang dan harga; keadaanku; reputasi dan jangka panjang.
- `s23-c02` | Pesan penutup poker? :: Nilai keputusan dari proses, kelola risiko agar bertahan, baca orang lewat tindakan.

### Latihan terapan
1. Lakukan audit lima poin pada satu keputusan yang akan datang dan simpan di Jurnal.

### Simulator
SIM-11 (formulir "Tiga pertanyaan sebelum call lagi").

### Batasan dan catatan
Daftar lima poin adalah rangkuman penyusun. Verifikasi terhadap halaman 10 laporan asli. Bukan dorongan berjudi.

---

# LAMPIRAN

## Lampiran A: Glosarium
- **Anchoring:** angka pertama menarik estimasi (SESI 04).
- **BATNA:** pilihan terbaik bila negosiasi gagal (SESI 18).
- **Bankroll:** cadangan yang menjaga kamu tetap bermain (SESI 09).
- **Base rate:** peluang awal suatu kejadian sebelum bukti baru (SESI 07).
- **Cheap talk:** pernyataan tanpa biaya dan tanpa verifikasi (SESI 18).
- **Confirmation bias:** mencari yang membenarkan keyakinan (SESI 04).
- **Dominant strategy:** pilihan terbaik apa pun yang dilakukan lawan (SESI 16).
- **EV:** nilai rata-rata keputusan bila diulang (SESI 08).
- **Focal point:** opsi menonjol untuk koordinasi (SESI 16).
- **Free riding:** menikmati manfaat bersama tanpa menyumbang (SESI 12).
- **Nash equilibrium:** tak ada pemain untung mengubah pilihan sendirian (SESI 16).
- **Outcome bias:** menilai keputusan dari hasil (SESI 08).
- **Reservation point:** batas terburuk yang masih diterima (SESI 18).
- **Sunk cost:** biaya yang sudah keluar dan tidak bisa kembali (SESI 04, 21).
- **Tilt:** keputusan emosional setelah ada yang salah (SESI 09).
- **Variance:** ayunan hasil jangka pendek di sekitar rata-rata (SESI 08).
- **Winner's curse:** pemenang lelang membayar lebih dari nilai (SESI 19).
- **ZOPA:** zona kesepakatan yang mungkin (SESI 18).

## Lampiran B: Rujukan studi (verifikasi sebelum ditampilkan)
Penyusun file belum membuka semua rujukan di bawah. Claude Code harus memverifikasi tautan dan tidak menampilkan yang gagal diverifikasi.
- Maguire dkk. (2000), PNAS; PubMed Central PMC18253.
- Roediger & Karpicke (2006), Psychological Science; PubMed 16507066.
- Cepeda dkk. (2006), Psychological Bulletin; PubMed 16719566.
- Cepeda dkk. (2008), Psychological Science; PubMed 19076480.
- Yoo dkk. (2007), Nature Neuroscience; PubMed 17293859.
- Dunlosky dkk. (2013), Psychological Science in the Public Interest (psychologicalscience.org).
- Studi bias lain (Tversky & Kahneman 1974; Arkes & Blumer 1985; Wason 1960; Buehler dkk. 1994; Kruger & Dunning 1999; Festinger 1957; Baumeister dkk. 2001; dst.) disebut sesuai kartu @ML_Philosophy tanpa tautan.
- Game theory: rujukan [1] sampai [9] di panduan (SEP, MIT OCW 15.040 dan 15.025, Open Yale ECON-159, Harvard PON).

## Lampiran C: Ditunda (jangan dibangun sekarang)
Tema yang sengaja tidak masuk 23 sesi: AI, Matematika, Mekanika Kuantum, Geopolitik, Biologi Evolusioner, dan 13 kartu bagian 2 dari daftar @shipranotes (Human Nature, Psychology, Shadow Work, Attachment Theory, Literature and Tragedy, Narrative Warfare, Semiotics, Stoicism, Existentialism, Comfort with Paradox, Emotional Regulation, Delusional Optimism, Shameless Self-Belief). Aplikasi tidak boleh memiliki fitur "tambah materi baru"; aturan ini menjaga fokus belajar.

## Lampiran D: Catatan jujur untuk Claude Code
1. Semua angka adalah ilustrasi, bukan data terukur, kecuali yang dikutip dari studi bernama.
2. Bagian bertanda **[contoh tambahan]** adalah tambahan penyusun file dan harus ditampilkan dengan tanda itu.
3. Beberapa bagian (SESI 20 empat tuas dan sepuluh kesalahan; SESI 22; SESI 23) tidak bersumber utuh dan perlu dicocokkan dengan materi asli sebelum diajarkan sebagai isi sumber.
4. Pemetaan nomor bab ke sesi game theory adalah rencana penyusun.
5. Jangan menambahkan fakta, angka, atau tautan yang tidak ada di file ini.
