// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s16"] = {
  "id": "s16",
  "num": 16,
  "title": "Game Theory 1, Peta Permainan, Dilema, dan Keseimbangan",
  "stage": "4 Strategi dan interaksi",
  "source": "panduan game theory karya MentalityOfMenX (11 halaman, 33 subbab), bab 1 sampai 6 menurut pemetaan penyusun. Rujukan di panduan: [1] sampai [9] (lihat Lampiran). Penjelasan bertanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Menggambarkan sebuah situasi sebagai permainan, membaca matriks hasil, dan mengenali keseimbangan serta jebakan di dalamnya.",
  "theory": [
    {
      "h": "",
      "md": "**Peta tujuh pertanyaan.** Sebelum memilih langkah, diagnosis permainannya dengan tujuh pertanyaan: (1) Siapa pemainnya? (2) Apa pilihan tiap pemain? (3) Apa hasil yang diinginkan tiap pemain? (4) Siapa bergerak lebih dulu, atau bersamaan? (5) Apa yang diketahui tiap pemain? (6) Apakah permainan diulang? (7) Apakah ada cara membuat janji terpercaya atau mengubah aturan?\nAturan lapangan: diagnosis permainan, bukan orangnya. Bila hasilnya buruk, tanya dulu struktur apa yang membuat hasil itu masuk akal bagi tiap pemain.\n\n**Dilema tahanan (Prisoner's Dilemma).** Dua pemain, masing-masing memilih Kooperasi (K) atau Menghianati (H). Nilai hasil (angka ilustrasi, pemain baris dulu):\n\n| | Lawan K | Lawan H |\n|---|---|---|\n| **Saya K** | 3, 3 | 0, 5 |\n| **Saya H** | 5, 0 | 1, 1 |\n\nApa pun pilihan lawan, H memberimu lebih banyak (5 > 3 bila lawan K; 1 > 0 bila lawan H). Maka H adalah *strategi dominan* bagi keduanya, dan hasilnya (1, 1) lebih buruk bagi keduanya daripada (3, 3). Pelajaran: pilihan yang rasional secara individu bisa menghasilkan hasil yang buruk bersama. Ini struktur banyak situasi nyata: perang harga, lomba senjata, sumber daya bersama (hubungkan ke public good, SESI 12).\n\n**Nash equilibrium.** Kombinasi pilihan di mana tidak ada pemain yang untung dengan mengubah pilihannya sendiri sendirian, selama lainnya tetap. Pada dilema tahanan, (H, H) adalah satu-satunya Nash equilibrium. Ingat: equilibrium tidak berarti baik, hanya stabil. **[contoh tambahan]** Tes cepat: untuk tiap sel matriks, tanya \"bila saya sendiri berubah, apakah saya untung?\" Bila tidak ada yang untung, sel itu equilibrium.\n\n**Stag hunt (perburuan rusa) dan keyakinan.** Dua pemburu memilih Rusa (butuh kerja sama) atau Kelinci (aman, tidak butuh siapa pun). Hasil (ilustrasi): keduanya Rusa 4, 4; Rusa sendirian dan lawan Kelinci 0 untuknya dan 2 untuk lawan; keduanya Kelinci 2, 2.\n\n| | Lawan Rusa | Lawan Kelinci |\n|---|---|---|\n| **Saya Rusa** | 4, 4 | 0, 2 |\n| **Saya Kelinci** | 2, 0 | 2, 2 |\n\nAda dua equilibrium: (Rusa, Rusa) dan (Kelinci, Kelinci). Pilihan bergantung pada seberapa yakin kamu bahwa mitra memilih Rusa. Bila peluang mitra memilih Rusa adalah p, nilai harapan memilih Rusa = 4p, sedangkan Kelinci selalu 2. Rusa lebih baik bila 4p ≥ 2, yaitu p ≥ 0,5. Pada p = 0,6 nilainya 2,4; pada p = 0,3 nilainya 1,2. Pelajaran: dalam permainan koordinasi, keyakinan tentang orang lain adalah variabel kunci, dan mengurangi ketidakpastian (komunikasi, bukti kecil kepercayaan) mengubah hasil. Angka ini ilustrasi, bukan data terukur.\n\n**Titik fokus (focal points).** Ketika ada banyak equilibrium dan tidak bisa berkomunikasi, orang cenderung memilih opsi yang menonjol atau jelas bersama (Schelling). **[contoh tambahan]** Dua orang harus bertemu di sebuah kota tanpa berjanji; banyak yang memilih tempat paling terkenal pada jam siang. Terapan: buat kesepakatan menonjol dengan aturan sederhana, satu tempat, satu waktu, satu angka bulat."
    }
  ],
  "facts": [
    "Matriks dilema tahanan: 3,3 / 0,5 / 5,0 / 1,1.",
    "Stag hunt: 4,4 / 0,2 / 2,0 / 2,2; EU(Rusa) = 4p; ambang p = 0,5; p = 0,6 → 2,4; p = 0,3 → 1,2.",
    "Tujuh pertanyaan peta permainan."
  ],
  "factsNote": "",
  "keyPoints": [
    "Diagnosis permainan dengan tujuh pertanyaan; diagnosis struktur, bukan orang.",
    "Dilema tahanan: pengkhianatan adalah strategi dominan, tetapi hasil bersama (1,1) lebih buruk daripada kerja sama (3,3).",
    "Nash equilibrium: tidak ada pemain yang untung mengubah pilihan sendirian; stabil tidak berarti baik.",
    "Stag hunt: kerja sama bisa stabil; nilai bergantung pada keyakinan p tentang mitra; ambang p ≥ 0,5.",
    "Titik fokus membantu koordinasi tanpa komunikasi.",
    "Angka adalah ilustrasi."
  ],
  "recallPrompt": "Tanpa melihat teori: gambarkan dilema tahanan dengan angka, jelaskan mengapa H dominan namun hasilnya buruk, lalu hitung kapan stag hunt layak dicoba (ambang p). Terakhir, pilih satu situasi nyatamu dan jawab tujuh pertanyaan peta permainan.",
  "quiz": [
    {
      "q": "Pada matriks 3,3 / 0,5 / 5,0 / 1,1, apa strategi dominan?",
      "options": [
        "Kooperasi",
        "Menghianati",
        "Tidak ada",
        "Bergantian"
      ],
      "answer": 1,
      "why": "Apa pun pilihan lawan, H memberi lebih banyak (5 > 3 dan 1 > 0)."
    },
    {
      "q": "Berapa nilai harapan memilih Rusa bila peluang mitra memilih Rusa 60%?",
      "options": [
        "2",
        "2,4",
        "3",
        "4"
      ],
      "answer": 1,
      "why": "4 × 0,6 = 2,4, lebih besar dari 2 (Kelinci)."
    },
    {
      "q": "Pada p = 0,3, mana yang lebih masuk akal?",
      "options": [
        "Rusa, karena 1,2 > 2",
        "Kelinci, karena 2 > 1,2",
        "Sama saja",
        "Tidak bisa dihitung"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Mengapa (H, H) disebut Nash equilibrium meski hasilnya buruk?",
      "options": [
        "Karena terbaik bagi keduanya",
        "Karena tidak ada pemain yang untung dengan mengubah pilihan sendirian",
        "Karena pasti dipilih",
        "Karena dilarang"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Dua rekan harus memutuskan lokasi rapat tanpa bisa berkomunikasi. Alat yang membantu?",
      "options": [
        "Titik fokus: opsi yang menonjol bersama",
        "Strategi dominan",
        "Backward induction",
        "Zero-sum"
      ],
      "answer": 0,
      "why": ""
    },
    {
      "q": "Pernyataan mana yang tepat tentang stag hunt?",
      "options": [
        "Hanya ada satu equilibrium",
        "Ada dua equilibrium; hasil bergantung pada keyakinan tentang mitra",
        "Selalu berakhir pada Kelinci",
        "Selalu berakhir pada Rusa"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s16-c01",
      "front": "Tujuh pertanyaan peta permainan?",
      "back": "Siapa pemain; apa pilihan; apa hasil yang diinginkan; siapa bergerak dulu atau bersamaan; apa yang diketahui; apakah diulang; adakah cara membuat janji terpercaya atau mengubah aturan."
    },
    {
      "id": "s16-c02",
      "front": "Matriks dilema tahanan (ilustrasi)?",
      "back": "Keduanya K: 3,3; saya K lawan H: 0,5; saya H lawan K: 5,0; keduanya H: 1,1."
    },
    {
      "id": "s16-c03",
      "front": "Mengapa H dominan?",
      "back": "Apa pun pilihan lawan, H memberi lebih banyak, tetapi (H,H) = 1,1 lebih buruk bagi keduanya daripada (K,K) = 3,3."
    },
    {
      "id": "s16-c04",
      "front": "Definisi Nash equilibrium?",
      "back": "Tidak ada pemain yang untung mengubah pilihan sendirian selama lainnya tetap; stabil bukan berarti baik."
    },
    {
      "id": "s16-c05",
      "front": "Stag hunt dan ambang keyakinan?",
      "back": "Rusa bernilai 4p, Kelinci 2; Rusa layak bila p ≥ 0,5."
    },
    {
      "id": "s16-c06",
      "front": "Dua contoh hitungan stag hunt?",
      "back": "p = 0,6 → 2,4; p = 0,3 → 1,2."
    },
    {
      "id": "s16-c07",
      "front": "Titik fokus?",
      "back": "Opsi yang menonjol bersama yang dipilih orang untuk berkoordinasi tanpa komunikasi."
    },
    {
      "id": "s16-c08",
      "front": "Aturan lapangan diagnosis?",
      "back": "Diagnosis permainannya, bukan orangnya."
    }
  ],
  "apply": [
    "Pilih satu situasi nyata (negosiasi, proyek bersama, harga). Isi tujuh pertanyaan peta permainan dan gambar matriks kasarnya.",
    "Dalam satu kerja sama yang kamu pertimbangkan, taksir p (peluang mitra bekerja sama) dan hitung apakah p ≥ 0,5. Apa yang bisa kamu lakukan untuk menaikkan p dengan bukti, bukan harapan?"
  ],
  "sims": [
    "sim02"
  ],
  "simsNote": "SIM-01 (Dilema Tahanan dan Matriks), SIM-02 (Stag Hunt).",
  "caveats": "Semua angka adalah ilustrasi. Pemetaan nomor bab ke sesi ini adalah rencana penyusun; pengguna sebaiknya mencocokkan dengan halaman panduan asli bila ada selisih. Bagian titik fokus (Schelling) dan tes equilibrium sel adalah penjelasan umum, bukan angka dari panduan."
};
