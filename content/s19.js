// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s19"] = {
  "id": "s19",
  "num": 19,
  "title": "Game Theory 4, Kutukan Pemenang, Zero-Sum, Karier, dan Etika",
  "stage": "4 Strategi dan interaksi",
  "source": "panduan game theory, bab 17 sampai 23 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Menghindari kutukan pemenang, mengenali permainan zero-sum dan acak, menerapkan permainan ke karier dan reputasi, dan mengetahui batas serta etika menggunakan strategi.",
  "theory": [
    {
      "h": "Winner's curse (kutukan pemenang).",
      "md": "Dalam lelang di mana nilai sebenarnya sama bagi semua tetapi tiap penawar punya taksiran berbeda, pemenang cenderung penawar yang paling optimistis, dan bisa membayar lebih dari nilai. Ilustrasi (angka karangan): nilai sebenarnya 100. Tiga penawar menaksir dan menawar 90, 110, dan 130. Pemenang adalah 130 dan membayar 130 untuk sesuatu yang bernilai 100, yaitu rugi 30 (100 − 130 = −30). Pelajaran: menang di lelang adalah informasi, yaitu bahwa taksiranmu mungkin yang tertinggi. Cara mengurangi: tawar di bawah taksiranmu, sesuai seberapa banyak orang bersaing; tetapkan batas atas sebelum mulai; curigai kemenangan yang terlalu mudah. **[contoh tambahan]** Berlaku pada rekrutmen (menawar gaji tinggi karena persaingan) atau akuisisi proyek."
    },
    {
      "h": "Zero-sum dan matching pennies.",
      "md": "Zero-sum: keuntungan satu pihak adalah kerugian pihak lain. Tidak ada kerja sama yang menciptakan nilai bersama. Matching pennies (ilustrasi): dua pemain memilih Kepala atau Ekor; bila sama, pemain A menang, bila beda, pemain B menang. Tidak ada strategi murni yang stabil: bila kamu dapat ditebak, lawan memanfaatkannya. Solusinya acak: memilih tiap sisi dengan peluang 1/2 membuatmu tidak bisa dieksploitasi. Pelajaran: dalam permainan murni kompetitif yang berulang, jangan ada pola yang bisa dibaca. **[contoh tambahan]** Waspada: sebagian besar situasi hidup bukan zero-sum; menganggap semua sebagai kompetisi menghilangkan peluang kerja sama dan menaikkan biaya (SESI 17)."
    },
    {
      "h": "Karier, hubungan, reputasi, dan komitmen kepada diri masa depan.",
      "md": "Ide panduan: banyak keputusan hidup adalah permainan berulang dengan orang yang sama atau jaringan yang saling bicara. Reputasi dibangun lewat tindakan konsisten yang mahal bila dipalsukan. Komitmen kepada diri masa depan adalah permainan antara dirimu sekarang dan dirimu nanti, yang kepentingannya bisa berbeda (menunda vs menyesal). Alat: aturan tertulis, penalti, pengaturan lingkungan, dan akuntabilitas pihak ketiga (SESI 10 tentang default).\n**[contoh tambahan]** Pertanyaan audit: \"Siapa yang akan bertemu aku lagi? Apa yang mereka ketahui tentangku? Tindakan apa yang membuatku sulit berbohong kepada diriku nanti?\""
    },
    {
      "h": "Batas kekuatan dan uji etika.",
      "md": "Teori permainan membantu diagnosis dan perancangan, bukan pembenar manipulasi. Batas: model menyederhanakan, angka diperkirakan, pemain nyata punya emosi dan norma. Uji etika (versi ringkas): (1) Apakah aku nyaman bila langkahku terlihat oleh pihak lain? (2) Apakah kesepakatannya tetap baik bagi pihak lain bila mereka tahu seluruh informasi? (3) Apakah aku memakai kelemahan orang, atau menciptakan nilai bersama? Bila jawaban pertama atau kedua \"tidak\", itu tanda bahaya."
    }
  ],
  "facts": [
    "Winner's curse: nilai 100; tawaran 90, 110, 130; pemenang 130 rugi 30.",
    "Matching pennies: peluang 1/2."
  ],
  "factsNote": "",
  "keyPoints": [
    "Pemenang lelang nilai-bersama cenderung penaksir paling optimistis; menang bisa berarti membayar terlalu tinggi.",
    "Kurangi dengan menawar di bawah taksiran, menetapkan batas atas, dan mencurigai kemenangan mudah.",
    "Zero-sum: untung satu pihak adalah rugi pihak lain; matching pennies tidak punya strategi murni stabil; acak 1/2 tidak bisa dieksploitasi.",
    "Kebanyakan hidup bukan zero-sum.",
    "Reputasi dan komitmen diri masa depan adalah permainan berulang.",
    "Teori permainan untuk diagnosis, bukan manipulasi; gunakan uji etika."
  ],
  "recallPrompt": "Tanpa melihat teori: jelaskan winner's curse dengan angka 90/110/130, jelaskan mengapa matching pennies menuntut acak, lalu tulis tiga pertanyaan uji etikamu sebelum memakai strategi dalam negosiasi.",
  "quiz": [
    {
      "q": "Nilai sebenarnya 100; tiga penawar menawar 90, 110, 130. Berapa hasil bersih pemenang?",
      "options": [
        "+30",
        "0",
        "−30",
        "−10"
      ],
      "answer": 2,
      "why": "100 − 130 = −30."
    },
    {
      "q": "Mengapa menang lelang bisa menjadi kabar buruk?",
      "options": [
        "Karena tidak ada hadiah",
        "Karena menang menunjukkan taksiranmu mungkin yang paling optimistis",
        "Karena lelang ilegal",
        "Karena selalu seri"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Pada matching pennies, strategi yang tidak bisa dieksploitasi?",
      "options": [
        "Selalu Kepala",
        "Memilih tiap sisi dengan peluang 1/2",
        "Bergantian pasti",
        "Meniru lawan"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Mana contoh situasi yang BUKAN zero-sum?",
      "options": [
        "Dua tim membagi kue tetap tanpa memperbesarnya",
        "Dua perusahaan bekerja sama membuat produk yang menguntungkan keduanya",
        "Satu kursi terakhir diperebutkan",
        "Satu penghargaan untuk satu orang"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Tanda bahaya uji etika?",
      "options": [
        "Aku nyaman bila langkahku terlihat",
        "Aku tidak nyaman bila langkahku terlihat pihak lain",
        "Kesepakatan baik bagi dua pihak",
        "Aku menciptakan nilai bersama"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s19-c01",
      "front": "Apa itu winner's curse?",
      "back": "Pemenang lelang nilai-bersama cenderung penaksir paling optimistis dan bisa membayar lebih dari nilai."
    },
    {
      "id": "s19-c02",
      "front": "Angka winner's curse?",
      "back": "Nilai 100; tawaran 90, 110, 130; pemenang 130 rugi 30."
    },
    {
      "id": "s19-c03",
      "front": "Tiga cara mengurangi winner's curse?",
      "back": "Tawar di bawah taksiran, tetapkan batas atas sebelum mulai, curigai kemenangan mudah."
    },
    {
      "id": "s19-c04",
      "front": "Definisi zero-sum?",
      "back": "Keuntungan satu pihak adalah kerugian pihak lain."
    },
    {
      "id": "s19-c05",
      "front": "Matching pennies?",
      "back": "Tidak ada strategi murni stabil; acak dengan peluang 1/2 membuatmu tidak bisa dieksploitasi."
    },
    {
      "id": "s19-c06",
      "front": "Mengapa jangan menganggap semua zero-sum?",
      "back": "Kebanyakan hidup bukan zero-sum; sikap kompetitif menghilangkan peluang kerja sama dan menaikkan biaya."
    },
    {
      "id": "s19-c07",
      "front": "Komitmen kepada diri masa depan?",
      "back": "Permainan antara dirimu sekarang dan nanti; alatnya aturan tertulis, penalti, pengaturan lingkungan, akuntabilitas pihak ketiga."
    },
    {
      "id": "s19-c08",
      "front": "Tiga pertanyaan uji etika?",
      "back": "Nyamankah bila langkahku terlihat; tetap baikkah bagi pihak lain bila tahu semua; apakah aku memakai kelemahan atau menciptakan nilai."
    }
  ],
  "apply": [
    "Ingat satu keputusan di mana kamu \"menang\" dengan mudah (tawaran diterima, harga disetujui). Apakah itu tanda kamu terlalu optimistis?",
    "Pilih satu situasi yang kamu anggap zero-sum. Apakah ada cara memperbesar nilai bersama?",
    "Tulis satu aturan tertulis atau pengaturan lingkungan yang melindungi dirimu nanti dari keputusan dirimu saat ini."
  ],
  "sims": [
    "sim11"
  ],
  "simsNote": "SIM-10 (Kutukan Pemenang), SIM-11 (Matching Pennies dan formulir \"Tiga pertanyaan sebelum call lagi\").",
  "caveats": "Angka adalah ilustrasi. Sebagian kerangka (uji etika tiga pertanyaan, pertanyaan audit reputasi) adalah rangkuman penyusun file dari semangat panduan, dan ditandai **[contoh tambahan]**."
};
