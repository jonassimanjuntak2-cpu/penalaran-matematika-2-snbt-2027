import type { QuestionItem, StimulusGroup } from '../types/cbt';

export const COVER_QUOTES = {
  header: 'Jangan takut angka, takutlah kalau waktu habis sebelum menemukan pola.',
  footer: 'Matematika memang penuh variabel, tetapi masa depanmu jangan penuh ketidakpastian.',
};

export const RESULTS_QUOTES = {
  header: 'Skor hari ini adalah peta jalan, bukan vonis akhir dari perjuanganmu menuju PTN.',
  footer: 'Setiap salah hitung hari ini menghemat sepuluh penyesalan saat ujian SNBT 2027 nanti.',
};

export const STIMULI: StimulusGroup[] = [
  {
    id: 1,
    code: 'TEKS 1',
    title: 'Promo Diskon Ganda Dua Toko',
    topic: 'Aritmatika Sosial & Diskon Bertingkat',
    visualType: 'discount-table',
    paragraphs: [
      'Menjelang liburan semester baru, Toko “ATLAS” dan Toko “ORBIT” menggelar promo diskon besar-besaran untuk menarik pelanggan. Untuk pembelian 1 jenis barang yang sama, skema diskon yang ditawarkan kedua toko tersebut disajikan pada tabel berikut:',
    ],
    tableData: {
      columns: ['Jenis Barang', 'Harga Normal', 'Toko ATLAS', 'Toko ORBIT'],
      rows: [
        { item: 'Tas Ransel', price: 'Rp 800.000,00', storeA: 'Diskon 30%', storeB: 'Diskon 20% + 15%' },
        { item: 'Kemeja Oxford', price: 'Rp 600.000,00', storeA: 'Diskon 45%', storeB: 'Diskon 30% + 20%' },
        { item: 'Sepatu Lari', price: 'Rp 1.200.000,00', storeA: 'Diskon 25% + 20%', storeB: 'Diskon 35%' },
        { item: 'Jaket Parka', price: 'Rp 1.000.000,00', storeA: 'Diskon 45%', storeB: 'Diskon 30% + 25%' },
      ],
    },
    headerQuote: 'Diskon bertingkat bukan penjumlahan biasa—sama seperti usaha, hasilnya berlipat kalau tahu caranya.',
    footerQuote: 'Yang bikin kantong bolong bukan harga mahal, tapi salah mengalikan diskon ganda.',
    speechText:
      'Teks satu. Promo diskon ganda dua toko. Menjelang liburan semester baru, Toko Atlas dan Toko Orbit menggelar promo diskon besar-besaran. Tabel harga dan diskon adalah sebagai berikut. Tas Ransel harga normal delapan ratus ribu rupiah: Toko Atlas diskon tiga puluh persen, Toko Orbit diskon dua puluh persen tambah lima belas persen. Kemeja Oxford harga normal enam ratus ribu rupiah: Toko Atlas diskon empat puluh lima persen, Toko Orbit diskon tiga puluh persen tambah dua puluh persen. Sepatu Lari harga normal satu juta dua ratus ribu rupiah: Toko Atlas diskon dua puluh lima persen tambah dua puluh persen, Toko Orbit diskon tiga puluh lima persen. Jaket Parka harga normal satu juta rupiah: Toko Atlas diskon empat puluh lima persen, Toko Orbit diskon tiga puluh persen tambah dua puluh lima persen.',
    questionIds: [1, 2, 3, 4],
  },
  {
    id: 2,
    code: 'TEKS 2',
    title: 'Perjalanan Pagi Menuju Sekolah',
    topic: 'Kecepatan, Jarak & Waktu Tempuh',
    visualType: 'travel-story',
    paragraphs: [
      'Raka berangkat ke sekolah pukul 06.20 WIB setiap pagi. Jika ia mengendarai motor dengan kecepatan rata-rata $32\\text{ km/jam}$, ia tiba di sekolah terlambat $5$ menit. Namun, jika ia mengendarai motor dengan kecepatan rata-rata $48\\text{ km/jam}$, ia tiba di sekolah $10$ menit sebelum jam masuk dimulai.',
    ],
    headerQuote: 'Kalau Raka bisa mengatur kecepatan agar tidak telat, kamu juga bisa mengatur tempo belajar sebelum 2027.',
    footerQuote: 'Kecepatan tinggi tanpa arah hanya membawa kita cepat tersesat di soal nomor lima.',
    speechText:
      'Teks dua. Perjalanan pagi menuju sekolah. Raka berangkat ke sekolah pukul enam lewat dua puluh menit waktu Indonesia barat setiap pagi. Jika ia mengendarai motor dengan kecepatan rata-rata tiga puluh dua kilometer per jam, ia tiba di sekolah terlambat lima menit. Namun, jika ia mengendarai motor dengan kecepatan rata-rata empat puluh delapan kilometer per jam, ia tiba di sekolah sepuluh menit sebelum jam masuk dimulai.',
    questionIds: [5, 6, 7, 8],
  },
  {
    id: 3,
    code: 'TEKS 3',
    title: 'Rancangan Kap Lampu Limas Terpancung',
    topic: 'Geometri Ruang (Volume & Luas Permukaan)',
    visualType: 'lampshade-geometry',
    paragraphs: [
      'Dinda berencana membuat sebuah kap lampu dari bahan-bahan di rumah. Ia membuat kerangkanya menggunakan kawat dan menutup bagian sisi tegaknya dengan kain perca. Bagian atas dan bawah kap lampu dibiarkan terbuka.',
    ],
    footerParagraphs: [
      'Dinda menyadari bahwa bentuk kap lampu tersebut menyerupai limas persegi beraturan yang dipotong sejajar alasnya. Pada rancangan Bagian II, rusuk alas persegi berukuran $27\\text{ cm}$, rusuk atas persegi berukuran $9\\text{ cm}$, dan panjang masing-masing rusuk tegaknya ($AE = BF = CG = DH$) adalah $15\\text{ cm}$. Bagian II itulah yang digunakan sebagai kap lampu.',
    ],
    headerQuote: 'Geometri ruang tampak rumit sampai kamu menggambar satu garis bantu yang tepat.',
    footerQuote: 'Jangan hanya memandang bangun ruang dari luar—cari tingginya dulu baru hitung isinya.',
    speechText:
      'Teks tiga. Rancangan kap lampu limas terpancung. Dinda berencana membuat sebuah kap lampu dengan kerangka kawat dan penutup kain pada sisi tegaknya. Bagian atas dan alas dibiarkan terbuka. Kap lampu berbentuk limas persegi terpancung seperti gambar Bagian dua, dengan panjang rusuk alas persegi dua puluh tujuh sentimeter, panjang rusuk atas persegi sembilan sentimeter, dan panjang masing-masing rusuk tegaknya lima belas sentimeter.',
    questionIds: [9, 10, 11, 12],
  },
  {
    id: 4,
    code: 'TEKS 4',
    title: 'Produksi Sentra Kedelai Tiga Hari',
    topic: 'Diagram, Persentase & Optimasi Pendapatan',
    visualType: 'soybean-charts',
    paragraphs: [
      'Setiap hari sebuah sentra perajin tahu, tempe, dan susu kedelai membutuhkan bahan baku kedelai. Data kebutuhan bahan baku kedelai dalam satuan kilogram selama 3 hari disajikan pada diagram lingkaran, sedangkan alur pengolahannya digambarkan pada diagram alir berikut:',
    ],
    footerParagraphs: [
      'Sebanyak $40\\%$ bahan baku kedelai merupakan produk **nonimpor** dan $75\\%$ di antaranya digunakan untuk pembuatan tahu. Sisanya dari produk nonimpor digunakan untuk membuat susu kedelai. Setiap $1\\text{ kg}$ kedelai menghasilkan $40$ potong tahu, atau $4$ bungkus tempe ukuran $400\\text{ gram}$, atau $8$ bungkus tempe ukuran $200\\text{ gram}$, atau $12\\text{ liter}$ susu kedelai.',
    ],
    headerQuote: 'Diagram alir dan lingkaran itu jujur—mereka selalu bercerita asal kita mau membaca panahnya.',
    footerQuote: 'Jangan sampai kedelai impor dan nonimpor tertukar, nanti skormu ikut fermentasi.',
    speechText:
      'Teks empat. Produksi sentra kedelai tiga hari. Data kebutuhan kedelai: hari pertama seribu dua ratus lima puluh kilogram, hari kedua seribu lima ratus kilogram, dan hari ketiga dua ribu dua ratus lima puluh kilogram. Total tiga hari adalah lima ribu kilogram. Menurut diagram alir: kedelai impor dibuat menjadi tempe ukuran empat ratus gram atau dua ratus gram. Kedelai nonimpor diolah menjadi tahu potong atau susu kedelai. Sebanyak empat puluh persen kedelai merupakan produk nonimpor, dan tujuh puluh lima persen di antaranya untuk pembuatan tahu. Setiap satu kilogram kedelai menghasilkan empat puluh potong tahu, atau empat bungkus tempe ukuran empat ratus gram, atau delapan bungkus tempe ukuran dua ratus gram, atau dua belas liter susu kedelai.',
    questionIds: [13, 14, 15, 16],
  },
  {
    id: 5,
    code: 'TEKS 5',
    title: 'Ekspansi Dua Tumpahan Minyak di Laut',
    topic: 'Pertumbuhan Eksponensial & Volume Tabung',
    visualType: 'oil-spill',
    paragraphs: [
      'Di permukaan laut terdapat dua tumpahan minyak, yakni $A$ dan $B$, yang masing-masing berbentuk lingkaran tipis (tabung) dengan ketebalan tertentu. Jarak antara pusat lingkaran $A$ dan pusat lingkaran $B$ adalah $192\\text{ m}$. Pada kondisi awal ($t = 0$), tumpahan $A$ memiliki tebal $0{,}8\\text{ m}$ dan radius $8\\text{ m}$, sedangkan tumpahan $B$ memiliki tebal $0{,}8\\text{ m}$ dan radius $2\\text{ m}$.',
      'Radius tumpahan $A$ menjadi $2$ kali lipat setiap $2$ jam, sedangkan radius tumpahan $B$ menjadi $4$ kali lipat setiap $2$ jam. Volume masing-masing tumpahan selalu tetap setiap waktunya.',
    ],
    headerQuote: 'Eksponen naik diam-diam lalu meledak cepat—persis seperti progresmu kalau konsisten latihan tiap hari.',
    footerQuote: 'Volume tumpahan minyak tetap sama, semangat belajarmu harus makin melebar seperti radiusnya.',
    speechText:
      'Teks lima. Ekspansi dua tumpahan minyak di laut. Dua tumpahan minyak berbentuk lingkaran, yaitu A dan B, memiliki jarak antar pusat seratus sembilan puluh dua meter. Semula, tumpahan A memiliki tebal nol koma delapan meter dan radius delapan meter, sedangkan tumpahan B memiliki tebal nol koma delapan meter dan radius dua meter. Radius tumpahan A menjadi dua kali lipat setiap dua jam, dan radius tumpahan B menjadi empat kali lipat setiap dua jam. Volume tiap tumpahan selalu tetap setiap waktunya.',
    questionIds: [17, 18, 19, 20],
  },
];

export const QUESTIONS: QuestionItem[] = [
  // ================= TEKS 1 (SOAL 1–4) =================
  {
    id: 1,
    stimulusId: 1,
    format: 'true-false-table',
    prompt:
      'Nadia hendak membeli sebuah tas ransel, sebuah kemeja oxford, dan sepasang sepatu lari yang ditawarkan kedua toko tersebut. Klik kolom Benar atau Salah untuk setiap pernyataan berikut, lalu pilih kombinasi jawaban yang sesuai.',
    statements: [
      {
        text: 'Nadia akan mendapatkan harga termurah bila membeli tas ransel, kemeja oxford, dan sepatu lari dari Toko ORBIT saja.',
        answer: 'S',
      },
      {
        text: 'Nadia akan mendapatkan harga termurah bila membeli tas ransel dan kemeja oxford dari Toko ORBIT, sedangkan sepatu lari dari Toko ATLAS.',
        answer: 'S',
      },
      {
        text: 'Nadia akan mendapatkan harga termurah bila membeli tas ransel dari Toko ORBIT, sedangkan kemeja oxford dan sepatu lari dari Toko ATLAS.',
        answer: 'B',
      },
    ],
    choices: [
      { key: 'A', label: 'BBB' },
      { key: 'B', label: 'BBS' },
      { key: 'C', label: 'SSB' },
      { key: 'D', label: 'SBS' },
      { key: 'E', label: 'SBB' },
    ],
    correctAnswer: 'C',
    competency: 'Membandingkan diskon bertingkat',
    irt: { a: 1.15, b: -0.45 },
    speechPrompt:
      'Soal nomor satu. Nadia hendak membeli sebuah tas ransel, sebuah kemeja oxford, dan sepasang sepatu lari. Tentukan benar atau salah. Pernyataan pertama: harga termurah jika semua dari Toko Orbit. Pernyataan kedua: tas ransel dan kemeja oxford dari Orbit, sepatu lari dari Atlas. Pernyataan ketiga: tas ransel dari Orbit, sedangkan kemeja oxford dan sepatu lari dari Atlas. Pilihan A: BBB. B: BBS. C: SSB. D: SBS. E: SBB.',
    formalExplanation: {
      steps: [
        'Ingat rumus diskon bertingkat $d_1 + d_2$: faktor harga bayarnya adalah $(1 - d_1)(1 - d_2)$, sehingga diskon efektifnya $d_{\\text{ef}} = d_1 + d_2 - d_1 d_2$.',
        '**Tas Ransel** (Rp 800.000): ATLAS $= 800.000 \\times 0{,}70 = \\text{Rp } 560.000$. ORBIT $= 800.000 \\times 0{,}80 \\times 0{,}85 = 800.000 \\times 0{,}68 = \\text{Rp } 544.000$. Termurah di **ORBIT**.',
        '**Kemeja Oxford** (Rp 600.000): ATLAS $= 600.000 \\times 0{,}55 = \\text{Rp } 330.000$. ORBIT $= 600.000 \\times 0{,}70 \\times 0{,}80 = 600.000 \\times 0{,}56 = \\text{Rp } 336.000$. Termurah di **ATLAS**.',
        '**Sepatu Lari** (Rp 1.200.000): ATLAS $= 1.200.000 \\times 0{,}75 \\times 0{,}80 = 1.200.000 \\times 0{,}60 = \\text{Rp } 720.000$. ORBIT $= 1.200.000 \\times 0{,}65 = \\text{Rp } 780.000$. Termurah di **ATLAS**.',
        'Evaluasi pernyataan: (1) Semua ORBIT $\\to$ **Salah**. (2) Tas & Kemeja ORBIT, Sepatu ATLAS $\\to$ **Salah** karena kemeja lebih murah di ATLAS. (3) Tas ORBIT, Kemeja & Sepatu ATLAS $\\to$ **Benar**. Kombinasi tepat: **SSB (C)**.',
      ],
      speechText:
        'Pembahasan formal soal satu. Untuk diskon bertingkat d satu tambah d dua, kalikan persentase yang harus dibayar. Tas ransel: di Atlas bayar tujuh puluh persen yaitu lima ratus enam puluh ribu; di Orbit bayar nol koma delapan kali nol koma delapan lima yaitu enam puluh delapan persen atau lima ratus empat puluh empat ribu, jadi termurah di Orbit. Kemeja oxford: di Atlas bayar lima puluh lima persen yaitu tiga ratus tiga puluh ribu; di Orbit bayar nol koma tujuh kali nol koma delapan yaitu lima puluh enam persen atau tiga ratus tiga puluh enam ribu, termurah di Atlas. Sepatu lari: di Atlas bayar nol koma tujuh lima kali nol koma delapan yaitu enam puluh persen atau tujuh ratus dua puluh ribu; di Orbit bayar enam puluh lima persen atau tujuh ratus delapan puluh ribu, termurah di Atlas. Jadi pernyataan pertama salah, kedua salah, dan ketiga benar. Jawabannya adalah C, SSB.',
    },
    quickExplanation: {
      steps: [
        'Tidak perlu menghitung rupiah! Cukup bandingkan **diskon efektif** dengan rumus cepat $d_{\\text{ef}} = d_1 + d_2 - \\frac{d_1 \\times d_2}{100}$:',
        'Tas Ransel: ORBIT $= 20 + 15 - 3 = 32\\% > 30\\%$ (ATLAS) $\\to$ **ORBIT**.',
        'Kemeja Oxford: ORBIT $= 30 + 20 - 6 = 44\\% < 45\\%$ (ATLAS) $\\to$ **ATLAS**.',
        'Sepatu Lari: ATLAS $= 25 + 20 - 5 = 40\\% > 35\\%$ (ORBIT) $\\to$ **ATLAS**.',
        'Jebakan klasik: mengira $30\\% + 20\\% = 50\\%$. Padahal aslinya hanya $44\\%$! Jadi kombinasi pasti **SSB (C)**.',
      ],
      speechText:
        'Pembahasan kilat soal satu. Tidak usah hitung rupiah. Gunakan rumus diskon efektif: jumlahkan kedua diskon lalu kurangi hasil kali dibagi seratus. Tas ransel di Orbit dua puluh tambah lima belas kurang tiga sama dengan tiga puluh dua persen, menang atas Atlas tiga puluh persen. Kemeja oxford di Orbit tiga puluh tambah dua puluh kurang enam sama dengan empat puluh empat persen, kalah dari Atlas empat puluh lima persen. Sepatu lari di Atlas dua puluh lima tambah dua puluh kurang lima sama dengan empat puluh persen, menang atas Orbit tiga puluh lima persen. Jadi langsung ketemu C, SSB.',
    },
  },
  {
    id: 2,
    stimulusId: 1,
    format: 'multiple-choice',
    prompt:
      'Harga termurah yang harus disediakan seorang pelanggan untuk membeli sebuah tas ransel, sebuah kemeja oxford, dan sebuah jaket parka yang ditawarkan kedua toko tersebut adalah ...',
    choices: [
      { key: 'A', label: 'Rp 1.446.000,00' },
      { key: 'B', label: 'Rp 1.440.000,00' },
      { key: 'C', label: 'Rp 1.405.000,00' },
      { key: 'D', label: 'Rp 1.399.000,00' },
      { key: 'E', label: 'Rp 1.270.000,00' },
    ],
    correctAnswer: 'D',
    competency: 'Optimasi total biaya setelah diskon',
    irt: { a: 1.05, b: -0.75 },
    speechPrompt:
      'Soal nomor dua. Harga termurah untuk membeli sebuah tas ransel, sebuah kemeja oxford, dan sebuah jaket parka dari kedua toko adalah titik-titik. A: satu juta empat ratus empat puluh enam ribu rupiah. B: satu juta empat ratus empat puluh ribu rupiah. C: satu juta empat ratus lima ribu rupiah. D: satu juta tiga ratus sembilan puluh sembilan ribu rupiah. E: satu juta dua ratus tujuh puluh ribu rupiah.',
    formalExplanation: {
      steps: [
        'Ambil harga terendah untuk setiap barang dari kedua toko:',
        'Tas Ransel (ORBIT, diskon efektif $32\\%$): $800.000 \\times 0{,}68 = \\text{Rp } 544.000$.',
        'Kemeja Oxford (ATLAS, diskon $45\\%$): $600.000 \\times 0{,}55 = \\text{Rp } 330.000$.',
        'Jaket Parka (bandingkan kedua toko): ATLAS $= 1.000.000 \\times 0{,}55 = \\text{Rp } 550.000$. ORBIT $= 1.000.000 \\times 0{,}70 \\times 0{,}75 = 1.000.000 \\times 0{,}525 = \\text{Rp } 525.000$. Pilih **ORBIT**.',
        'Total harga termurah $= 544.000 + 330.000 + 525.000 = \\mathbf{Rp\\ 1.399.000,00}$ (**D**).',
      ],
      speechText:
        'Pembahasan formal soal dua. Ambil harga termurah tiap barang. Tas ransel termurah di Orbit sebesar lima ratus empat puluh empat ribu rupiah. Kemeja oxford termurah di Atlas sebesar tiga ratus tiga puluh ribu rupiah. Untuk jaket parka: di Atlas lima ratus lima puluh ribu, di Orbit satu juta kali nol koma tujuh kali nol koma tujuh lima yaitu lima ratus dua puluh lima ribu, jadi pilih Orbit. Jumlahkan semuanya: lima ratus empat puluh empat ribu tambah tiga ratus tiga puluh ribu tambah lima ratus dua puluh lima ribu sama dengan satu juta tiga ratus sembilan puluh sembilan ribu rupiah. Jawaban benar adalah D.',
    },
    quickExplanation: {
      steps: [
        'Lihat **digit ribuan** (tiga angka sebelum nol ribuan) tanpa repot menjumlah penuh!',
        'Tas $= 544$ ribu (berakhir $4$), Kemeja $= 330$ ribu (berakhir $0$), Jaket $= 525$ ribu (berakhir $5$).',
        'Jumlah digit akhirnya: $4 + 0 + 5 = 9$! Satu-satunya opsi yang berakhir angka $9$ ribu adalah **Rp 1.399.000,00 (D)**.',
        'Waspadai opsi (E) Rp 1.270.000: itu hasil jebakan jika diskon ganda dijumlahkan mentah-mentah!',
      ],
      speechText:
        'Pembahasan kilat soal dua. Pakai trik angka satuan ribuan. Tas lima ratus empat puluh empat ribu berujung empat, kemeja tiga ratus tiga puluh ribu berujung nol, jaket lima ratus dua puluh lima ribu berujung lima. Empat tambah nol tambah lima sama dengan sembilan. Di pilihan jawaban, hanya D yang berujung sembilan ribu yaitu satu juta tiga ratus sembilan puluh sembilan ribu rupiah.',
    },
  },
  {
    id: 3,
    stimulusId: 1,
    format: 'statements-choice',
    prompt:
      'Bima ingin membelanjakan uangnya sebesar Rp 1.600.000,00 untuk membeli kombinasi tas ransel, kemeja oxford, atau jaket parka. Perhatikan pernyataan-pernyataan berikut:',
    numberedStatements: [
      'Sebuah tas ransel dari Toko ORBIT dan 2 buah jaket parka dari Toko ATLAS.',
      'Sebuah jaket parka dari Toko ATLAS dan 3 buah kemeja oxford dari Toko ORBIT.',
      'Sebuah jaket parka dari Toko ORBIT dan 2 buah tas ransel dari Toko ATLAS.',
      'Sebuah jaket parka, sebuah tas ransel, dan sebuah kemeja oxford semuanya dari Toko ORBIT.',
    ],
    choices: [
      { key: 'A', label: '1, 2, dan 3' },
      { key: 'B', label: '1 dan 3' },
      { key: 'C', label: '2 dan 4' },
      { key: 'D', label: '4 saja' },
      { key: 'E', label: '1, 2, 3, dan 4' },
    ],
    correctAnswer: 'C',
    competency: 'Evaluasi kendala anggaran pembelian',
    irt: { a: 1.25, b: -0.05 },
    speechPrompt:
      'Soal nomor tiga. Bima membawa uang satu juta enam ratus ribu rupiah. Kombinasi mana yang bisa ia beli? Satu: satu tas ransel Orbit dan dua jaket parka Atlas. Dua: satu jaket parka Atlas dan tiga kemeja oxford Orbit. Tiga: satu jaket parka Orbit dan dua tas ransel Atlas. Empat: satu jaket parka, satu tas ransel, dan satu kemeja oxford semuanya dari Orbit. Pilihan A: 1, 2, dan 3. B: 1 dan 3. C: 2 dan 4. D: 4 saja. E: semuanya.',
    formalExplanation: {
      steps: [
        'Batas anggaran Bima adalah **Rp 1.600.000**. Kita hitung total setiap kombinasi:',
        '(1) $544.000 + 2(550.000) = 544.000 + 1.100.000 = \\text{Rp } 1.644.000 > 1.600.000$ (**Tidak bisa**).',
        '(2) $550.000 + 3(336.000) = 550.000 + 1.008.000 = \\text{Rp } 1.558.000 \\le 1.600.000$ (**Bisa**).',
        '(3) $525.000 + 2(560.000) = 525.000 + 1.120.000 = \\text{Rp } 1.645.000 > 1.600.000$ (**Tidak bisa**).',
        '(4) $525.000 + 544.000 + 336.000 = \\text{Rp } 1.405.000 \\le 1.600.000$ (**Bisa**).',
        'Jadi kombinasi yang bisa diperoleh Bima adalah **(2) dan (4)** (**C**).',
      ],
      speechText:
        'Pembahasan formal soal tiga. Anggaran Bima satu juta enam ratus ribu. Cek satu per satu. Nomor satu: lima ratus empat puluh empat ribu tambah dua kali lima ratus lima puluh ribu sama dengan satu juta enam ratus empat puluh empat ribu, melebihi anggaran. Nomor dua: lima ratus lima puluh ribu tambah tiga kali tiga ratus tiga puluh enam ribu sama dengan satu juta lima ratus lima puluh delapan ribu, cukup. Nomor tiga: lima ratus dua puluh lima ribu tambah dua kali lima ratus enam puluh ribu sama dengan satu juta enam ratus empat puluh lima ribu, melebihi anggaran. Nomor empat: lima ratus dua puluh lima ribu tambah lima ratus empat puluh empat ribu tambah tiga ratus tiga puluh enam ribu sama dengan satu juta empat ratus lima ribu, cukup. Jadi yang bisa dibeli adalah dua dan empat, jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Cukup cek pernyataan **(1)** lebih dulu sebagai eliminator terkuat:',
        '2 jaket ATLAS saja sudah $1.100$ ribu, ditambah 1 tas ORBIT ($544$ ribu) $\\to$ jelas lebih dari $1.600$ ribu!',
        'Karena **(1) salah**, langsung coret opsi **A, B, dan E**. Tersisa **C (2 dan 4)** atau **D (4 saja)**.',
        'Sekarang cukup cek **(2)**: $550 + 3(336) \\approx 550 + 1.008 = 1.558 \\le 1.600$ (**BENAR!**).',
        'Langsung kunci **C (2 dan 4)** tanpa perlu menghitung (3) dan (4)!',
      ],
      speechText:
        'Pembahasan kilat soal tiga. Strategi eliminasi: cek nomor satu dulu. Dua jaket Atlas saja satu koma satu juta, ditambah tas Orbit lima ratus empat puluh empat ribu pasti lewat satu koma enam juta. Jadi coret A, B, dan E. Tinggal C atau D, sehingga cukup cek nomor dua: lima ratus lima puluh tambah seribu delapan sama dengan seribu lima ratus lima puluh delapan ribu, muat! Langsung pilih C tanpa hitung nomor tiga dan empat.',
    },
  },
  {
    id: 4,
    stimulusId: 1,
    format: 'multiple-choice',
    prompt:
      'Kirana hendak membeli satu pasang sepatu lari dan sebuah jaket parka dari Toko ATLAS. Toko tersebut membebankan pajak sebesar $10\\%$ dari harga total pembelian setelah dipotong diskon. Total uang yang harus dibayar Kirana adalah ...',
    choices: [
      { key: 'A', label: 'Rp 1.435.500,00' },
      { key: 'B', label: 'Rp 1.397.000,00' },
      { key: 'C', label: 'Rp 1.369.500,00' },
      { key: 'D', label: 'Rp 1.331.000,00' },
      { key: 'E', label: 'Rp 1.270.000,00' },
    ],
    correctAnswer: 'B',
    competency: 'Menghitung pajak pertambahan setelah diskon',
    irt: { a: 1.0, b: -0.6 },
    speechPrompt:
      'Soal nomor empat. Kirana membeli satu pasang sepatu lari dan satu jaket parka dari Toko Atlas dengan pajak sepuluh persen setelah diskon. Berapa total uang yang harus dibayar? A: satu juta empat ratus tiga puluh lima ribu lima ratus. B: satu juta tiga ratus sembilan puluh tujuh ribu. C: satu juta tiga ratus enam puluh sembilan ribu lima ratus. D: satu juta tiga ratus tiga puluh satu ribu. E: satu juta dua ratus tujuh puluh ribu.',
    formalExplanation: {
      steps: [
        'Hitung harga setelah diskon di **Toko ATLAS**:',
        'Sepatu lari (diskon $25\\% + 20\\%$): $1.200.000 \\times 0{,}75 \\times 0{,}80 = \\text{Rp } 720.000$.',
        'Jaket parka (diskon $45\\%$): $1.000.000 \\times 0{,}55 = \\text{Rp } 550.000$.',
        'Subtotal setelah diskon $= 720.000 + 550.000 = \\text{Rp } 1.270.000$.',
        'Tambahkan pajak $10\\%$: $1.270.000 + 10\\%(1.270.000) = 1.270.000 + 127.000 = \\mathbf{Rp\\ 1.397.000,00}$ (**B**).',
      ],
      speechText:
        'Pembahasan formal soal empat. Di Toko Atlas, sepatu lari setelah diskon ganda menjadi tujuh ratus dua puluh ribu rupiah. Jaket parka setelah diskon empat puluh lima persen menjadi lima ratus lima puluh ribu rupiah. Subtotalnya satu juta dua ratus tujuh puluh ribu rupiah. Pajak sepuluh persen sebesar seratus dua puluh tujuh ribu rupiah. Total bayar menjadi satu juta tiga ratus sembilan puluh tujuh ribu rupiah. Jawaban benar adalah B.',
    },
    quickExplanation: {
      steps: [
        'Subtotal bersih $= 720 + 550 = 1.270$ ribu.',
        'Ingat trik **pajak 10%**: cukup geser nol satu kali lalu tambahkan ke bilangan asal: $1.270 + 127 = \\mathbf{1.397}$ ribu!',
        'Cek angka belakang saja: $0 + 7 = 7$. Hanya opsi **B (Rp 1.397.000,00)** yang berakhir dengan angka $7$ ribu!',
        'Jangan tergoda opsi (E) yang belum ditambah pajak.',
      ],
      speechText:
        'Pembahasan kilat soal empat. Subtotal seribu dua ratus tujuh puluh ribu. Tambah pajak sepuluh persen artinya tambah seratus dua puluh tujuh ribu. Lihat digit ribuan: nol tambah tujuh sama dengan tujuh. Hanya pilihan B yang berakhir angka tujuh ribu, yaitu satu juta tiga ratus sembilan puluh tujuh ribu rupiah.',
    },
  },

  // ================= TEKS 2 (SOAL 5–8) =================
  {
    id: 5,
    stimulusId: 2,
    format: 'multiple-choice',
    prompt: 'Jarak antara rumah Raka dan sekolahnya adalah ...',
    choices: [
      { key: 'A', label: '36 km' },
      { key: 'B', label: '32 km' },
      { key: 'C', label: '28 km' },
      { key: 'D', label: '24 km' },
      { key: 'E', label: '18 km' },
    ],
    correctAnswer: 'D',
    competency: 'Pemodelan linear jarak-kecepatan-waktu',
    irt: { a: 1.3, b: -0.2 },
    speechPrompt:
      'Soal nomor lima. Jarak antara rumah Raka dan sekolahnya adalah titik-titik. A: 36 kilometer. B: 32 kilometer. C: 28 kilometer. D: 24 kilometer. E: 18 kilometer.',
    formalExplanation: {
      steps: [
        'Misalkan jarak rumah ke sekolah adalah $s$ km dan waktu tempuh normal agar tepat waktu adalah $t$ jam.',
        'Saat $v_1 = 32$ km/jam, ia terlambat $5$ menit ($\\frac{5}{60}$ jam): $\\frac{s}{32} = t + \\frac{5}{60}$.',
        'Saat $v_2 = 48$ km/jam, ia lebih awal $10$ menit ($\\frac{10}{60}$ jam): $\\frac{s}{48} = t - \\frac{10}{60}$.',
        'Eliminasi $t$ dengan mengurangkan kedua persamaan: $\\frac{s}{32} - \\frac{s}{48} = \\frac{15}{60} = \\frac{1}{4}$.',
        'Samakan penyebut ($\\text{KPK}(32,48)=96$): $\\frac{3s - 2s}{96} = \\frac{1}{4} \\implies \\frac{s}{96} = \\frac{1}{4} \\implies s = \\mathbf{24\\text{ km}}$ (**D**).',
      ],
      speechText:
        'Pembahasan formal soal lima. Misalkan jarak adalah s dan waktu normal adalah t jam. Persamaan pertama: s per tiga puluh dua sama dengan t tambah lima per enam puluh. Persamaan kedua: s per empat puluh delapan sama dengan t kurang sepuluh per enam puluh. Kurangkan kedua persamaan sehingga s per tiga puluh dua kurang s per empat puluh delapan sama dengan lima belas per enam puluh atau seperempat. Samakan penyebut menjadi sembilan puluh enam: s per sembilan puluh enam sama dengan seperempat, maka s sama dengan dua puluh empat kilometer. Jawaban D.',
    },
    quickExplanation: {
      steps: [
        'Gunakan **rumus sakti selisih waktu** tanpa permisalan $t$:',
        '$$s = \\frac{v_1 \\cdot v_2}{|v_2 - v_1|} \\times \\Delta t$$',
        'Di sini $\\Delta t = 5 + 10 = 15$ menit $= \\frac{1}{4}$ jam (dijumlah karena satu **terlambat**, satu **lebih awal**!).',
        'Hitung: $s = \\frac{32 \\times 48}{48 - 32} \\times \\frac{1}{4} = \\frac{32 \\times 48}{16} \\times \\frac{1}{4} = 2 \\times 12 = \\mathbf{24\\text{ km}}$ (**D**).',
      ],
      speechText:
        'Pembahasan kilat soal lima. Gunakan rumus cepat jarak sama dengan v satu kali v dua dibagi selisih v, dikali total selisih waktu dalam jam. Karena satu terlambat lima menit dan satu lebih awal sepuluh menit, delta t adalah lima belas menit atau seperempat jam. Tiga puluh dua kali empat puluh delapan dibagi enam belas dikali seperempat sama dengan dua kali dua belas yaitu dua puluh empat kilometer. Jawabannya D.',
    },
  },
  {
    id: 6,
    stimulusId: 2,
    format: 'multiple-choice',
    prompt: 'Jam masuk di sekolah Raka dimulai pukul ...',
    choices: [
      { key: 'A', label: '06.50 WIB' },
      { key: 'B', label: '06.55 WIB' },
      { key: 'C', label: '07.00 WIB' },
      { key: 'D', label: '07.05 WIB' },
      { key: 'E', label: '07.10 WIB' },
    ],
    correctAnswer: 'C',
    competency: 'Menghitung waktu tiba berdasarkan kecepatan',
    irt: { a: 1.05, b: -0.5 },
    speechPrompt:
      'Soal nomor enam. Jam masuk di sekolah Raka dimulai pukul titik-titik. A: 06.50. B: 06.55. C: 07.00. D: 07.05. E: 07.10 waktu Indonesia barat.',
    formalExplanation: {
      steps: [
        'Dari soal nomor 5, jarak rumah ke sekolah adalah $s = 24\\text{ km}$.',
        'Saat Raka melaju $48\\text{ km/jam}$, waktu tempuhnya: $t_2 = \\frac{24}{48} = 0{,}5\\text{ jam} = 30\\text{ menit}$.',
        'Ia tiba pukul $06.20 + 30\\text{ menit} = 06.50\\text{ WIB}$.',
        'Karena pukul $06.50$ adalah $10$ menit **sebelum** jam masuk, maka jam masuk sekolah adalah $06.50 + 10\\text{ menit} = \\mathbf{07.00\\text{ WIB}}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal enam. Jaraknya dua puluh empat kilometer. Jika melaju empat puluh delapan kilometer per jam, waktu tempuhnya tiga puluh menit, sehingga tiba pukul enam lewat lima puluh. Karena ini sepuluh menit sebelum bel masuk, maka jam masuk adalah pukul tujuh tepat. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Cek langsung dengan kecepatan paling gampang dibagi: $48 = 2 \\times 24$, jadi waktu tempuh persis **setengah jam** ($30$ menit).',
        'Berangkat $06.20 + 30$ menit $= 06.50$. Lebih awal $10$ menit $\\to$ langsung tambah $10$ menit $= \\mathbf{07.00\\text{ WIB}}$ (**C**)!',
      ],
      speechText:
        'Pembahasan kilat soal enam. Empat puluh delapan pas dua kali dua puluh empat, berarti tempuh setengah jam saja. Enam dua puluh tambah tiga puluh menit jadi enam lima puluh. Lebih cepat sepuluh menit artinya jam masuk pukul tujuh tepat. Jawaban C.',
    },
  },
  {
    id: 7,
    stimulusId: 2,
    format: 'short-answer',
    prompt:
      'Kecepatan rata-rata yang harus Raka tempuh agar tiba tepat waktu di sekolahnya adalah ... km/jam. (Tuliskan jawaban Anda dalam bilangan cacah)',
    unit: 'km/jam',
    placeholder: 'Contoh: 40',
    correctAnswer: '36',
    competency: 'Menentukan kecepatan rata-rata tepat waktu',
    irt: { a: 1.25, b: 0.1 },
    speechPrompt:
      'Soal nomor tujuh, isian singkat. Kecepatan rata-rata yang harus Raka tempuh agar tiba tepat waktu di sekolahnya adalah berapa kilometer per jam? Tuliskan jawaban dalam bilangan cacah.',
    formalExplanation: {
      steps: [
        'Waktu ideal agar tiba tepat waktu pukul $07.00$ dari berangkat pukul $06.20$ adalah $t = 40\\text{ menit} = \\frac{40}{60} = \\frac{2}{3}\\text{ jam}$.',
        'Jarak rumah ke sekolah $s = 24\\text{ km}$.',
        'Kecepatan tepat waktu: $v = \\frac{s}{t} = \\frac{24}{2/3} = 24 \\times \\frac{3}{2} = \\mathbf{36\\text{ km/jam}}$.',
      ],
      speechText:
        'Pembahasan formal soal tujuh. Dari pukul enam dua puluh ke pukul tujuh tepat adalah empat puluh menit atau dua per tiga jam. Kecepatan sama dengan jarak dibagi waktu, yaitu dua puluh empat dibagi dua per tiga, sama dengan tiga puluh enam kilometer per jam.',
    },
    quickExplanation: {
      steps: [
        'Ubah $40$ menit menjadi bagian jam: $40 = \\frac{2}{3}$ jam.',
        'Ingat trik bagi pecahan: bagi $24$ dengan $2$ ($= 12$), lalu kalikan $3$ ($= \\mathbf{36}$ km/jam)!',
        'Cek logika: $32 < v_{\\text{tepat}} < 48$, dan lebih dekat ke $32$ karena selisih telatnya ($5$ menit) lebih kecil dari selisih lebih awalnya ($10$ menit).',
      ],
      speechText:
        'Pembahasan kilat soal tujuh. Waktu empat puluh menit itu dua per tiga jam. Jadi dua puluh empat dibagi dua sama dengan dua belas, lalu dikali tiga sama dengan tiga puluh enam kilometer per jam. Cek cepat: nilainya dekat ke tiga puluh dua karena telat lima menit lebih singkat daripada lebih awal sepuluh menit.',
    },
  },
  {
    id: 8,
    stimulusId: 2,
    format: 'true-false-table',
    prompt:
      'Klik pada kolom yang sesuai untuk setiap pernyataan berikut mengenai perjalanan Raka, lalu pilih kombinasi jawaban yang benar.',
    statements: [
      {
        text: 'Kecepatan yang harus Raka tempuh agar tiba tepat waktu di sekolah adalah 36 km/jam.',
        answer: 'B',
      },
      {
        text: 'Jika Raka mengendarai motor dengan kecepatan 40 km/jam, ia tiba 6 menit sebelum jam masuk sekolah dimulai.',
        answer: 'S',
      },
      {
        text: 'Jika Raka mengendarai motor dengan kecepatan 30 km/jam, ia akan terlambat 8 menit.',
        answer: 'B',
      },
    ],
    choices: [
      { key: 'A', label: 'BBS' },
      { key: 'B', label: 'BSB' },
      { key: 'C', label: 'SBS' },
      { key: 'D', label: 'SSB' },
      { key: 'E', label: 'SSS' },
    ],
    correctAnswer: 'B',
    competency: 'Evaluasi skenario kecepatan alternatif',
    irt: { a: 1.35, b: 0.2 },
    speechPrompt:
      'Soal nomor delapan. Tentukan benar atau salah. Pertama: kecepatan tepat waktu adalah 36 kilometer per jam. Kedua: dengan kecepatan 40 kilometer per jam ia tiba 6 menit sebelum jam masuk. Ketiga: dengan kecepatan 30 kilometer per jam ia terlambat 8 menit. Pilihan A: BBS. B: BSB. C: SBS. D: SSB. E: SSS.',
    formalExplanation: {
      steps: [
        'Diketahui jarak $s = 24\\text{ km}$ dan waktu tepat $t_{\\text{normal}} = 40\\text{ menit}$.',
        '(1) Kecepatan tepat waktu $= 36\\text{ km/jam}$ (sesuai hasil soal nomor 7) $\\to$ **Benar (B)**.',
        '(2) Jika $v = 40\\text{ km/jam}$: $t = \\frac{24}{40} \\times 60\\text{ menit} = 36\\text{ menit}$. Ia tiba $40 - 36 = 4\\text{ menit}$ sebelum jam masuk (bukan $6$ menit) $\\to$ **Salah (S)**.',
        '(3) Jika $v = 30\\text{ km/jam}$: $t = \\frac{24}{30} \\times 60\\text{ menit} = 48\\text{ menit}$. Ia terlambat $48 - 40 = 8\\text{ menit}$ $\\to$ **Benar (B)**.',
        'Urutan jawaban yang benar adalah **BSB (B)**.',
      ],
      speechText:
        'Pembahasan formal soal delapan. Jarak dua puluh empat kilometer dan waktu normal empat puluh menit. Pernyataan pertama benar karena kecepatan tepat waktu tiga puluh enam kilometer per jam. Pernyataan kedua salah: pada empat puluh kilometer per jam, waktu tempuhnya tiga puluh enam menit, jadi lebih awal empat menit bukan enam menit. Pernyataan ketiga benar: pada tiga puluh kilometer per jam, waktu tempuhnya empat puluh delapan menit, jadi terlambat delapan menit. Jawabannya adalah B, BSB.',
    },
    quickExplanation: {
      steps: [
        'Dari soal nomor 7, pernyataan (1) sudah pasti **B**, jadi coret **C, D, dan E**.',
        'Tersisa **A (BBS)** atau **B (BSB)**. Cukup uji pernyataan (2) pakai rumus menit $= \\frac{24 \\times 60}{v} = \\frac{1440}{v}$:',
        'Saat $v = 40$: $\\frac{1440}{40} = 36$ menit $\\to$ lebih awal $4$ menit (bukan $6$). Berarti **(2) Salah**!',
        'Langsung pilih **B (BSB)**!',
      ],
      speechText:
        'Pembahasan kilat soal delapan. Nomor satu sudah pasti benar, jadi coret C, D, dan E. Ingat rumus menit: seribu empat ratus empat puluh dibagi kecepatan. Untuk kecepatan empat puluh, hasilnya tiga puluh enam menit, selisih empat menit dari waktu normal empat puluh menit, bukan enam menit. Berarti pernyataan dua salah, langsung kunci B, BSB.',
    },
  },

  // ================= TEKS 3 (SOAL 9–12) =================
  {
    id: 9,
    stimulusId: 3,
    format: 'multiple-choice',
    prompt: 'Volume kap lampu yang dibuat Dinda adalah ... $\\text{cm}^3$.',
    choices: [
      { key: 'A', label: '$3.159\\sqrt{7}$' },
      { key: 'B', label: '$1.053\\sqrt{7}$' },
      { key: 'C', label: '$864\\sqrt{7}$' },
      { key: 'D', label: '$729\\sqrt{7}$' },
      { key: 'E', label: '$1.053$' },
    ],
    correctAnswer: 'B',
    competency: 'Volume limas persegi terpancung',
    irt: { a: 1.55, b: 1.15 },
    speechPrompt:
      'Soal nomor sembilan. Volume kap lampu yang dibuat Dinda adalah berapa sentimeter kubik? A: 3.159 akar 7. B: 1.053 akar 7. C: 864 akar 7. D: 729 akar 7. E: 1.053.',
    formalExplanation: {
      steps: [
        'Diketahui sisi alas $s_2 = 27\\text{ cm}$, sisi atas $s_1 = 9\\text{ cm}$, dan rusuk tegak $AE = 15\\text{ cm}$.',
        'Pertama, cari tinggi sisi tegak (tinggi trapesium sama kaki): selisih setengah alasnya adalah $\\frac{27 - 9}{2} = 9\\text{ cm}$.',
        '$$t_{\\text{sisi}} = \\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ cm}$$',
        'Kedua, cari **tinggi vertikal** kap lampu ($t$): proyeksi $t_{\\text{sisi}}$ ke bidang alas adalah $\\frac{27 - 9}{2} = 9\\text{ cm}$.',
        '$$t = \\sqrt{t_{\\text{sisi}}^2 - 9^2} = \\sqrt{12^2 - 9^2} = \\sqrt{144 - 81} = \\sqrt{63} = 3\\sqrt{7}\\text{ cm}$$',
        'Ketiga, gunakan rumus volume limas terpancung: $V = \\frac{1}{3} t (s_1^2 + s_2^2 + s_1 s_2)$.',
        '$$V = \\frac{1}{3}(3\\sqrt{7})(9^2 + 27^2 + 9 \\cdot 27) = \\sqrt{7}(81 + 729 + 243) = \\mathbf{1.053\\sqrt{7}\\text{ cm}^3}$$',
      ],
      speechText:
        'Pembahasan formal soal sembilan. Selisih setengah sisi alas dan atas adalah dua puluh tujuh kurang sembilan bagi dua yaitu sembilan sentimeter. Dengan tripel Pythagoras sembilan dua belas lima belas, tinggi sisi tegak adalah dua belas sentimeter. Berikutnya tinggi vertikal kap lampu adalah akar dari dua belas kuadrat kurang sembilan kuadrat yaitu akar enam puluh tiga sama dengan tiga akar tujuh sentimeter. Volume limas terpancung sama dengan sepertiga kali tinggi kali jumlah kuadrat sisi atas, kuadrat sisi alas, dan hasil kali kedua sisi. Sepertiga kali tiga akar tujuh sama dengan akar tujuh. Dalam kurung delapan puluh satu tambah tujuh ratus dua puluh sembilan tambah dua ratus empat puluh tiga sama dengan seribu lima puluh tiga. Jadi volumenya seribu lima puluh tiga akar tujuh sentimeter kubik. Jawaban B.',
    },
    quickExplanation: {
      steps: [
        'Trik **rasio kesebangunan** $s_1 : s_2 = 9 : 27 = 1 : 3$!',
        'Artinya rasio volume limas kecil terhadap limas utuh adalah $1^3 : 3^3 = 1 : 27$, sehingga kap lampu mengambil $\\frac{26}{27}$ bagian limas besar.',
        'Yang tercepat: ingat tripel $(9, 12, 15)$ untuk tinggi trapesium $= 12$, lalu tinggi tegak $= 3\\sqrt{16 - 9} = 3\\sqrt{7}$ (sehingga angka $\\frac{1}{3}$ dan $3$ langsung **saling habis**!).',
        'Tinggal hitung $81(1 + 9 + 3) = 81 \\times 13 = \\mathbf{1.053}$! Pasangkan dengan $\\sqrt{7}$ $\\to$ **B**.',
      ],
      speechText:
        'Pembahasan kilat soal sembilan. Sisi atas dan alas berbanding satu banding tiga. Tinggi trapesium dari tripel sembilan dua belas lima belas adalah dua belas. Tinggi kap lampu adalah tiga akar tujuh, sehingga angka tiga habis mencoret sepertiga pada rumus volume. Sisi atas kuadrat yaitu delapan puluh satu dikali satu tambah sembilan tambah tiga yaitu tiga belas, hasilnya seribu lima puluh tiga akar tujuh. Jawabannya B.',
    },
  },
  {
    id: 10,
    stimulusId: 3,
    format: 'true-false-table',
    prompt:
      'Klik pada kolom Benar atau Salah untuk setiap pernyataan terkait rancangan kap lampu Dinda, lalu pilih kombinasi jawaban yang tepat.',
    statements: [
      {
        text: 'Panjang kawat minimum yang diperlukan Dinda untuk membuat kerangka kap lampu adalah 204 cm.',
        answer: 'B',
      },
      {
        text: 'Luas bagian kap lampu yang tidak tertutup kain adalah 810 cm².',
        answer: 'B',
      },
      {
        text: 'Potongan kain yang digunakan untuk menutup setiap sisi tegak kap lampu berbentuk trapesium siku-siku.',
        answer: 'S',
      },
    ],
    choices: [
      { key: 'A', label: 'BBS' },
      { key: 'B', label: 'BSS' },
      { key: 'C', label: 'SBS' },
      { key: 'D', label: 'SBB' },
      { key: 'E', label: 'SSS' },
    ],
    correctAnswer: 'A',
    competency: 'Analisis sifat & unsur limas terpancung',
    irt: { a: 1.15, b: -0.25 },
    speechPrompt:
      'Soal nomor sepuluh. Tentukan benar atau salah. Pertama: panjang kawat minimum adalah 204 sentimeter. Kedua: luas kap lampu yang tidak tertutup kain adalah 810 sentimeter persegi. Ketiga: potongan kain sisi tegak berbentuk trapesium siku-siku. Pilihan A: BBS. B: BSS. C: SBS. D: SBB. E: SSS.',
    formalExplanation: {
      steps: [
        '(1) Kerangka terdiri dari $4$ rusuk atas ($9$ cm), $4$ rusuk alas ($27$ cm), dan $4$ rusuk tegak ($15$ cm): $4(9 + 27 + 15) = 4(51) = \\mathbf{204\\text{ cm}}$ $\\to$ **Benar (B)**.',
        '(2) Bagian yang tidak tertutup kain adalah tutup atas dan alas: $s_1^2 + s_2^2 = 9^2 + 27^2 = 81 + 729 = \\mathbf{810\\text{ cm}^2}$ $\\to$ **Benar (B)**.',
        '(3) Karena limas beraturan (keempat rusuk tegak sama panjang $15\\text{ cm}$), setiap sisi tegak berbentuk **trapesium sama kaki**, bukan trapesium siku-siku $\\to$ **Salah (S)**.',
        'Kombinasi yang tepat adalah **BBS (A)**.',
      ],
      speechText:
        'Pembahasan formal soal sepuluh. Pernyataan pertama benar: empat kali jumlah sembilan, dua puluh tujuh, dan lima belas sama dengan empat kali lima puluh satu yaitu dua ratus empat sentimeter. Pernyataan kedua benar: luas tutup dan alas yang terbuka adalah sembilan kuadrat tambah dua puluh tujuh kuadrat yaitu delapan puluh satu tambah tujuh ratus dua puluh sembilan sama dengan delapan ratus sepuluh sentimeter persegi. Pernyataan ketiga salah karena sisi tegak limas persegi beraturan berbentuk trapesium sama kaki, bukan siku-siku. Jawaban benar adalah A, BBS.',
    },
    quickExplanation: {
      steps: [
        'Cek pernyataan **(3)** dulu karena paling mudah secara konsep: kap lampu simetris $\\implies$ potongan kain pasti **trapesium sama kaki**, bukan siku-siku (**S**).',
        'Cek **(1)**: $9 + 27 + 15 = 51$, dikali $4 = 204$ (**B**).',
        'Cek **(2)**: ujung digit $9^2$ adalah $1$, ujung digit $27^2$ adalah $9$, $1 + 9 = 10$ (berakhir nol) dan $81 + 729 = 810$ (**B**).',
        'Hasil cepat: **BBS (A)**.',
      ],
      speechText:
        'Pembahasan kilat soal sepuluh. Pernyataan tiga jelas salah karena kap lampu simetris, sisinya trapesium sama kaki. Pernyataan satu: sembilan tambah dua puluh tujuh tambah lima belas itu lima puluh satu, kali empat tepat dua ratus empat, benar. Pernyataan dua: delapan puluh satu tambah tujuh ratus dua puluh sembilan tepat delapan ratus sepuluh, benar. Langsung pilih A, BBS.',
    },
  },
  {
    id: 11,
    stimulusId: 3,
    format: 'multiple-choice',
    prompt: 'Luas kain yang diperlukan Dinda untuk menutup keempat sisi tegak kap lampu tersebut adalah ... $\\text{cm}^2$.',
    choices: [
      { key: 'A', label: '1.080' },
      { key: 'B', label: '972' },
      { key: 'C', label: '864' },
      { key: 'D', label: '810' },
      { key: 'E', label: '648' },
    ],
    correctAnswer: 'C',
    competency: 'Luas selimut limas persegi terpancung',
    irt: { a: 1.3, b: 0.45 },
    speechPrompt:
      'Soal nomor sebelas. Luas kain yang diperlukan Dinda untuk menutup sisi tegak kap lampu adalah berapa sentimeter persegi? A: 1.080. B: 972. C: 864. D: 810. E: 648.',
    formalExplanation: {
      steps: [
        'Tinggi setiap sisi tegak (trapesium sama kaki) telah dihitung: $t_{\\text{sisi}} = \\sqrt{15^2 - 9^2} = 12\\text{ cm}$.',
        'Luas 1 sisi trapesium: $L_1 = \\frac{s_1 + s_2}{2} \\times t_{\\text{sisi}} = \\frac{9 + 27}{2} \\times 12 = 18 \\times 12 = 216\\text{ cm}^2$.',
        'Karena terdapat $4$ sisi tegak kongruen, total luas kain adalah: $L_{\\text{kain}} = 4 \\times 216 = \\mathbf{864\\text{ cm}^2}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal sebelas. Tinggi tiap trapesium adalah dua belas sentimeter. Luas satu sisi trapesium adalah setengah kali sembilan tambah dua puluh tujuh kali dua belas, sama dengan delapan belas kali dua belas yaitu dua ratus enam belas sentimeter persegi. Dikalikan empat sisi sama dengan delapan ratus enam puluh empat sentimeter persegi. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Jangan lupa membedakan **tinggi sisi ($12$)** dengan rusuk miring ($15$)! Opsi (A) $1.080$ adalah jebakan jika memakai $15$.',
        'Rumus cepat luas selimut: $2 \\times (s_1 + s_2) \\times t_{\\text{sisi}} = 2 \\times 36 \\times 12 = 72 \\times 12 = \\mathbf{864\\text{ cm}^2}$ (**C**).',
      ],
      speechText:
        'Pembahasan kilat soal sebelas. Hati-hati jebakan memakai rusuk miring lima belas yang memberi seribu delapan puluh. Pakai tinggi trapesium dua belas: dua kali jumlah sisi atas dan alas yaitu tiga puluh enam, lalu kali dua belas. Tujuh puluh dua kali dua belas sama dengan delapan ratus enam puluh empat. Jawaban C.',
    },
  },
  {
    id: 12,
    stimulusId: 3,
    format: 'multiple-choice',
    prompt:
      'Dinda hendak mengecat seluruh kain penutup kap lampu. Harga satu kaleng cat adalah Rp 25.000,00 dan cukup untuk melapisi luas $48\\text{ cm}^2$. Pengeluaran Dinda untuk membeli cat sebesar ...',
    choices: [
      { key: 'A', label: 'Rp 400.000,00' },
      { key: 'B', label: 'Rp 425.000,00' },
      { key: 'C', label: 'Rp 450.000,00' },
      { key: 'D', label: 'Rp 500.000,00' },
      { key: 'E', label: 'Rp 575.000,00' },
    ],
    correctAnswer: 'C',
    competency: 'Aplikasi luas permukaan pada perhitungan biaya',
    irt: { a: 1.1, b: 0.05 },
    speechPrompt:
      'Soal nomor dua belas. Harga satu kaleng cat dua puluh lima ribu rupiah untuk luas empat puluh delapan sentimeter persegi. Pengeluaran Dinda untuk mengecat kain penutup kap lampu sebesar berapa? A: 400 ribu. B: 425 ribu. C: 450 ribu. D: 500 ribu. E: 575 ribu.',
    formalExplanation: {
      steps: [
        'Luas kain penutup dari soal nomor 11 adalah $864\\text{ cm}^2$.',
        'Banyak kaleng cat yang dibutuhkan: $n = \\frac{864}{48} = \\mathbf{18\\text{ kaleng}}$ (habis dibagi tepat).',
        'Total pengeluaran $= 18 \\times \\text{Rp } 25.000,00 = \\mathbf{Rp\\ 450.000,00}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal dua belas. Luas kain delapan ratus enam puluh empat sentimeter persegi dibagi kapasitas satu kaleng empat puluh delapan sentimeter persegi menghasilkan tepat delapan belas kaleng. Dikalikan harga dua puluh lima ribu rupiah per kaleng sama dengan empat ratus lima puluh ribu rupiah. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Sederhanakan pecahan dengan faktor $12$ dan $4$ (ingat $864 = 72 \\times 12$ dan $48 = 4 \\times 12$!):',
        '$\\frac{72 \\times 12}{4 \\times 12} = \\frac{72}{4} = 18$ kaleng.',
        'Trik kali $25$: bagi $4$ lalu kali $100$ $\\to$ $18 \\times 25 = 4{,}5 \\times 100 = \\mathbf{450}$ ribu (**C**)!',
      ],
      speechText:
        'Pembahasan kilat soal dua belas. Coret faktor dua belas dari tujuh puluh dua kali dua belas per empat kali dua belas, tersisa tujuh puluh dua bagi empat yaitu delapan belas kaleng. Kalikan dua puluh lima ribu: setengah dari delapan belas adalah sembilan, setengahnya lagi empat koma lima, berarti empat ratus lima puluh ribu rupiah. Jawaban C.',
    },
  },

  // ================= TEKS 4 (SOAL 13–16) =================
  {
    id: 13,
    stimulusId: 4,
    format: 'multiple-choice',
    prompt: 'Total produksi susu kedelai dalam tiga hari tersebut adalah ... liter.',
    choices: [
      { key: 'A', label: '5.000' },
      { key: 'B', label: '5.500' },
      { key: 'C', label: '6.000' },
      { key: 'D', label: '6.500' },
      { key: 'E', label: '7.200' },
    ],
    correctAnswer: 'C',
    competency: 'Membaca diagram alir & proporsi bertingkat',
    irt: { a: 1.1, b: -0.35 },
    speechPrompt:
      'Soal nomor tiga belas. Total produksi susu kedelai dalam tiga hari adalah berapa liter? A: 5.000. B: 5.500. C: 6.000. D: 6.500. E: 7.200.',
    formalExplanation: {
      steps: [
        'Total bahan baku kedelai 3 hari $= 1.250 + 1.500 + 2.250 = 5.000\\text{ kg}$.',
        'Proporsi nonimpor $= 40\\%$. Dari nonimpor, $75\\%$ untuk tahu, sehingga untuk **susu kedelai** tersisa $100\\% - 75\\% = 25\\%$ dari nonimpor.',
        'Persentase susu kedelai dari total bahan baku: $40\\% \\times 25\\% = 10\\%$.',
        'Bahan baku susu kedelai $= 10\\% \\times 5.000 = 500\\text{ kg}$.',
        'Total produksi $= 500 \\times 12\\text{ liter} = \\mathbf{6.000\\text{ liter}}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal tiga belas. Total kedelai tiga hari adalah lima ribu kilogram. Proporsi nonimpor empat puluh persen, dan yang menjadi susu kedelai adalah sisa dua puluh lima persen dari nonimpor. Empat puluh persen kali dua puluh lima persen sama dengan sepuluh persen. Sepuluh persen dari lima ribu kilogram adalah lima ratus kilogram. Dikali dua belas liter per kilogram sama dengan enam ribu liter. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Perhatikan $25\\% = \\frac{1}{4}$, langsung bagi $40\\%$ dengan $4$ $\\to$ susu kedelai cuma **$10\\%$** dari total!',
        '$10\\%$ dari $5.000\\text{ kg} = 500\\text{ kg}$. Kalikan $12 \\implies 5 \\times 12 = 60 \\to \\mathbf{6.000}$ liter (**C**).',
      ],
      speechText:
        'Pembahasan kilat soal tiga belas. Dua puluh lima persen itu seperempat, jadi seperempat dari empat puluh persen adalah sepuluh persen. Sepuluh persen dari lima ribu itu lima ratus. Lima ratus kali dua belas sama dengan enam ribu liter. Jawabannya C.',
    },
  },
  {
    id: 14,
    stimulusId: 4,
    format: 'multiple-choice',
    prompt:
      'Sebanyak $10\\%$ tempe ukuran $200\\text{ gram}$ dan $20\\%$ tempe ukuran $400\\text{ gram}$ tidak terjual atau rusak setiap harinya. Jika pada hari pertama banyaknya kedelai untuk tempe $400\\text{ gram}$ sama dengan untuk tempe $200\\text{ gram}$ dan harga jual tempe Rp 500,00 per $50\\text{ gram}$, penghasilan perajin dari penjualan tempe pada hari pertama adalah ... juta rupiah.',
    choices: [
      { key: 'A', label: '12,00' },
      { key: 'B', label: '10,80' },
      { key: 'C', label: '10,20' },
      { key: 'D', label: '9,60' },
      { key: 'E', label: '9,00' },
    ],
    correctAnswer: 'C',
    competency: 'Optimasi & perhitungan pendapatan bersih produksi',
    irt: { a: 1.5, b: 0.95 },
    speechPrompt:
      'Soal nomor empat belas. Sepuluh persen tempe dua ratus gram dan dua puluh persen tempe empat ratus gram rusak setiap hari. Pada hari pertama porsi kedelai kedua ukuran tempe sama besar, harga jual lima ratus rupiah per lima puluh gram. Penghasilan dari penjualan tempe hari pertama adalah berapa juta rupiah? A: 12,00. B: 10,80. C: 10,20. D: 9,60. E: 9,00.',
    formalExplanation: {
      steps: [
        'Total kedelai Hari ke-1 $= 1.250\\text{ kg}$. Karena nonimpor $40\\%$, maka kedelai **impor (tempe)** $= 60\\% \\times 1.250 = 750\\text{ kg}$.',
        'Kedelai dibagi rata: $375\\text{ kg}$ untuk tempe $400\\text{ g}$ dan $375\\text{ kg}$ untuk tempe $200\\text{ g}$.',
        '**Harga per bungkus**: Rp 500/50 g $\\to$ Rp 1.000/100 g. Jadi tempe $400\\text{ g} = \\text{Rp } 4.000$ dan tempe $200\\text{ g} = \\text{Rp } 2.000$.',
        '**Tempe 400 g**: produksi $= 375 \\times 4 = 1.500$ bks. Terjual ($80\\%$) $= 1.200$ bks $\\to$ $1.200 \\times 4.000 = \\text{Rp } 4.800.000$.',
        '**Tempe 200 g**: produksi $= 375 \\times 8 = 3.000$ bks. Terjual ($90\\%$) $= 2.700$ bks $\\to$ $2.700 \\times 2.000 = \\text{Rp } 5.400.000$.',
        'Total penghasilan $= 4{,}80 + 5{,}40 = \\mathbf{10{,}20\\text{ juta rupiah}}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal empat belas. Hari pertama memakai seribu dua ratus lima puluh kilogram kedelai. Tempe memakai enam puluh persennya yaitu tujuh ratus lima puluh kilogram, dibagi rata masing-masing tiga ratus tujuh puluh lima kilogram. Tempe empat ratus gram menghasilkan seribu lima ratus bungkus, terjual delapan puluh persen yaitu seribu dua ratus bungkus kali empat ribu rupiah sama dengan empat koma delapan juta. Tempe dua ratus gram menghasilkan tiga ribu bungkus, terjual sembilan puluh persen yaitu dua ribu tujuh ratus bungkus kali dua ribu rupiah sama dengan lima koma empat juta. Totalnya sepuluh koma dua juta rupiah. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Sadar nggak kalau nilai jual kotor **kedua ukuran tempe SAMA**? ($4 \\times 4.000 = 8 \\times 2.000 = \\text{Rp } 16.000$ per kg kedelai!)',
        'Nilai kotor masing-masing $= 375 \\times 16.000 = \\mathbf{6\\text{ juta rupiah}}$ (total kotor $12$ juta — coret A!).',
        'Karena satu terjual $80\\%$ dan satu terjual $90\\%$, rata-rata terjualnya adalah **$85\\%$**!',
        'Langsung hitung: $85\\% \\times 12\\text{ juta} = \\mathbf{10{,}20\\text{ juta rupiah}}$ (**C**)!',
      ],
      speechText:
        'Pembahasan kilat soal empat belas. Kedua ukuran tempe sama-sama bernilai enam belas ribu per kilogram kedelai. Jadi total kotor adalah dua belas juta rupiah. Karena yang terjual delapan puluh persen dan sembilan puluh persen dengan modal sama, rata-rata terjualnya adalah delapan puluh lima persen. Delapan puluh lima persen dari dua belas juta adalah sepuluh koma dua juta rupiah. Sangat cepat, jawaban C.',
    },
  },
  {
    id: 15,
    stimulusId: 4,
    format: 'true-false-table',
    prompt:
      'Berdasarkan informasi pada teks, diagram lingkaran, dan diagram alir, tentukan Benar atau Salah untuk setiap pernyataan berikut, lalu pilih kombinasi jawaban yang sesuai.',
    statements: [
      {
        text: 'Banyaknya bahan baku kedelai untuk produksi tempe pada hari kedua adalah 900 kg.',
        answer: 'B',
      },
      {
        text: 'Banyaknya bahan baku kedelai untuk produksi tahu pada hari pertama kurang dari 50% bahan baku untuk tempe di hari yang sama.',
        answer: 'S',
      },
      {
        text: 'Banyaknya bahan baku kedelai untuk susu kedelai pada hari ketiga kurang dari jumlah bahan baku susu kedelai dua hari sebelumnya.',
        answer: 'B',
      },
    ],
    choices: [
      { key: 'A', label: 'BBS' },
      { key: 'B', label: 'BSB' },
      { key: 'C', label: 'BSS' },
      { key: 'D', label: 'SBS' },
      { key: 'E', label: 'SSB' },
    ],
    correctAnswer: 'B',
    competency: 'Penalaran perbandingan proporsi antarhari',
    irt: { a: 1.35, b: 0.35 },
    speechPrompt:
      'Soal nomor lima belas. Tentukan benar atau salah. Pertama: bahan baku tempe hari kedua adalah 900 kilogram. Kedua: bahan baku tahu hari pertama kurang dari 50 persen bahan baku tempe di hari yang sama. Ketiga: bahan baku susu kedelai hari ketiga kurang dari jumlah bahan baku susu kedelai dua hari sebelumnya. Pilihan A: BBS. B: BSB. C: BSS. D: SBS. E: SSB.',
    formalExplanation: {
      steps: [
        'Ringkasan proporsi dari total harian: **Tempe** $= 60\\%$, **Tahu** $= 40\\% \\times 75\\% = 30\\%$, **Susu kedelai** $= 40\\% \\times 25\\% = 10\\%$.',
        '(1) Tempe Hari ke-2 $= 60\\% \\times 1.500 = \\mathbf{900\\text{ kg}}$ $\\to$ **Benar (B)**.',
        '(2) Hari ke-1: Tahu $= 30\\% \\times 1.250 = 375\\text{ kg}$. Sedangkan $50\\%$ dari Tempe $= 50\\% \\times 750 = 375\\text{ kg}$. Nilainya **sama dengan**, bukan kurang dari $\\to$ **Salah (S)**.',
        '(3) Susu kedelai Hari ke-3 $= 10\\% \\times 2.250 = 225\\text{ kg}$. Jumlah Hari 1 + Hari 2 $= 10\\% \\times (1.250 + 1.500) = 275\\text{ kg}$. Karena $225 < 275$ $\\to$ **Benar (B)**.',
        'Urutan yang tepat: **BSB (B)**.',
      ],
      speechText:
        'Pembahasan formal soal lima belas. Proporsi tempe enam puluh persen, tahu tiga puluh persen, dan susu sepuluh persen. Pertama: enam puluh persen dari seribu lima ratus sama dengan sembilan ratus kilogram, benar. Kedua: tahu hari pertama tiga puluh persen, sementara lima puluh persen dari tempe juga tiga puluh persen. Karena sama besar, pernyataan kurang dari adalah salah. Ketiga: hari ketiga dua ribu dua ratus lima puluh kilogram lebih kecil dari jumlah hari pertama dan kedua yaitu dua ribu tujuh ratus lima puluh kilogram, sehingga susu kedelai hari ketiga memang lebih kecil, benar. Jawabannya B, BSB.',
    },
    quickExplanation: {
      steps: [
        'Untuk (2) dan (3), **TIDAK perlu mengalikan kg** — cukup bandingkan persentase & total harian!',
        '(2): Tahu $= 30\\%$ dan setengah dari tempe $= \\frac{1}{2}(60\\%) = 30\\%$. **Sama**, bukan kurang! $\\to$ **S**.',
        '(3): Apakah $2.250 < 1.250 + 1.500$ ($2.750$)? **Ya!** $\\to$ **B**.',
        'Cocokkan langsung: **(2) S, (3) B**, dan (1) $0{,}6 \\times 1500 = 900$ (**B**) $\\to$ **BSB (B)**.',
      ],
      speechText:
        'Pembahasan kilat soal lima belas. Bandingkan persennya saja. Tahu itu tiga puluh persen, setengah dari tempe juga tiga puluh persen, berarti sama, bukan kurang. Nomor dua salah. Untuk nomor tiga, bandingkan dua ribu dua ratus lima puluh dengan seribu dua ratus lima puluh tambah seribu lima ratus yaitu dua ribu tujuh ratus lima puluh, jelas lebih kecil, benar. Nomor satu pasti benar. Pilih B, BSB.',
    },
  },
  {
    id: 16,
    stimulusId: 4,
    format: 'multiple-choice',
    prompt:
      'Jika harga jual tahu adalah Rp 600,00 per potong, penghasilan perajin dari penjualan tahu pada hari ketiga adalah ... juta rupiah.',
    choices: [
      { key: 'A', label: '10,8' },
      { key: 'B', label: '13,5' },
      { key: 'C', label: '16,2' },
      { key: 'D', label: '18,0' },
      { key: 'E', label: '21,6' },
    ],
    correctAnswer: 'C',
    competency: 'Perhitungan pendapatan dari diagram alir produksi',
    irt: { a: 1.0, b: -0.4 },
    speechPrompt:
      'Soal nomor enam belas. Jika harga jual tahu enam ratus rupiah per potong, penghasilan perajin dari penjualan tahu pada hari ketiga adalah berapa juta rupiah? A: 10,8. B: 13,5. C: 16,2. D: 18,0. E: 21,6.',
    formalExplanation: {
      steps: [
        'Bahan baku kedelai Hari ke-3 $= 2.250\\text{ kg}$.',
        'Kedelai untuk pembuatan tahu $= 40\\% \\times 75\\% \\times 2.250 = 30\\% \\times 2.250 = 675\\text{ kg}$.',
        'Jumlah potongan tahu $= 675 \\times 40 = 27.000\\text{ potong}$.',
        'Penghasilan $= 27.000 \\times \\text{Rp } 600,00 = \\text{Rp } 16.200.000,00 = \\mathbf{16{,}2\\text{ juta rupiah}}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal enam belas. Hari ketiga membutuhkan dua ribu dua ratus lima puluh kilogram kedelai. Untuk tahu sebesar tiga puluh persen yaitu enam ratus tujuh puluh lima kilogram. Dikali empat puluh potong per kilogram menghasilkan dua puluh tujuh ribu potong tahu. Dikali enam ratus rupiah sama dengan enam belas juta dua ratus ribu rupiah, atau enam belas koma dua juta rupiah. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Cari nilai jual **1 kg kedelai tahu**: $40 \\times 600 = \\text{Rp } 24.000$.',
        'Kalikan $30\\%$ hari ketiga: $0{,}3 \\times 2.250 = 675$.',
        'Angka belakang cepat: $675 \\times 24$ (atau $27 \\times 6 = 162$) $\\to$ **16,2 juta rupiah (C)**!',
        'Waspadai opsi (E) $21{,}6$: itu jebakan jika lupa mengalikan $75\\%$ dari nonimpor.',
      ],
      speechText:
        'Pembahasan kilat soal enam belas. Tiga puluh persen dari dua ribu dua ratus lima puluh itu enam ratus tujuh puluh lima. Nilai per kilogram kedelai adalah empat puluh kali enam ratus yaitu dua puluh empat ribu. Kalikan dua puluh tujuh ribu dengan enam ratus: dua puluh tujuh kali enam sama dengan seratus enam puluh dua, jadi enam belas koma dua juta rupiah. Jawaban C.',
    },
  },

  // ================= TEKS 5 (SOAL 17–20) =================
  {
    id: 17,
    stimulusId: 5,
    format: 'multiple-choice',
    prompt: 'Radius kedua tumpahan minyak akan sama panjang setelah ... jam.',
    choices: [
      { key: 'A', label: '1' },
      { key: 'B', label: '2' },
      { key: 'C', label: '3' },
      { key: 'D', label: '4' },
      { key: 'E', label: '6' },
    ],
    correctAnswer: 'D',
    competency: 'Persamaan eksponensial pertumbuhan radius',
    irt: { a: 1.3, b: 0.3 },
    speechPrompt:
      'Soal nomor tujuh belas. Radius kedua tumpahan minyak akan sama panjang setelah berapa jam? A: 1 jam. B: 2 jam. C: 3 jam. D: 4 jam. E: 6 jam.',
    formalExplanation: {
      steps: [
        'Tuliskan fungsi radius terhadap waktu $t$ (dalam jam):',
        '$$r_A(t) = 8 \\cdot 2^{t/2} = 2^{3 + t/2}$$',
        '$$r_B(t) = 2 \\cdot 4^{t/2} = 2^1 \\cdot 2^t = 2^{1 + t}$$',
        'Syarat radius sama: $r_A(t) = r_B(t) \\implies 2^{3 + t/2} = 2^{1 + t}$.',
        'Samakan eksponen: $3 + \\frac{t}{2} = 1 + t \\implies 2 = \\frac{t}{2} \\implies t = \\mathbf{4\\text{ jam}}$ (**D**).',
      ],
      speechText:
        'Pembahasan formal soal tujuh belas. Radius A adalah delapan kali dua pangkat t per dua, atau dua pangkat tiga tambah t per dua. Radius B adalah dua kali empat pangkat t per dua, atau dua pangkat satu tambah t. Samakan pangkatnya: tiga tambah t per dua sama dengan satu tambah t, sehingga t per dua sama dengan dua, maka t sama dengan empat jam. Jawaban D.',
    },
    quickExplanation: {
      steps: [
        'Pakai **tabel lompatan 2 jam** tanpa eksponen sama sekali!',
        'Awal ($t = 0$): $A = 8$, $B = 2$.',
        '$t = 2$ jam: $A = 8 \\times 2 = 16$, $B = 2 \\times 4 = 8$.',
        '$t = 4$ jam: $A = 16 \\times 2 = \\mathbf{32}$, $B = 8 \\times 4 = \\mathbf{32}$!',
        'Sama persis di **$t = 4$ jam (D)**!',
      ],
      speechText:
        'Pembahasan kilat soal tujuh belas. Langsung lompat tiap dua jam. Awalnya A delapan dan B dua. Setelah dua jam, A menjadi enam belas dan B menjadi delapan. Setelah empat jam, A menjadi tiga puluh dua dan B menjadi tiga puluh dua. Sudah sama di empat jam! Jawaban D.',
    },
  },
  {
    id: 18,
    stimulusId: 5,
    format: 'multiple-choice',
    prompt:
      'Misalkan $h_A(t)$ dan $h_B(t)$ berturut-turut menyatakan tebal tumpahan minyak $A$ dan tumpahan minyak $B$ tepat setelah $t$ jam. Jika pada suatu saat berlaku $h_A = 4h_B$, maka tepat satu jam kemudian nilai $\\frac{h_A}{h_B}$ adalah ...',
    choices: [
      { key: 'A', label: '2' },
      { key: 'B', label: '4' },
      { key: 'C', label: '6' },
      { key: 'D', label: '8' },
      { key: 'E', label: '16' },
    ],
    correctAnswer: 'D',
    competency: 'Rasio berbanding terbalik kuadrat radius',
    irt: { a: 1.65, b: 1.45 },
    speechPrompt:
      'Soal nomor delapan belas. Jika pada suatu saat tebal tumpahan A sama dengan empat kali tebal tumpahan B, maka tepat satu jam kemudian perbandingan tebal A terhadap tebal B adalah berapa? A: 2. B: 4. C: 6. D: 8. E: 16.',
    formalExplanation: {
      steps: [
        'Karena volume $V = \\pi r^2 h$ selalu tetap, maka ketebalan **berbanding terbalik dengan kuadrat radius**: $h \\propto \\frac{1}{r^2}$.',
        'Dalam **1 jam**: radius $A$ dikali $2^{1/2}$, sehingga luasnya ($r_A^2$) dikali $(2^{1/2})^2 = 2$. Akibatnya $h_A(t+1) = \\frac{1}{2} h_A(t)$.',
        'Dalam **1 jam**: radius $B$ dikali $4^{1/2} = 2$, sehingga luasnya ($r_B^2$) dikali $2^2 = 4$. Akibatnya $h_B(t+1) = \\frac{1}{4} h_B(t)$.',
        'Perbandingan tepat 1 jam kemudian:',
        '$$\\frac{h_A(t+1)}{h_B(t+1)} = \\frac{\\frac{1}{2} h_A(t)}{\\frac{1}{4} h_B(t)} = 2 \\cdot \\frac{h_A(t)}{h_B(t)} = 2 \\times 4 = \\mathbf{8}$$',
      ],
      speechText:
        'Pembahasan formal soal delapan belas. Karena volume tetap, ketebalan berbanding terbalik dengan kuadrat radius. Dalam satu jam, radius A berlipat akar dua sehingga luasnya berlipat dua, maka tebal A menjadi setengah kali semula. Radius B berlipat akar empat yaitu dua sehingga luasnya berlipat empat, maka tebal B menjadi seperempat kali semula. Maka rasio baru menjadi setengah dibagi seperempat yaitu dua kali rasio semula. Dua kali empat sama dengan delapan. Jawaban D.',
    },
    quickExplanation: {
      steps: [
        'Ingat prinsip emas: **tebal = kebalikan faktor kuadrat radius**!',
        'Setiap $1$ jam, laju pertumbuhan **luas** $B$ adalah $2\\times$ lebih cepat dari $A$ (karena $4$ vs $2$).',
        'Jadi setiap $1$ jam, tumpahan $B$ menipis **$2\\times$ lebih cepat** dari $A$ $\\implies$ rasio $\\frac{h_A}{h_B}$ otomatis **dikali $2$**!',
        'Dari $4$ langsung kali $2 = \\mathbf{8}$ (**D**).',
      ],
      speechText:
        'Pembahasan kilat soal delapan belas. Dalam satu jam, luas B melebar empat kali lipat sementara luas A hanya dua kali lipat. Artinya B menipis dua kali lebih cepat dari A, sehingga perbandingan tebal A terhadap B cukup dikalikan dua. Empat kali dua sama dengan delapan. Jawabannya D.',
    },
  },
  {
    id: 19,
    stimulusId: 5,
    format: 'multiple-choice',
    prompt: 'Tebal tumpahan minyak $A$ berkurang menjadi $\\frac{1}{8}$ dari tebal sebelumnya dalam waktu ... jam.',
    choices: [
      { key: 'A', label: '6' },
      { key: 'B', label: '4' },
      { key: 'C', label: '3' },
      { key: 'D', label: '2' },
      { key: 'E', label: '1,5' },
    ],
    correctAnswer: 'C',
    competency: 'Fungsi peluruhan ketebalan akibat kekekalan volume',
    irt: { a: 1.4, b: 0.75 },
    speechPrompt:
      'Soal nomor sembilan belas. Tebal tumpahan minyak A berkurang menjadi seperdelapan dari tebal sebelumnya dalam waktu berapa jam? A: 6 jam. B: 4 jam. C: 3 jam. D: 2 jam. E: 1,5 jam.',
    formalExplanation: {
      steps: [
        'Dari kekekalan volume: $r_A(t_0 + \\Delta t) = r_A(t_0) \\cdot 2^{\\Delta t / 2}$.',
        'Maka rasio ketebalan menjadi: $\\frac{h_A(t_0 + \\Delta t)}{h_A(t_0)} = \\left(\\frac{r_A(t_0)}{r_A(t_0 + \\Delta t)}\\right)^2 = \\frac{1}{(2^{\\Delta t / 2})^2} = \\frac{1}{2^{\\Delta t}}$.',
        'Syarat menjadi $\\frac{1}{8}$ tebal semula: $\\frac{1}{2^{\\Delta t}} = \\frac{1}{8} = \\frac{1}{2^3} \\implies \\Delta t = \\mathbf{3\\text{ jam}}$ (**C**).',
      ],
      speechText:
        'Pembahasan formal soal sembilan belas. Karena radius A berlipat dua pangkat delta t per dua, maka kuadrat radiusnya berlipat dua pangkat delta t. Sehingga tebalnya menjadi seper dua pangkat delta t. Agar menjadi seperdelapan atau seper dua pangkat tiga, maka delta t adalah tiga jam. Jawaban C.',
    },
    quickExplanation: {
      steps: [
        'Dari analisis nomor 18: setiap **1 jam**, tebal $A$ selalu berkurang menjadi **setengahnya** ($\\frac{1}{2}$)!',
        'Tanya diri sendiri: butuh berapa kali dibagi $2$ untuk mencapai $\\frac{1}{8}$?',
        '$\\frac{1}{2} \\to \\frac{1}{4} \\to \\frac{1}{8}$ = tepat **3 langkah** = **3 jam (C)**!',
      ],
      speechText:
        'Pembahasan kilat soal sembilan belas. Tiap satu jam tebal A tinggal setengahnya. Satu jam setengah, dua jam seperempat, tiga jam seperdelapan. Jadi jawabannya pasti tiga jam, yaitu C.',
    },
  },
  {
    id: 20,
    stimulusId: 5,
    format: 'short-answer',
    prompt:
      'Kedua tumpahan minyak ($A$ dan $B$) akan tepat bersinggungan luar setelah ... jam. (Tuliskan jawaban Anda dalam bilangan cacah)',
    unit: 'jam',
    placeholder: 'Contoh: 5',
    correctAnswer: '6',
    competency: 'Pemodelan kuadratik dalam fungsi eksponensial',
    irt: { a: 1.6, b: 1.25 },
    speechPrompt:
      'Soal nomor dua puluh, isian singkat. Kedua tumpahan minyak akan tepat bersinggungan luar setelah berapa jam? Tuliskan jawaban Anda dalam bilangan cacah.',
    formalExplanation: {
      steps: [
        'Dua lingkaran bersinggungan luar jika jumlah kedua radiusnya sama dengan jarak antar pusat: $r_A(t) + r_B(t) = 192$.',
        'Substitusikan rumus radius: $8 \\cdot 2^{t/2} + 2 \\cdot 4^{t/2} = 192$.',
        'Misalkan $u = 2^{t/2}$ (dengan $u > 0$), sehingga $4^{t/2} = u^2$:',
        '$$2u^2 + 8u - 192 = 0 \\implies u^2 + 4u - 96 = 0$$',
        'Faktorkan: $(u + 12)(u - 8) = 0$. Karena $u > 0$, ambil $u = 8$.',
        'Kembalikan ke $t$: $2^{t/2} = 8 = 2^3 \\implies \\frac{t}{2} = 3 \\implies t = \\mathbf{6\\text{ jam}}$.',
      ],
      speechText:
        'Pembahasan formal soal dua puluh. Syarat bersinggungan luar adalah radius A tambah radius B sama dengan jarak antar pusat yaitu seratus sembilan puluh dua meter. Misalkan u sama dengan dua pangkat t per dua. Diperoleh dua u kuadrat tambah delapan u sama dengan seratus sembilan puluh dua. Bagi dua dan faktorkan menjadi u tambah dua belas kali u kurang delapan sama dengan nol. Karena positif, ambil u sama dengan delapan yaitu dua pangkat tiga. Maka t per dua sama dengan tiga, sehingga t sama dengan enam jam.',
    },
    quickExplanation: {
      steps: [
        'Lanjutkan saja tabel lompatan **2 jam** dari nomor 17!',
        '$t = 4$ jam: $r_A = 32$, $r_B = 32$ (total $64 < 192$).',
        '$t = 6$ jam: $r_A = 32 \\times 2 = \\mathbf{64}$, $r_B = 32 \\times 4 = \\mathbf{128}$.',
        'Jumlahkan: $64 + 128 = \\mathbf{192\\text{ m}}$ — pas banget dengan jarak antar pusat! Jawabannya **6 jam**.',
      ],
      speechText:
        'Pembahasan kilat soal dua puluh. Lanjutkan tabel dari soal tujuh belas. Pada jam keempat radius A tiga puluh dua dan radius B tiga puluh dua. Dua jam kemudian yaitu jam keenam, radius A menjadi enam puluh empat dan radius B menjadi seratus dua puluh delapan. Enam puluh empat tambah seratus dua puluh delapan tepat seratus sembilan puluh dua meter. Jadi jawabannya enam jam.',
    },
  },
];
