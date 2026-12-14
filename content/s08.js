// DIHASILKAN oleh tools/convert.mjs dari source/master.md. Jangan diedit tangan.
window.CONTENT = window.CONTENT || {};
window.CONTENT["s08"] = {
  "id": "s08",
  "num": 8,
  "title": "Expected Value, Variance, dan Outcome Bias",
  "stage": "2 Peluang dan risiko",
  "source": "laporan \"What Poker Teaches You About Life\" (@ML_Philosophy), halaman 6 (bab 16 pot odds) dan 9 (bab 25 sampai 28). Tanda **[contoh tambahan]** dari penyusun file.",
  "goal": "Menilai keputusan dari kualitas penalarannya dan rata-rata jangka panjangnya, bukan dari satu hasil.",
  "theory": [
    {
      "h": "Expected Value (EV): rata-rata, bukan cerita.",
      "md": "EV adalah nilai sebuah keputusan secara rata-rata bila bisa diulang berkali-kali. Keputusan dengan EV positif unggul seiring waktu walau kalah hari ini; EV negatif merugikan seiring waktu walau menang hari ini. Pemain kuat tidak bertanya \"apakah saya menang di tangan ini?\" Mereka bertanya \"apakah ini menguntungkan bila saya membuat keputusan yang sama seribu kali?\" Pertanyaan itu menghapus banyak drama.\nDalam hidup: nilai kebiasaan dan pilihan dari yang cenderung dihasilkannya selama bulan dan tahun. Menabung, berlatih, belajar, dan kejujuran biasanya membayar pelan. Kebanyakan keputusan buruk terasa enak di awal."
    },
    {
      "h": "Pot odds dalam bahasa sederhana (bab 16).",
      "md": "Pot odds membandingkan biaya sebuah call dengan hadiah menang. Misalkan pot berisi 100 chip dan kamu harus membayar 50 untuk lanjut. Kamu mempertaruhkan 50 untuk menang 100, jadi call impas bila kamu menang satu dari tiga kali. Bila peluangmu lebih baik dari itu, call menguntungkan dalam jangka panjang. Bila lebih buruk, tidak menguntungkan, seberapa pun kamu menyukai kartumu. Angka ini ilustrasi sederhana.\nRumus (untuk simulator): impas = biaya call / (pot + biaya call) = 50 / 150 = 1/3. EV call dengan peluang menang p = p × pot − (1 − p) × call. Pada p = 1/3: 33,3 − 33,3 = 0.\nDalam hidup: sebelum mengejar sesuatu, timbang harganya terhadap hadiah realistis dan peluang jujurmu untuk mendapatkannya. Peluang yang menggoda tetap bisa berharga buruk."
    },
    {
      "h": "Variance: mengapa pemain bagus bisa kalah.",
      "md": "Variance adalah ayunan hasil jangka pendek di sekitar rata-rata jangka panjang. Pemain terampil bisa kalah berminggu-minggu sementara pemain ceroboh menang. Pada sampel kecil, keberuntungan mendominasi; pada sampel besar, keterampilan terlihat.\nDalam hidup: strategi yang sehat bisa menghasilkan bulan buruk, dan strategi sembrono bisa menghasilkan tahun beruntung. Jangan meninggalkan proses yang baik setelah satu hasil buruk, dan jangan menyalin yang buruk karena sekali berhasil."
    },
    {
      "h": "Outcome bias (menilai dari kartu yang datang).",
      "md": "Outcome bias adalah kebiasaan menilai keputusan dari hasilnya, bukan dari seberapa masuk akal ia saat dibuat. Pemain poker menyebutnya \"resulting\". Tabel 2×2:\n\n| | Hasil baik | Hasil buruk |\n|---|---|---|\n| **Keputusan baik** | Menang yang pantas | Sial (bad luck) |\n| **Keputusan buruk** | Untung bodoh (dumb luck) | Kalah yang pantas |\n\nSel yang menyesatkan adalah \"sial\" dan \"untung bodoh\". Dalam hidup: tinjau keputusan hanya dengan apa yang kamu ketahui saat itu. Jika alasannya sehat dan hasilnya buruk, pertahankan prosesnya. Jika hasilnya baik tetapi alasannya buruk, perbaiki prosesnya sebelum keberuntungan habis.\nAturan lapangan dari laporan: nilai keputusan dari informasi yang kamu punya, bukan dari kartu yang datang berikutnya."
    },
    {
      "h": "Reputasi sebagai \"table image\" (bab 28).",
      "md": "Citra mejamu adalah cara orang lain melihatmu dari semua yang pernah kamu lakukan. Pemain yang dikenal sering menggertak lebih sering di-call; yang dikenal jujur lebih dipercaya. Dalam hidup: tiap interaksi menambah citramu. Kemenangan jangka pendek lewat melebih-lebihkan, memotong sudut, atau melanggar janji kecil dibayar kemudian, ketika orang berhenti percaya.\n\n**[contoh tambahan] Variance dalam manajemen risiko.** Satu kuartal tanpa insiden tidak membuktikan kontrolmu baik; satu insiden tidak membuktikan kontrolmu buruk. Ulas keputusan kontrol dari desain dan informasi saat itu, dan lihat tren dari banyak periode."
    }
  ],
  "facts": [
    "Pot 100, call 50: risiko 50 untuk menang 100; impas satu dari tiga.",
    "Impas = 50 / (100 + 50) = 1/3.",
    "Tabel outcome bias 2×2 (empat sel)."
  ],
  "factsNote": "",
  "keyPoints": [
    "EV: nilai rata-rata jika keputusan diulang; EV positif menang seiring waktu walau kalah hari ini.",
    "Pertanyaan EV: \"Apakah ini menguntungkan bila saya memutuskan hal yang sama seribu kali?\"",
    "Pot odds: bandingkan biaya dengan hadiah dan peluang jujur (pot 100, call 50, impas 1/3).",
    "Variance: ayunan jangka pendek; keberuntungan mendominasi sampel kecil, keterampilan terlihat di sampel besar.",
    "Jangan tinggalkan proses baik setelah satu hasil buruk; jangan tiru proses buruk karena sekali berhasil.",
    "Outcome bias: menilai keputusan dari hasil; empat sel: menang pantas, sial, untung bodoh, kalah pantas.",
    "Tinjau keputusan memakai informasi saat itu.",
    "Reputasi dibentuk oleh semua yang pernah kamu lakukan; kemenangan cepat dengan jalan pintas dibayar kemudian."
  ],
  "recallPrompt": "Tanpa melihat teori: jelaskan perbedaan 'keputusan buruk dengan hasil baik' dan 'keputusan baik dengan hasil buruk', beri satu contoh nyata dari pekerjaan atau keuanganmu, dan tulis pertanyaan EV yang akan kamu ajukan pada keputusan itu.",
  "quiz": [
    {
      "q": "Pot 100, kamu harus bayar 50. Berapa peluang menang minimum agar call impas?",
      "options": [
        "1/2",
        "1/3",
        "1/4",
        "2/3"
      ],
      "answer": 1,
      "why": "50 / (100 + 50) = 1/3."
    },
    {
      "q": "Kamu mengambil keputusan dengan riset lengkap dan penalaran sehat, tetapi hasilnya buruk karena kejadian tak terduga. Sel mana?",
      "options": [
        "Menang yang pantas",
        "Sial (keputusan baik, hasil buruk)",
        "Untung bodoh",
        "Kalah yang pantas"
      ],
      "answer": 1,
      "why": "Pertahankan proses; jangan menghukum keputusan karena hasilnya."
    },
    {
      "q": "Strategi sehat membuatmu merugi dua bulan beruntun. Respons paling tepat?",
      "options": [
        "Langsung membuang strategi",
        "Tinjau apakah penalaran dan informasi masih sehat; ingat variance di sampel kecil",
        "Gandakan taruhan",
        "Salin strategi orang yang kebetulan menang"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Seseorang menang karena keputusan yang dibuat tanpa pertimbangan. Apa yang dianjurkan laporan?",
      "options": [
        "Rayakan, tidak perlu ubah apa pun",
        "Perbaiki prosesnya sebelum keberuntungan habis",
        "Ulangi yang sama",
        "Abaikan hasilnya"
      ],
      "answer": 1,
      "why": ""
    },
    {
      "q": "Mengapa mengejar peluang yang \"menggoda\" bisa tetap berharga buruk?",
      "options": [
        "Karena peluang tidak penting",
        "Karena harga (biaya) dibanding hadiah dan peluang jujurmu bisa tidak menguntungkan, apa pun perasaanmu",
        "Karena selalu terlalu mahal",
        "Karena hanya orang lain yang menang"
      ],
      "answer": 1,
      "why": ""
    }
  ],
  "cards": [
    {
      "id": "s08-c01",
      "front": "Apa itu expected value (EV)?",
      "back": "Nilai rata-rata sebuah keputusan bila bisa diulang berkali-kali."
    },
    {
      "id": "s08-c02",
      "front": "Pertanyaan EV pemain kuat?",
      "back": "\"Apakah ini menguntungkan bila saya membuat keputusan yang sama seribu kali?\""
    },
    {
      "id": "s08-c03",
      "front": "Rumus impas pot odds dan contohnya?",
      "back": "Biaya call / (pot + biaya call); pot 100, call 50 menghasilkan 1/3."
    },
    {
      "id": "s08-c04",
      "front": "Apa itu variance?",
      "back": "Ayunan hasil jangka pendek di sekitar rata-rata jangka panjang; keberuntungan mendominasi sampel kecil."
    },
    {
      "id": "s08-c05",
      "front": "Apa itu outcome bias?",
      "back": "Menilai keputusan dari hasilnya, bukan dari penalaran dan informasi saat keputusan dibuat; disebut juga \"resulting\"."
    },
    {
      "id": "s08-c06",
      "front": "Empat sel tabel keputusan dan hasil?",
      "back": "Menang pantas (baik, baik), sial (baik, buruk), untung bodoh (buruk, baik), kalah pantas (buruk, buruk)."
    },
    {
      "id": "s08-c07",
      "front": "Aturan lapangan outcome bias?",
      "back": "Nilai keputusan dari informasi yang kamu punya, bukan dari kartu yang datang berikutnya."
    },
    {
      "id": "s08-c08",
      "front": "Apa itu table image?",
      "back": "Cara orang lain melihatmu berdasarkan semua yang pernah kamu lakukan; gertakan membuatmu lebih sering di-call."
    }
  ],
  "apply": [
    "Pilih satu keputusan besar dalam setahun terakhir. Isi tabel: apakah keputusannya baik atau buruk berdasarkan informasi saat itu, dan hasilnya baik atau buruk? Di sel mana ia jatuh?",
    "Tulis satu kebiasaan yang EV-nya positif tetapi terasa lambat atau tidak enak (menabung, belajar, jujur), dan satu pilihan yang terasa enak tetapi EV-nya negatif."
  ],
  "sims": [
    "sim03",
    "sim04"
  ],
  "simsNote": "SIM-03 (Pot Odds dan EV), SIM-04 (Pemilah Outcome Bias). Delapan skenario untuk SIM-04 **[contoh tambahan]**:\n1. Menyetujui vendor setelah uji tuntas lengkap; vendor bangkrut karena krisis mendadak. (Baik, buruk: sial)\n2. Menyetujui vendor tanpa cek apa pun; vendor ternyata berkinerja baik. (Buruk, baik: untung bodoh)\n3. Memakai kontrol yang dirancang dari analisis risiko; tidak ada insiden tahun ini. (Baik, baik: menang pantas)\n4. Mengabaikan peringatan sistem; tidak ada insiden bulan itu. (Buruk, baik: untung bodoh)\n5. Mengabaikan peringatan sistem; terjadi insiden. (Buruk, buruk: kalah pantas)\n6. Menolak proyek karena risikonya melebihi toleransi yang disepakati; proyek pesaing kebetulan sukses. (Baik, buruk: sial)\n7. Memilih investasi berdasarkan analisis dan batas kerugian jelas; hasilnya baik. (Baik, baik: menang pantas)\n8. Menaruh seluruh tabungan di satu hal karena \"firasat\"; hasilnya buruk. (Buruk, buruk: kalah pantas)",
  "caveats": "Angka pot odds adalah ilustrasi sederhana. Laporan sumber menyatakan: istilah poker bersifat informal, angka adalah ilustrasi, bukan data terukur, dan materi bersifat edukatif, bukan dorongan untuk berjudi."
};
