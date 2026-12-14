// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s18"] = {
  "id": "s18",
  "num": 18,
  "title": "Game Theory 3, Sinyal, Informasi, dan Negosiasi",
  "stage": "4 Strategi dan interaksi",
  "source": "panduan game theory, bab 11 sampai 16 menurut pemetaan penyusun. Penjelasan bertanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Membaca dan mengirim sinyal yang kredibel, menimbang omongan murah, dan menyusun negosiasi dari alternatif terbaik (BATNA) dan zona kesepakatan (ZOPA).",
  "theory": [
    {
      "h": "",
      "md": "**Informasi tidak simetris.** Satu pihak tahu lebih banyak (kualitas diri, kondisi barang, niat). Pihak lain tidak bisa memeriksa langsung dan harus menebak dari tanda."
    },
    {
      "h": "Sinyal mahal membedakan tipe.",
      "md": "Sebuah sinyal bermakna bila lebih mahal ditiru oleh yang tidak punya kualitas itu. Ilustrasi (angka karangan): sebuah sertifikasi atau portofolio memberi imbalan 2. Bagi orang yang memang mampu, biaya memperolehnya 1, sehingga hasil bersih +1 (2 − 1). Bagi orang yang tidak mampu, biayanya 3, hasil bersih −1 (2 − 3). Maka hanya yang mampu mau mengambil sinyal itu, dan pengamat bisa menyimpulkan. Pelajaran: sinyal yang murah bagi semua orang tidak membedakan siapa pun.\n**[contoh tambahan] Terapan.** Hasil kerja yang bisa diperiksa (portofolio, kasus nyata, proyek terbuka) lebih berharga daripada klaim \"saya teliti\". Saat menilai orang lain, tanya: apakah sinyal ini mahal bagi yang tidak mampu?"
    },
    {
      "h": "Cheap talk (omongan murah).",
      "md": "Pernyataan yang tidak punya biaya dan tidak bisa diperiksa hanya informatif bila kepentingan pembicara dan pendengar searah. Bila kepentingan bertentangan, janji atau klaim murah tidak terlalu berarti. Bobot terbaik diberikan pada tindakan yang menelan biaya bagi pembicara bila ia berbohong. Aturan lapangan: \"perhatikan tindakan, bukan kata-kata.\""
    },
    {
      "h": "BATNA dan ZOPA.",
      "md": "- **BATNA** (Best Alternative To a Negotiated Agreement): pilihan terbaikmu bila negosiasi gagal. Ia menentukan batas terendah yang kamu terima, dan kekuatan tawarmu.\n- **Reservation point:** harga paling buruk yang masih kamu terima, ditentukan oleh BATNA.\n- **ZOPA** (Zone of Possible Agreement): rentang di antara reservation point kedua pihak di mana kesepakatan mungkin. Bila rentangnya tidak tumpang tindih, tidak ada kesepakatan yang saling menguntungkan.\nContoh umum (angka karangan): penjual tidak mau menjual di bawah 60, pembeli tidak mau membayar di atas 85. ZOPA = 60 sampai 85."
    },
    {
      "h": "Contoh kerja: negosiasi gaji (angka karangan, satuan bebas).",
      "md": "Kandidat tidak mau di bawah 70 (karena BATNA-nya menawarkan itu). Perusahaan sanggup sampai 85. ZOPA = 70 sampai 85. Perusahaan membuka dengan 72. Karena angka pertama berfungsi sebagai jangkar (SESI 04), kandidat tidak harus menerima rentang yang ditentukan lawan: ia bisa menyebut angka yang didukung data pasar dan nilai tambahnya, misalnya mendekati ujung atas ZOPA, dan menyiapkan pembenaran. Titik tengah ZOPA adalah 77,5; bukan prediksi, hanya acuan.\nLangkah umum: (1) Perkuat BATNA sebelum bernegosiasi (tawaran lain, opsi tetap di tempat sekarang). (2) Tetapkan reservation point tertulis sebelum rapat. (3) Taksir reservation point lawan dari informasi yang ada. (4) Kaji bukan hanya harga tetapi juga isu lain (bonus, peran, jadwal, pelatihan) agar nilai kesepakatan bertambah. (5) Jangan menerima di bawah reservation point karena tekanan atau tilt (SESI 09)."
    },
    {
      "h": "[contoh tambahan] Kasus kerja: peluncuran.",
      "md": "Kasus \"launch worked case\" ada di panduan asli; detail angkanya tidak tersimpan di ringkasan penyusun. Gunakan templat ini sampai teks asli diverifikasi: dua tim perlu menentukan tanggal peluncuran. Setiap tim punya BATNA (menunda atau menjalankan sendiri), reservation point, dan masalah koordinasi (SESI 16). Langkah: tulis pemain, pilihan, hasil, siapa bergerak dulu, dan komitmen apa yang membuat tanggal terpercaya."
    }
  ],
  "facts": [
    "Sinyal: imbalan 2; biaya 1 dan 3; hasil +1 dan −1.",
    "ZOPA contoh: 60 sampai 85 (penjual min 60, pembeli maks 85).",
    "Kasus gaji (angka karangan): kandidat min 70, perusahaan maks 85, ZOPA 70 sampai 85, tawaran buka 72."
  ],
  "factsNote": "",
  "keyPoints": [
    "Informasi tidak simetris menciptakan masalah menebak kualitas.",
    "Sinyal bermakna bila mahal ditiru oleh yang tidak punya kualitasnya.",
    "Cheap talk berarti bila kepentingan searah; kalau tidak, nilai tindakan.",
    "BATNA menentukan kekuatan tawar dan reservation point.",
    "ZOPA adalah rentang antara dua reservation point.",
    "Perkuat BATNA dan tetapkan reservation point sebelum negosiasi.",
    "Angka pertama adalah jangkar; susun pembenaran angkamu dari data."
  ],
  "recallPrompt": "Tanpa melihat teori: jelaskan dengan angka sinyal mengapa sinyal mahal membedakan tipe, definisikan BATNA, reservation point, dan ZOPA, lalu terapkan pada satu negosiasi nyata atau hipotetismu.",
  "quiz": [
    {
      "q": "Pada contoh sinyal (imbalan 2; biaya 1 untuk mampu, 3 untuk tidak mampu), hasil bersih untuk orang tidak mampu?",
      "options": [
        "+1",
        "−1",
        "0",
        "+2"
      ],
      "answer": 1,
      "why": "2 − 3 = −1, jadi ia tidak mau mengambil sinyal."
    },
    {
      "q": "Mengapa sinyal yang murah bagi semua orang tidak berguna?",
      "options": [
        "Karena tidak terlihat",
        "Karena tidak membedakan tipe yang mampu dan tidak",
        "Karena terlalu mahal",
        "Karena ilegal"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "ZOPA pada penjual min 60 dan pembeli maks 85?",
      "options": [
        "60 sampai 85",
        "Di bawah 60",
        "Di atas 85",
        "Tidak ada"
      ],
      "answer": 0,
      "why": ""
    },
    {
      "q": "Dalam kasus gaji (kandidat min 70, perusahaan maks 85, tawaran buka 72), apa langkah terbaik menurut materi?",
      "options": [
        "Menerima 72 karena itu angka pertama",
        "Menyebut angka yang didukung data pasar dan nilai tambah, sambil memperkuat BATNA dan mempertahankan reservation point 70",
        "Mengancam pergi tanpa alternatif",
        "Menunggu"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Apa yang paling bisa dipercaya saat kepentingan bertentangan?",
      "options": [
        "Janji murah",
        "Tindakan yang menelan biaya bagi pembicara bila ia berbohong",
        "Teriakan",
        "Pujian"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Apa itu BATNA?",
      "options": [
        "Tawaran pertama",
        "Pilihan terbaikmu bila negosiasi gagal",
        "Harga rata-rata pasar",
        "Titik tengah ZOPA"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s18-c01",
      "front": "Apa itu sinyal mahal?",
      "back": "Tanda yang lebih mahal ditiru oleh yang tidak punya kualitasnya, sehingga membedakan tipe."
    },
    {
      "id": "s18-c02",
      "front": "Angka contoh sinyal?",
      "back": "Imbalan 2; biaya 1 (mampu) dan 3 (tidak mampu); hasil bersih +1 dan −1."
    },
    {
      "id": "s18-c03",
      "front": "Cheap talk berarti kapan?",
      "back": "Bila kepentingan pembicara dan pendengar searah; kalau tidak, pantau tindakan."
    },
    {
      "id": "s18-c04",
      "front": "Definisi BATNA?",
      "back": "Best Alternative To a Negotiated Agreement: pilihan terbaik bila negosiasi gagal."
    },
    {
      "id": "s18-c05",
      "front": "Definisi ZOPA?",
      "back": "Rentang antara reservation point kedua pihak di mana kesepakatan mungkin."
    },
    {
      "id": "s18-c06",
      "front": "Contoh ZOPA di panduan (karangan)?",
      "back": "Penjual min 60, pembeli maks 85, ZOPA 60 sampai 85."
    },
    {
      "id": "s18-c07",
      "front": "Kasus gaji (karangan)?",
      "back": "Kandidat min 70, perusahaan maks 85, ZOPA 70 sampai 85, tawaran buka 72, titik tengah 77,5."
    },
    {
      "id": "s18-c08",
      "front": "Lima langkah negosiasi?",
      "back": "Perkuat BATNA; tetapkan reservation point tertulis; taksir lawan; kaji isu selain harga; jangan menerima di bawah reservation point karena tekanan."
    }
  ],
  "apply": [
    "Pilih satu negosiasi yang akan datang. Tulis BATNA, reservation point, taksiran reservation point lawan, dan satu isu di luar harga yang bisa menambah nilai.",
    "Pilih satu klaim murah yang kamu terima baru-baru ini. Tindakan apa yang bisa kamu periksa untuk membuktikannya?"
  ],
  "sims": [
    "sim05",
    "sim06",
    "sim07",
    "sim09",
    "sim10"
  ],
  "simsNote": "SIM-07 (Sinyal dan Biaya), SIM-08 (BATNA dan ZOPA, preset gaji 70 sampai 85).",
  "caveats": "Semua angka adalah ilustrasi dan bukan data pasar. Bagian \"kasus peluncuran\" adalah templat penyusun sampai teks asli diverifikasi. Ini bukan nasihat gaji pribadi."
};
