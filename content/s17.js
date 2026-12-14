// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s17"] = {
  "id": "s17",
  "num": 17,
  "title": "Game Theory 2, Pengulangan, Reputasi, dan Berpikir ke Belakang",
  "stage": "4 Strategi dan interaksi",
  "source": "panduan game theory, bab 7 sampai 10 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Memahami mengapa kerja sama bisa bertahan bila ada masa depan, dan bagaimana melihat ke depan untuk memilih langkah sekarang.",
  "theory": [
    {
      "h": "Permainan berulang dan bayangan masa depan.",
      "md": "Dilema tahanan yang dimainkan sekali menghasilkan pengkhianatan. Bila pemain bertemu lagi dan peduli pada masa depan, kerja sama bisa stabil. Faktor diskonto δ (antara 0 dan 1) mengukur seberapa berharga masa depan dibanding sekarang; δ tinggi berarti masa depan penting.\nDengan hasil T = 5 (godaan), R = 3 (kerja sama), P = 1 (hukuman), S = 0 (korban), dan strategi yang menghukum pengkhianatan dengan pengkhianatan selamanya:\n- Nilai bila terus bekerja sama: V_koop = 3 / (1 − δ).\n- Nilai bila berkhianat sekarang lalu dibalas selamanya: V_deviasi = 5 + δ × 1 / (1 − δ).\n- Kerja sama bertahan bila V_koop ≥ V_deviasi, yaitu δ ≥ 0,5.\n**[contoh tambahan] Pemeriksaan.** Pada δ = 0,5: V_koop = 3 / 0,5 = 6; V_deviasi = 5 + 0,5 × 1 / 0,5 = 5 + 1 = 6. Sama; ini ambangnya. Pada δ = 0,8: V_koop = 15; V_deviasi = 5 + 0,8 × 5 = 9. Kerja sama menang. Pada δ = 0,2: V_koop = 3,75; V_deviasi = 5 + 0,2 × 1,25 = 5,25. Berkhianat menang.\nPelajaran: kerja sama tumbuh bila (a) bertemu lagi, (b) masa depan berarti, (c) pengkhianatan terdeteksi dan bisa dibalas. Angka ini ilustrasi.\n\n**Tit-for-tat.** Mulai dengan bekerja sama, lalu tiru langkah terakhir lawan. Kuat karena *baik* (mulai kooperatif), *tegas* (membalas pengkhianatan), *pemaaf* (kembali kooperatif bila lawan kembali), dan *jelas* (mudah dipahami lawan). Dalam turnamen Axelrod strategi sederhana ini unggul; batas: pada dunia dengan kesalahan atau salah baca, tit-for-tat bisa terjebak dalam saling balas, sehingga sedikit pemaafan membantu. **[contoh tambahan]** Kesimpulan praktis: jangan menjadi orang yang pertama berkhianat, balas dengan setara, dan beri jalan kembali.\n\n**Reputasi sebagai aset.** Dalam permainan berulang dengan banyak orang, reputasi memperpanjang bayangan masa depan: orang yang tak kamu temui lagi bisa mendengar tentangmu. Mengorbankan reputasi demi satu keuntungan cepat biasanya mahal (lihat SESI 08 tentang table image)."
    },
    {
      "h": "Backward induction (berpikir dari akhir).",
      "md": "Untuk permainan bergerak bergantian, mulai dari langkah terakhir, tentukan apa yang rasional di sana, lalu mundur. Contoh *entry game* (ilustrasi): Perusahaan baru memilih Masuk atau Tidak Masuk. Bila Tidak Masuk, hasil (0 untuk pendatang, 3 untuk petahana). Bila Masuk, petahana memilih Melawan (−1 untuk pendatang, 0 untuk petahana) atau Mengakomodasi (2 untuk pendatang, 2 untuk petahana). Mundur: bila pendatang masuk, petahana lebih suka Mengakomodasi (2 > 0). Mengetahui itu, pendatang memilih Masuk (2 > 0). Ancaman \"Saya akan melawan\" tidak terpercaya, karena saat saatnya tiba melawan merugikan petahana sendiri.\nPelajaran: ancaman dan janji hanya berarti bila terpercaya. Ketika kamu membaca ancaman lawan, tanya apakah melaksanakannya masih menguntungkan bagi mereka saat itu tiba.\n\n**Komitmen yang terpercaya.** Untuk membuat ancaman atau janji terpercaya, ubah insentifmu sendiri: kontrak dengan penalti, investasi yang tak bisa ditarik, taruhan publik, atau aturan yang mengikat tangan. **[contoh tambahan]** Kunci pintu jadwal: mengumumkan tenggat kepada orang yang akan menagih membuat penundaan lebih mahal. Komitmen terhadap diri masa depan bekerja sama; lihat SESI 19."
    }
  ],
  "facts": [
    "Hasil: T5, R3, P1, S0.",
    "V_koop = 3/(1−δ); V_deviasi = 5 + δ/(1−δ); kerja sama bertahan bila δ ≥ 0,5.",
    "Pemeriksaan: δ = 0,5 → 6 vs 6; δ = 0,8 → 15 vs 9; δ = 0,2 → 3,75 vs 5,25.",
    "Entry game: Tidak Masuk (0,3); Masuk lalu Melawan (−1,0) atau Mengakomodasi (2,2)."
  ],
  "factsNote": "",
  "keyPoints": [
    "Satu kali main mengarah pada pengkhianatan; pengulangan dan masa depan yang berarti mendukung kerja sama.",
    "Kerja sama bertahan bila δ ≥ 0,5 pada angka ilustrasi.",
    "Tit-for-tat: baik, tegas, pemaaf, jelas.",
    "Reputasi memperpanjang bayangan masa depan.",
    "Backward induction: mulai dari akhir, lalu mundur.",
    "Ancaman tak terpercaya bila melaksanakannya merugikan pengancam.",
    "Komitmen terpercaya mengubah insentif sendiri."
  ],
  "recallPrompt": "Tanpa melihat teori: tulis rumus V_koop dan V_deviasi, tunjukkan mengapa ambangnya δ = 0,5, lalu selesaikan entry game dengan backward induction dan jelaskan mengapa ancaman petahana tidak terpercaya.",
  "quiz": [
    {
      "q": "Pada contoh, kerja sama bertahan bila δ minimal berapa?",
      "options": [
        "0,2",
        "0,5",
        "0,8",
        "1"
      ],
      "answer": 1,
      "why": "V_koop = V_deviasi pada δ = 0,5 (6 = 6)."
    },
    {
      "q": "Pada δ = 0,2, mana yang lebih besar?",
      "options": [
        "V_koop (3,75)",
        "V_deviasi (5,25)",
        "Sama",
        "Tidak bisa dihitung"
      ],
      "answer": 1,
      "why": "Masa depan kurang berarti, jadi berkhianat menang."
    },
    {
      "q": "Pada entry game, apa langkah petahana setelah pendatang masuk?",
      "options": [
        "Melawan, karena 0 > 2",
        "Mengakomodasi, karena 2 > 0",
        "Keluar",
        "Tidak ada pilihan"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Mengapa ancaman \"saya akan melawan\" tidak terpercaya?",
      "options": [
        "Karena petahana tidak kuat",
        "Karena saat saatnya tiba, melawan memberi petahana 0 sedangkan mengakomodasi 2",
        "Karena pendatang tidak percaya apa pun",
        "Karena aturan melarang"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Mana sifat tit-for-tat yang BUKAN dari daftar?",
      "options": [
        "Baik",
        "Tegas",
        "Pemaaf",
        "Berkhianat lebih dulu"
      ],
      "answer": 3,
      "why": ""
    },
    {
      "q": "Cara paling langsung membuat janji terpercaya?",
      "options": [
        "Berjanji lebih keras",
        "Mengubah insentif sendiri (penalti, investasi tak bisa ditarik, komitmen publik)",
        "Mengancam lebih sering",
        "Menunggu"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s17-c01",
      "front": "Hasil ilustrasi permainan berulang?",
      "back": "T = 5, R = 3, P = 1, S = 0."
    },
    {
      "id": "s17-c02",
      "front": "Rumus V_koop?",
      "back": "3 / (1 − δ)."
    },
    {
      "id": "s17-c03",
      "front": "Rumus V_deviasi?",
      "back": "5 + δ / (1 − δ), yaitu 5 sekarang lalu 1 selamanya."
    },
    {
      "id": "s17-c04",
      "front": "Ambang kerja sama?",
      "back": "δ ≥ 0,5 (pada angka ilustrasi)."
    },
    {
      "id": "s17-c05",
      "front": "Empat sifat tit-for-tat?",
      "back": "Baik, tegas, pemaaf, jelas."
    },
    {
      "id": "s17-c06",
      "front": "Apa itu backward induction?",
      "back": "Mulai dari langkah terakhir, tentukan pilihan rasional, lalu mundur."
    },
    {
      "id": "s17-c07",
      "front": "Entry game, hasilnya?",
      "back": "Tidak Masuk (0,3); Masuk lalu Melawan (−1,0) atau Mengakomodasi (2,2); petahana akan mengakomodasi, pendatang masuk."
    },
    {
      "id": "s17-c08",
      "front": "Kapan ancaman terpercaya?",
      "back": "Bila melaksanakannya masih menguntungkan pengancam saat tiba waktunya, atau bila ia telah mengikat dirinya."
    },
    {
      "id": "s17-c09",
      "front": "Empat cara membuat komitmen terpercaya?",
      "back": "Kontrak dengan penalti, investasi yang tak bisa ditarik, taruhan atau pengumuman publik, aturan yang mengikat tangan."
    }
  ],
  "apply": [
    "Pilih satu hubungan kerja jangka panjang. Apakah masa depan berarti (δ tinggi) bagi kedua pihak? Apa yang bisa kamu lakukan agar pengkhianatan lebih mudah terdeteksi dan dibalas dengan setara?",
    "Pikirkan satu ancaman yang pernah kamu terima atau ucapkan. Selesaikan dengan backward induction: apakah melaksanakannya menguntungkan pengancam?"
  ],
  "sims": [
    "sim01",
    "sim08"
  ],
  "simsNote": "SIM-05 (Permainan Berulang, δ), SIM-06 (Backward Induction, Entry Game).",
  "caveats": "Rumus dan angka adalah ilustrasi dengan strategi \"balas selamanya\" (grim trigger), versi sederhana. Hasil turnamen Axelrod disebut secara umum; verifikasi detail bila akan dikutip."
};
