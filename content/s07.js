// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s07"] = {
  "id": "s07",
  "num": 7,
  "title": "Probability dan Gambler's Fallacy",
  "stage": "2 Peluang dan risiko",
  "source": "kartu @shipranotes 18 (Probability); kartu @ML_Philosophy 20 (Gambler's Fallacy); contoh perhitungan dari panduan game theory bab 27. Bagian bertanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Berpikir dalam peluang, memperbarui keyakinan dengan bukti, dan tidak menyamakan keberuntungan dengan kemampuan.",
  "theory": [
    {
      "h": "",
      "md": "**Probability: cara mengukur ketidakpastian.** Ia membantu memutuskan dengan informasi tidak lengkap dan mencegahmu tertipu oleh keberuntungan. Tiga pelajaran dari kartu:\n1. **Pikirkan dalam peluang, bukan kepastian.** Tanya seberapa mungkin sesuatu, bukan apakah itu akan terjadi.\n2. **Perbarui dengan bukti baru.** Ubah keyakinanmu begitu fakta datang.\n3. **Jangan menyamakan keberuntungan dengan kemampuan.** Hasil baik bisa datang dari keputusan buruk, dan sebaliknya.\nBuku rujukan: *Fooled by Randomness* (Taleb), *Superforecasting* (Tetlock & Gardner), *Thinking in Bets* (Annie Duke). Asal gagasan di kartu: Thomas Bayes (1763), *An Essay towards solving a Problem in the Doctrine of Chances*.\n\n**Gambler's Fallacy (Tversky & Kahneman, 1971; Chen, Moskowitz & Shue, 2016).** Setelah serangkaian hasil, kita merasa hasil sebaliknya \"sudah giliran\". Tetapi koin yang adil tidak punya ingatan. Chen dkk. menemukan hakim suaka, petugas kredit, dan wasit bisbol cenderung memutuskan berlawanan dengan keputusan mereka sendiri yang baru lalu. Tiga pelajaran:\n1. **Ingat: tiap percobaan baru.** Lemparan, putaran, dan dadu lalu tidak \"membayar kembali\".\n2. **Nilai tiap kasus sendiri.** Saat meninjau orang atau pekerjaan, jangan menyeimbangkannya dengan yang terakhir.\n3. **Curigai \"saya sudah giliran\".** Perasaan bahwa keberuntungan harus berbalik bukan bukti.\n\n**[contoh tambahan] Hitungan dasar.** Peluang lima kepala berturut-turut pada koin adil = (1/2)^5 = 1/32 (sekitar 3,1%). Tetapi setelah empat kepala, peluang kepala berikutnya tetap 1/2. Peluang rangkaian lengkap kecil, peluang langkah berikutnya tidak berubah.\n\n**[contoh tambahan] Memperbarui keyakinan (Bayes) pada contoh risiko.** Angka berikut ilustrasi. Misalkan 1% transaksi adalah penipuan; sistem peringatan menangkap 90% penipuan dan salah menandai 5% transaksi sah. Dari 10.000 transaksi: 100 penipuan, 90 tertangkap; 9.900 sah, 495 salah ditandai. Total peringatan 585, hanya 90 yang nyata: sekitar **15,4%**. Peringatan yang tampak akurat tetap sering salah bila kejadiannya jarang. Pelajaran: peluang awal (base rate) menentukan seberapa besar bukti baru boleh mengubah keyakinan.\n\n**Menimbang keyakinan dengan skenario (dari panduan game theory bab 27).** Bila peluang mitra memilih proyek sulit kamu taksir 60%, nilai harapan mencoba = 4 × 0,6 = 2,4 dibanding 2 untuk pilihan aman. Bila taksirannya 30%, nilainya 4 × 0,3 = 1,2. Ini perhitungan bersyarat dengan angka karangan, bukan peluang terukur. Tanyakan apakah pilihanmu bertahan terhadap kesalahan wajar pada taksiran itu. Bila peluang tak bisa ditaksir dengan bertanggung jawab, pakai skenario: respons kooperatif, respons buruk, respons paling mungkin, dan cari kerugian yang tak bisa dibalik."
    }
  ],
  "facts": [
    "Bayes 1763. Tversky & Kahneman 1971. Chen, Moskowitz & Shue 2016.",
    "[contoh tambahan] (1/2)^5 = 1/32; contoh peringatan penipuan 15,4%.",
    "4 × 0,6 = 2,4; 4 × 0,3 = 1,2; pembanding 2 (angka karangan)."
  ],
  "factsNote": "",
  "keyPoints": [
    "Berpikir dalam peluang: tanya seberapa mungkin, bukan apakah akan terjadi.",
    "Perbarui keyakinan saat bukti baru datang.",
    "Hasil baik tidak membuktikan keputusan baik, dan sebaliknya.",
    "Gambler's fallacy: hasil lalu tidak mengubah peluang percobaan independen berikutnya.",
    "Hakim, petugas kredit, dan wasit pun cenderung memutuskan berlawanan dengan keputusan terakhir mereka.",
    "Peluang awal (base rate) penting saat menilai bukti.",
    "Taksiran peluang adalah keyakinan, bukan fakta; uji ketahanan keputusan terhadap kesalahan taksiran."
  ],
  "recallPrompt": "Tanpa melihat teori: jelaskan perbedaan antara 'peluang lima kepala berturut-turut' dan 'peluang kepala berikutnya setelah empat kepala', lalu beri satu contoh dari pekerjaanmu di mana kamu bisa tergoda berpikir 'sudah giliran'.",
  "quiz": [
    {
      "q": "Tim audit tidak menemukan temuan besar selama lima kuartal. Seorang manajer berkata \"sudah waktunya ada temuan besar\". Kesalahan berpikir?",
      "options": [
        "Gambler's fallacy",
        "Halo effect",
        "Anchoring",
        "Planning fallacy"
      ],
      "answer": 0,
      "why": "Rangkaian tenang tidak menjadikan temuan besar \"terhutang\"."
    },
    {
      "q": "Koin adil keluar kepala empat kali. Peluang kepala pada lemparan berikutnya?",
      "options": [
        "1/32",
        "Lebih kecil dari 1/2",
        "1/2",
        "Lebih besar dari 1/2"
      ],
      "answer": 2,
      "why": "Tiap lemparan independen."
    },
    {
      "q": "Pada contoh peringatan penipuan (1% penipuan, tangkap 90%, salah tanda 5%), sekitar berapa persen peringatan yang benar-benar penipuan?",
      "options": [
        "90%",
        "95%",
        "Sekitar 15%",
        "1%"
      ],
      "answer": 2,
      "why": "Dari 585 peringatan, 90 nyata (sekitar 15,4%). Base rate rendah membuat banyak peringatan palsu."
    },
    {
      "q": "Seseorang menang besar pada taruhan yang dasar pemikirannya buruk. Pelajaran yang benar?",
      "options": [
        "Keputusannya baik karena hasilnya baik",
        "Hasil baik bisa datang dari keputusan buruk; jangan mengambil pelajaran dari hasil saja",
        "Ulangi taruhan yang sama",
        "Abaikan peluang"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s07-c01",
      "front": "Tiga pelajaran probability?",
      "back": "Berpikir dalam peluang bukan kepastian; perbarui dengan bukti baru; jangan samakan keberuntungan dengan kemampuan."
    },
    {
      "id": "s07-c02",
      "front": "Asal gagasan probability di kartu?",
      "back": "Thomas Bayes, 1763."
    },
    {
      "id": "s07-c03",
      "front": "Gambler's fallacy?",
      "back": "Merasa setelah satu rangkaian, hasil sebaliknya \"sudah giliran\", padahal koin adil tidak punya ingatan."
    },
    {
      "id": "s07-c04",
      "front": "Studi Chen, Moskowitz & Shue 2016?",
      "back": "Hakim suaka, petugas kredit, dan wasit bisbol cenderung memutuskan berlawanan dengan keputusan terakhir mereka sendiri."
    },
    {
      "id": "s07-c05",
      "front": "Tiga pelajaran gambler's fallacy?",
      "back": "Tiap percobaan baru; nilai tiap kasus sendiri; curigai \"saya sudah giliran\"."
    },
    {
      "id": "s07-c06",
      "front": "Peluang lima kepala berturut-turut vs peluang kepala berikutnya?",
      "back": "Lima berturut-turut = 1/32; kepala berikutnya setelah empat kepala tetap 1/2."
    },
    {
      "id": "s07-c07",
      "front": "Mengapa peringatan \"akurat 90%\" bisa sering salah?",
      "back": "Base rate rendah: contoh 1% penipuan, 5% salah tanda menghasilkan hanya sekitar 15% peringatan yang nyata."
    }
  ],
  "apply": [
    "Tulis satu keputusan terakhirmu yang hasilnya baik atau buruk. Nilai kualitas keputusannya dari informasi yang kamu punya saat itu, terpisah dari hasil.",
    "Tulis dua prediksi pekerjaan yang bisa dibuktikan salah, lengkap dengan peluang yakinmu (0 sampai 100%) dan tanggal cek, di simulator Log Prediksi."
  ],
  "sims": [
    "sim12"
  ],
  "simsNote": "SIM-12 (Log Prediksi), SIM-02 (Stag Hunt, untuk panel skenario 60% dan 30%).",
  "caveats": "Contoh Bayes dan angka skenario adalah ilustrasi, bukan data terukur. Kartu probability hanya memberi prinsip; rumus Bayes lengkap tidak dibahas di sumber."
};
