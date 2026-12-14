# Belajar Self Development

Alat latihan mengingat (tulis ulang, kuis, ulasan terjadwal, simulator, jurnal). Semua data tersimpan lokal di browser.

## Memakai

- Buka `index.html` langsung dari berkas (tanpa server), atau
- jalankan `node build.mjs` lalu bagikan satu berkas `dist/index.html`.

Data ada di `localStorage` kunci `belajar_v1` per browser. Cadangkan lewat Pengaturan, Ekspor JSON.

## Perintah

```powershell
node tools/convert.mjs source/master.md content all   # buat ulang content/sNN.js dari sumber
node build.mjs                                         # dist/index.html mandiri
node --test tests/srs.test.mjs tests/content.test.mjs tests/sims.test.mjs tests/build.test.mjs
```

## Catatan

- `source/master.md` adalah sumber kebenaran konten. Jangan edit `content/sNN.js` dengan tangan; ubah sumber lalu jalankan konverter.
- Jadwal ulang adalah usulan, angka simulator adalah ilustrasi, materi ini edukasi dan bukan nasihat keuangan atau hukum.
