/* ==========================================================================
   KAVAL — data konten
   Semua teks, proyek, layanan, dan jurnal ada di file ini.
   Ubah di sini, seluruh halaman ikut berubah.
   ========================================================================== */
window.KAVAL = {

  studio: {
    nama: 'KAVAL',
    tagline: 'Studio web design',
    kota: 'Surabaya, Indonesia',
    email: 'halo@kaval.studio',
    wa: '+62 812 3456 7890',
    waLink: 'https://wa.me/6281234567890',
    ig: 'https://instagram.com/kaval.studio',
    li: 'https://linkedin.com/company/kaval-studio',
    jam: 'Senin–Jumat, 09.00–17.00 WIB'
  },

  clients: ['VALO', 'Ruang Seduh', 'ARENA', 'NARA Audio', 'KANDANG', 'Papan Skor', 'Toko Reka', 'Kopi Titik', 'Liga Rakyat', 'Studio Kecil'],

  /* ---------- karya ---------- */
  works: [
    {
      slug: 'valo-gaming-gear',
      index: '01',
      title: 'VALO',
      sector: 'Gaming gear',
      cat: 'company-profile',
      catLabel: 'Company profile',
      year: '2026',
      tags: ['Strategi', 'UI/UX', 'Front-end'],
      duration: '12 minggu',
      cover: 'kaval-cover',
      coverAlt: 'Meja kerja gaming dengan PC RGB dan monitor menampilkan ilustrasi karakter fantasi',
      line: 'Produsen gaming gear dengan 214 SKU dan nol cerita. Katalognya kami susun ulang jadi company profile yang menjelaskan kenapa tiap seri ada.',
      short: 'Dari 214 SKU yang berserakan di halaman katalog jadi satu cerita brand yang bisa dipahami dalam dua menit.',
      metricInline: '1,9× pengajuan reseller',
      metrics: [
        { value: '1,9×', label: 'pengajuan jadi reseller per bulan' },
        { value: '−41%', label: 'bounce rate halaman produk' },
        { value: '3,2×', label: 'waktu baca rata-rata' },
        { value: '0,9 dtk', label: 'LCP di ponsel kelas menengah' }
      ],
      meta: [
        ['Klien', 'VALO Gear — Surabaya'],
        ['Tahun', '2026'],
        ['Lingkup', 'Strategi, arsitektur informasi, desain, front-end'],
        ['Peran', 'Riset, naskah, desain, build']
      ],
      sections: [
        {
          type: 'text',
          label: '01 — Tantangan',
          title: 'Katalog yang tumbuh tanpa arah.',
          paragraphs: [
            'VALO sudah menjual ke 40 kota lewat marketplace. Masalahnya bukan produk. Masalahnya, orang yang mampir dari iklan marketplace mendarat di halaman katalog berisi 214 SKU, lalu keluar dalam dua puluh detik.',
            'Kami mewawancarai 8 pemain, 4 reseller, dan 2 staf VALO. Pola yang muncul konsisten: pembeli tidak mencari “keyboard mechanical”. Mereka mencari jawaban untuk pertanyaan seperti “apa yang cocok buat main Valorant di meja 80 cm”.'
          ],
          list: [
            ['Tiga menu katalog, nol halaman tentang siapa VALO.', 'Pengunjung bisa membandingkan harga, tapi tidak tahu alasan merek ini ada.'],
            ['Spesifikasi lengkap, konteks kosong.', 'Halaman produk menyebut switch, polling rate, dan berat — tanpa menjelaskan untuk siapa seri itu dibuat.'],
            ['Reseller jadi layanan pelanggan tidak resmi.', 'Link produk lama sering berpindah, materi jualan harus diminta lewat WhatsApp.']
          ]
        },
        {
          type: 'decisions',
          label: '02 — Keputusan',
          title: 'Tiga keputusan yang menentukan bentuk situs.',
          intro: 'Kami tidak memulai dari moodboard. Kami mulai dari urutan: apa yang harus dipahami lebih dulu, dan apa yang boleh menyusul.',
          items: [
            ['Beranda untuk brand, /gear untuk katalog', 'Katalog tetap ada dan tetap terindeks. Yang berubah: ia tidak lagi jadi halaman pertama yang harus dipahami pengunjung. Beranda bercerita, katalog menjawab.'],
            ['Setiap seri punya alasan terbit', 'Enam seri utama disusun ulang jadi enam halaman cerita: untuk siapa, di meja seperti apa, kenapa harganya segitu. Spesifikasi pindah ke bawah — tidak dihapus.'],
            ['Panduan pilih tiga pertanyaan', 'Filter lama butuh tujuh klik. Kami ganti dengan tiga pertanyaan (permainan, ukuran meja, anggaran) yang berujung ke maksimal tiga rekomendasi seri.']
          ]
        },
        {
          type: 'phases',
          label: '03 — Proses',
          title: 'Dua belas minggu, empat tahap.',
          items: [
            ['Audit & riset', 'Analitik enam bulan, 14 wawancara, pembacaan ulang semua materi jualan reseller.', '2 minggu'],
            ['Struktur & cerita', 'Peta konten baru, hierarki pesan, naskah untuk enam halaman seri dan satu halaman bengkel.', '3 minggu'],
            ['Desain & sistem', 'Tiga arah visual, lalu satu sistem: grid 12 kolom, satu aksen, komponen produk yang bisa dipakai ulang.', '4 minggu'],
            ['Build & uji', 'Front-end statis, uji baca di 9 ukuran ponsel, uji 5 tugas bersama 6 pengguna.', '3 minggu']
          ]
        },
        {
          type: 'gallery',
          label: '04 — Tampilan',
          title: 'Halaman yang bekerja berurutan.',
          items: [
            { img: 'kaval-wide', alt: 'Close-up keyboard mekanik dengan lampu latar biru dan hijau', caption: 'Beranda', text: 'Satu pesan, satu foto, satu tombol. Tidak ada slider.', wide: true },
            { img: 'kaval-g1', alt: 'Tombol keyboard mekanik dengan lampu hijau dari dekat', caption: 'Halaman seri', text: 'Alasan seri terbit di atas, spesifikasi di bawah.' },
            { img: 'kaval-g3', alt: 'Keyboard mekanik ringkas dengan lampu latar biru di meja gelap', caption: 'Panduan pilih', text: 'Tiga pertanyaan, maksimal tiga rekomendasi.' },
            { img: 'kaval-g2', alt: 'Mouse gaming merah menyala dengan latar gelap', caption: 'Katalog /gear', text: '214 SKU tetap hidup, dikelompokkan ulang per kebutuhan.' },
            { img: 'kaval-g4', alt: 'Deretan tombol keyboard mekanik dengan lampu oranye merah', caption: 'Detail', text: 'Warna dan material jadi bahasa visual yang konsisten.' }
          ]
        },
        {
          type: 'system',
          label: '05 — Sistem',
          title: 'Satu aksen, dua keluarga huruf.',
          colors: [
            ['#0C0C0E', 'Tinta', 'Teks, latar gelap'],
            ['#ECE9E2', 'Kertas', 'Latar terang'],
            ['#FF4A1C', 'Sinyal', 'Aksen, tautan, status'],
            ['#8A8F98', 'Baja', 'Garis, label, metadata']
          ],
          specimens: [
            ['Display', 'Archivo 800, stretch 112%', 'sp-big', 'VALO'],
            ['Teks', 'Archivo 400–600, 17–20 px', 'sp-mid', 'Keyboard yang dibuat untuk meja sempit, bukan untuk daftar spesifikasi.'],
            ['Label', 'JetBrains Mono 500, 11 px, 0.1em', 'sp-mono', 'SERI 01 — VALO TKL / 2026']
          ]
        },
        {
          type: 'results',
          label: '06 — Dampak',
          title: 'Tiga bulan setelah peluncuran.',
          paragraphs: [
            'Situs diluncurkan Maret 2026. Kami membandingkan tiga bulan pertama dengan tiga bulan sebelumnya, dengan trafik berbayar yang dijaga tetap.',
            'Yang paling terasa bukan angka di beranda, tapi perilaku: pengunjung mulai membuka halaman seri sebelum halaman produk, dan reseller berhenti meminta materi jualan lewat WhatsApp.'
          ],
          quote: 'Kami kira masalahnya desain. Ternyata masalahnya urutan. Setelah beranda berhenti jadi katalog, reseller kami sendiri yang paling sering mengirim link situs ke pembeli.',
          cite: 'Rendra Mahesa',
          citeRole: 'Pendiri, VALO Gear'
        }
      ]
    },

    {
      slug: 'ruang-seduh',
      index: '02',
      title: 'RUANG SEDUH',
      sector: 'Coffee shop & roastery',
      cat: 'company-profile',
      catLabel: 'Company profile',
      year: '2025',
      tags: ['Naskah', 'UI/UX', 'Front-end'],
      duration: '8 minggu',
      cover: 'aurora-cover',
      coverAlt: 'Tangan menuang kopi dari kettle ke dripper kaca di bawah cahaya hangat',
      line: 'Kedai kopi yang ramai di akhir pekan tapi sepi di hari kerja. Situsnya kami arahkan ke satu hal yang selama ini tidak pernah dijual: biji kopi mereka sendiri.',
      short: 'Dari “kedai yang bagus buat foto” jadi sumber penjualan biji kopi dan kelas seduh mingguan.',
      metricInline: '2,1× pesanan katering',
      metrics: [
        { value: '2,1×', label: 'permintaan katering per bulan' },
        { value: '+64%', label: 'durasi baca halaman cerita' },
        { value: '38%', label: 'pengunjung membuka halaman biji kopi' }
      ],
      meta: [
        ['Klien', 'Ruang Seduh — Malang'],
        ['Tahun', '2025'],
        ['Lingkup', 'Naskah, fotografi terarah, desain, front-end'],
        ['Peran', 'Riset lapangan, naskah, desain, build']
      ],
      sections: [
        {
          type: 'text',
          label: '01 — Tantangan',
          title: 'Ramai di Sabtu, kosong di Selasa.',
          paragraphs: [
            'Ruang Seduh punya tiga masalah yang saling menutupi: pengunjung datang untuk tempat, bukan untuk kopi; penjualan biji kopi hanya terjadi kalau orang kebetulan bertanya; dan katering untuk kantor di sekitar kedai tidak pernah tahu bahwa mereka melayani itu.',
            'Situs lama hanya berisi menu dan jam buka. Kami diminta membuat “company profile”, tapi setelah dua kali ngobrol di kedai, pemiliknya setuju: yang perlu dijelaskan bukan bangunannya, melainkan cara mereka memilih biji.'
          ],
          list: [
            ['Menu tanpa harga, tanpa cerita asal biji.', 'Pengunjung tidak punya alasan untuk kembali selain suasana.'],
            ['Tiga layanan (kedai, biji, katering) di satu halaman.', 'Katering tenggelam di bawah foto interior.'],
            ['Tidak ada jalur untuk memesan tanpa chat manual.', 'Setiap pesanan katering butuh delapan balasan WhatsApp.']
          ]
        },
        {
          type: 'decisions',
          label: '02 — Keputusan',
          title: 'Satu situs, tiga pintu yang jelas.',
          intro: 'Kami memisahkan tiga audiens ke tiga jalur yang masing-masing punya halaman pembuka sendiri, lalu menyatukannya di beranda.',
          items: [
            ['Beranda menjual “cara memilih biji”', 'Bukan promo. Satu paragraf tentang proses sortir, satu foto panen, satu tautan ke daftar biji.'],
            ['Halaman biji kopi dengan catatan rasa', 'Setiap biji punya tiga kalimat: asal, proses, dan cocok untuk seduhan apa. Tanpa skor rumit.'],
            ['Katering dengan formulir tiga langkah', 'Tanggal, jumlah orang, lokasi — lalu ringkasan otomatis ke WhatsApp. Delapan balasan jadi satu.']
          ]
        },
        {
          type: 'gallery',
          label: '03 — Tampilan',
          title: 'Hangat, tapi tidak nostalgia.',
          items: [
            { img: 'aurora-g1', alt: 'Interior kedai kopi kayu dengan rak dan vas ranting kering', caption: 'Beranda', text: 'Tipografi serif untuk cerita, tanpa tekstur kertas berlebih.' },
            { img: 'aurora-g2', alt: 'Sudut ruang kedai kopi minimal dengan meja kayu dan foto berbingkai', caption: 'Halaman biji kopi', text: 'Tiga kalimat per biji: asal, proses, seduhan.' }
          ]
        },
        {
          type: 'results',
          label: '04 — Dampak',
          title: 'Enam bulan kemudian.',
          paragraphs: [
            'Permintaan katering datang lebih sering di hari kerja, dan 38% pengunjung membuka halaman biji kopi — angka yang bagi kedai sekecil ini berarti percakapan yang dimulai sebelum orang datang.',
            'Yang paling kami sukai: pemilik kedai sekarang memperbarui daftar biji sendiri setiap minggu, tanpa menghubungi kami.'
          ],
          quote: 'Saya kira saya butuh website yang bagus. Ternyata saya butuh kalimat yang menjelaskan kenapa kopi saya pantas dibeli, lalu tempat untuk menaruhnya.',
          cite: 'Anindya Pramesti',
          citeRole: 'Pemilik, Ruang Seduh'
        }
      ]
    },

    {
      slug: 'arena-esports',
      index: '03',
      title: 'ARENA',
      sector: 'Turnamen esports',
      cat: 'web-app',
      catLabel: 'Web app',
      year: '2025',
      tags: ['Produk', 'UI/UX', 'Front-end'],
      duration: '10 minggu',
      cover: 'arena-cover',
      coverAlt: 'Deretan pemain esports di depan komputer dengan lampu ungu dan biru',
      line: 'Penyelenggara turnamen yang menjalankan bracket lewat spreadsheet. Kami buat satu tempat untuk pendaftaran, jadwal, dan hasil.',
      short: 'Bracket manual diganti satu alur: daftar, main, lihat hasil — tanpa admin menyalin nama.',
      metricInline: '11.400 pendaftar',
      metrics: [
        { value: '11.400', label: 'pendaftar turnamen pertama' },
        { value: '−72%', label: 'waktu admin menyusun bracket' },
        { value: '99,9%', label: 'uptime saat babak final' }
      ],
      meta: [
        ['Klien', 'ARENA — komunitas turnamen'],
        ['Tahun', '2025'],
        ['Lingkup', 'Desain produk, sistem pendaftaran, halaman hasil'],
        ['Peran', 'Alur, UI, front-end']
      ],
      sections: [
        {
          type: 'text',
          label: '01 — Tantangan',
          title: 'Satu turnamen, empat puluh spreadsheet.',
          paragraphs: [
            'Panitia ARENA menjalankan turnamen 128 tim dengan formulir, spreadsheet, dan grup chat. Nama tim sering dobel, jadwal berubah tanpa ada yang tahu, dan hasil baru diumumkan dua jam setelah pertandingan.',
            'Mereka tidak meminta aplikasi. Mereka meminta “halaman yang bisa dibagikan ke peserta”. Kami sepakat membangun yang paling kecil dulu: satu alur pendaftaran dan satu papan jadwal yang bisa dilihat siapa saja.'
          ],
          list: [
            ['Pendaftaran lewat formulir yang tidak bisa divalidasi.', 'Nama dobel dan roster kurang baru ketahuan saat hari-H.'],
            ['Jadwal hidup di spreadsheet.', 'Peserta menanyakan jam tanding yang sama berulang kali di grup chat.'],
            ['Hasil tidak punya URL.', 'Tidak bisa dibagikan, tidak bisa diarsipkan.']
          ]
        },
        {
          type: 'decisions',
          label: '02 — Keputusan',
          title: 'Tiga hal yang kami kerjakan, sisanya ditunda.',
          intro: 'Ruang lingkup dijaga ketat: kalau sebuah fitur tidak dipakai di hari turnamen, fitur itu tidak masuk.',
          items: [
            ['Pendaftaran dengan kode tim', 'Satu kode untuk satu tim. Kapten mengisi roster, anggota tidak perlu membuat akun.'],
            ['Papan jadwal publik', 'Satu URL untuk semua pertandingan, bisa disematkan di grup chat. Diperbarui panitia dalam tiga klik.'],
            ['Halaman hasil yang bisa diarsipkan', 'Setiap turnamen punya URL permanen dengan bracket dan pemenang — jadi portofolio penyelenggara.']
          ]
        },
        {
          type: 'gallery',
          label: '03 — Tampilan',
          title: 'Terbaca di ponsel, di pinggir lapangan.',
          items: [
            { img: 'arena-g1', alt: 'Lima pemain esports merayakan kemenangan bersama di panggung', caption: 'Halaman turnamen', text: 'Jadwal dan hasil dalam satu papan, dirancang untuk layar ponsel.' }
          ]
        },
        {
          type: 'results',
          label: '04 — Dampak',
          title: 'Final tanpa satu pun pertanyaan jadwal.',
          paragraphs: [
            'Turnamen pertama memakai sistem ini mencatat 11.400 pendaftar di tiga cabang. Waktu admin menyusun bracket turun dari dua hari menjadi setengah hari.',
            'Beban terbesar justru bukan di babak final, tapi di hari pendaftaran terakhir — dan itu terlihat jelas di data, jadi bisa direncanakan.'
          ],
          quote: 'Yang berubah bukan cuma waktu kerja panitia. Peserta berhenti bertanya jam tanding, dan itu yang paling melegakan.',
          cite: 'Bagas Nurwanto',
          citeRole: 'Koordinator, ARENA'
        }
      ]
    },

    {
      slug: 'nara-audio',
      index: '04',
      title: 'NARA',
      sector: 'Audio & headset',
      cat: 'e-commerce',
      catLabel: 'E-commerce',
      year: '2024',
      tags: ['Riset belanja', 'UI/UX', 'Front-end'],
      duration: '9 minggu',
      cover: 'studio-wide',
      coverAlt: 'Headphone hitam berlapis kain di atas permukaan gelap, dilihat dari atas',
      line: 'Toko headset yang kehilangan penjualan bukan di harga, tapi di halaman yang tidak bisa menjawab “ini cocok buat saya?”.',
      short: 'Katalog headset dengan panduan kecocokan — dan tiket tanya ukuran yang turun 28%.',
      metricInline: '+34% konversi organik',
      metrics: [
        { value: '+34%', label: 'konversi kunjungan organik' },
        { value: '−28%', label: 'tiket bertanya ukuran & kecocokan' },
        { value: '1,4×', label: 'nilai pesanan rata-rata' }
      ],
      meta: [
        ['Klien', 'NARA Audio — distributor headset'],
        ['Tahun', '2024'],
        ['Lingkup', 'Riset belanja, halaman produk, panduan kecocokan'],
        ['Peran', 'Riset, desain, front-end']
      ],
      sections: [
        {
          type: 'text',
          label: '01 — Tantangan',
          title: 'Tiga belas headset, satu pertanyaan yang sama.',
          paragraphs: [
            'NARA menjual 13 model headset dari empat merek. Halaman produknya rapi, fotonya bagus, tapi tim layanan pelanggan menjawab pertanyaan yang sama setiap hari: “kalau buat kerja di kantor sambil dengar musik, yang mana?”',
            'Kami membaca 240 percakapan chat dan menemukan bahwa pembeli memakai tiga pertanyaan untuk memilih: dipakai di mana, pakai kabel atau tidak, dan seberapa penting peredam bising.'
          ],
          list: [
            ['Perbandingan hanya berupa tabel spesifikasi.', 'Pembeli tidak bisa memetakan spesifikasi ke situasi mereka.'],
            ['Tidak ada rekomendasi lintas merek.', 'Pengunjung yang ragu memilih keluar dan kembali ke marketplace.'],
            ['Halaman produk panjang tanpa ringkasan.', 'Tiga paragraf pertama selalu tentang sejarah merek, bukan tentang produknya.']
          ]
        },
        {
          type: 'decisions',
          label: '02 — Keputusan',
          title: 'Menjual kecocokan, bukan spesifikasi.',
          intro: 'Tiga pertanyaan yang sama dari chat kami jadikan struktur halaman.',
          items: [
            ['Ringkasan “cocok untuk” di atas lipatan', 'Tiga situasi pemakaian dengan kalimat pendek, sebelum spesifikasi apa pun.'],
            ['Panduan kecocokan lintas merek', 'Satu halaman yang membandingkan 13 model berdasarkan situasi, bukan angka.'],
            ['Halaman produk dengan perbandingan langsung', 'Dua model bisa diletakkan bersebelahan tanpa berpindah halaman.']
          ]
        },
        {
          type: 'gallery',
          label: '03 — Tampilan',
          title: 'Tenang, gelap, dan tidak berisik.',
          items: [
            { img: 'studio-wide', alt: 'Headphone hitam di permukaan gelap dengan ruang kosong di kiri', caption: 'Beranda', text: 'Ruang kosong dipakai untuk teks, bukan untuk dekorasi.', wide: true }
          ]
        },
        {
          type: 'results',
          label: '04 — Dampak',
          title: 'Dua kuartal setelah rilis.',
          paragraphs: [
            'Konversi dari kunjungan organik naik 34%, dan tiket bertanya soal ukuran serta kecocokan turun 28%. Nilai pesanan rata-rata naik karena pembeli berani memilih model yang lebih mahal setelah membandingkan.',
            'Tim NARA sekarang memakai halaman panduan itu sebagai lampiran jawaban chat — halaman yang kami buat untuk pembeli ternyata dipakai juga oleh tim penjualan.'
          ],
          quote: 'Kami berhenti menjelaskan spesifikasi. Kami mulai menjelaskan situasi. Pertanyaan di chat langsung berkurang.',
          cite: 'Tirta Wijaya',
          citeRole: 'Kepala Penjualan, NARA Audio'
        }
      ]
    },

    {
      slug: 'kandang-esports',
      index: '05',
      title: 'KANDANG',
      sector: 'Organisasi esports',
      cat: 'company-profile',
      catLabel: 'Company profile',
      year: '2024',
      tags: ['Identitas', 'Naskah', 'Front-end'],
      duration: '6 minggu',
      cover: 'kaval-hero',
      coverAlt: 'Meja kerja gaming dengan monitor menyala dan keyboard di bawah cahaya biru dan oranye',
      line: 'Organisasi esports dengan enam divisi dan sponsor yang tidak pernah tahu siapa pemainnya. Situsnya kami bangun sebagai profil tim yang bisa diperbarui sendiri.',
      short: 'Profil organisasi yang menjelaskan divisi, pemain, dan prestasi — dengan data yang dikelola sendiri lewat satu file.',
      metricInline: '3,1× pendaftaran member',
      metrics: [
        { value: '3,1×', label: 'pendaftaran member baru' },
        { value: '+48%', label: 'penjualan merchandise' },
        { value: '0,7 dtk', label: 'LCP halaman profil' }
      ],
      meta: [
        ['Klien', 'KANDANG Esports — Jakarta'],
        ['Tahun', '2024'],
        ['Lingkup', 'Identitas web, naskah, halaman divisi, front-end'],
        ['Peran', 'Arah visual, naskah, build']
      ],
      sections: [
        {
          type: 'text',
          label: '01 — Tantangan',
          title: 'Enam divisi, satu halaman “about”.',
          paragraphs: [
            'KANDANG punya enam divisi, 27 pemain, dan prestasi yang tersebar di highlight Instagram. Situsnya hanya satu halaman tentang, dengan foto tim dua tahun lalu.',
            'Sponsor yang datang selalu bertanya hal yang sama: siapa pemainnya, divisi apa saja, dan prestasi apa yang bisa dipakai untuk kampanye. Jawabannya selalu berupa file PDF yang berbeda-beda.'
          ],
          list: [
            ['Pemain tidak punya halaman profil.', 'Tidak ada tempat resmi untuk memperkenalkan roster.'],
            ['Prestasi tidak terarsip.', 'Kemenangan hilang di feed setelah satu minggu.'],
            ['Materi sponsor terpisah-pisah.', 'Setiap penawaran butuh file baru.']
          ]
        },
        {
          type: 'decisions',
          label: '02 — Keputusan',
          title: 'Situs sebagai arsip yang hidup.',
          intro: 'Organisasi esports berubah setiap musim. Situs harus bisa ikut berubah tanpa tim desain.',
          items: [
            ['Halaman per divisi dengan roster', 'Setiap divisi punya halaman sendiri: roster, pelatih, prestasi musim ini.'],
            ['Arsip turnamen', 'Setiap kejuaraan punya entri permanen dengan tanggal dan hasil — bisa ditautkan dari materi sponsor.'],
            ['Konten dikelola dari satu file data', 'Roster dan prestasi disunting sebagai daftar di satu berkas, tanpa CMS berat.']
          ]
        },
        {
          type: 'gallery',
          label: '03 — Tampilan',
          title: 'Gelap, tegas, tanpa ornamen berlebih.',
          items: [
            { img: 'kaval-hero', alt: 'Meja kerja gaming dengan monitor dan keyboard di bawah lampu biru oranye', caption: 'Halaman divisi', text: 'Roster dan prestasi dalam satu alur vertikal.', tall: true }
          ]
        },
        {
          type: 'results',
          label: '04 — Dampak',
          title: 'Satu musim penuh.',
          paragraphs: [
            'Pendaftaran member baru naik tiga kali lipat di musim pertama. Penjualan merchandise naik 48% setelah setiap divisi punya halaman yang bisa ditautkan dari bio media sosial.',
            'Waktu tim KANDANG menyiapkan materi sponsor turun dari tiga hari menjadi satu sore.'
          ],
          quote: 'Sekarang kami tidak lagi menjelaskan diri lewat PDF. Cukup kirim satu tautan.',
          cite: 'Yudha Pratama',
          citeRole: 'Manajer, KANDANG Esports'
        }
      ]
    }
  ],

  /* ---------- layanan ---------- */
  layanan: [
    {
      num: '01',
      title: 'Strategi & arah konten',
      desc: 'Sebelum ada desain: apa yang harus dipahami pengunjung lebih dulu, dalam urutan apa, dan dengan kalimat seperti apa.',
      out: ['Peta audiens & pesan', 'Arsitektur informasi', 'Naskah halaman inti'],
      time: '2–3 minggu'
    },
    {
      num: '02',
      title: 'Desain antarmuka & sistem',
      desc: 'Satu arah visual yang dikunci jadi sistem: grid, skala huruf, warna, komponen. Bukan sekumpulan halaman yang berdiri sendiri.',
      out: ['Arah visual', 'Sistem komponen', 'Prototipe interaktif'],
      time: '3–5 minggu'
    },
    {
      num: '03',
      title: 'Build front-end cepat',
      desc: 'Situs statis yang bisa di-host di mana saja, tanpa plugin, tanpa database. Ringan, aman, dan cepat dibuka di ponsel kelas menengah.',
      out: ['Front-end statis', 'Skor performa', 'Panduan penyuntingan'],
      time: '2–4 minggu'
    },
    {
      num: '04',
      title: 'Perawatan & iterasi',
      desc: 'Setelah rilis, situs perlu dibaca datanya dan dirapikan. Kami kerjakan perubahan kecil dan uji baca setiap bulan.',
      out: ['Uji baca bulanan', 'Iterasi kecil', 'Laporan ringkas'],
      time: 'Bulanan'
    }
  ],

  proses: [
    ['Temu & audit', 'Ngobrol dengan tim, baca data, telusuri materi jualan yang ada. Kami cari tahu apa yang sebenarnya ditanyakan pelanggan.', '1–2 minggu'],
    ['Struktur & cerita', 'Peta konten, urutan pesan, dan naskah. Belum ada desain di tahap ini — dan itu disengaja.', '2–3 minggu'],
    ['Desain & sistem', 'Dua arah visual, satu yang dipilih. Lalu sistem komponen dan prototipe yang bisa diklik.', '3–4 minggu'],
    ['Bangun & serahkan', 'Front-end, uji baca di ponsel nyata, panduan penyuntingan, dan satu sesi serah terima.']
  ],

  /* ---------- angka ---------- */
  stats: [
    ['38', 'proyek diluncurkan sejak 2021'],
    ['11', 'industri yang berbeda'],
    ['92%', 'klien kembali untuk proyek kedua'],
    ['0,9 dtk', 'median LCP situs yang kami bangun']
  ],

  /* ---------- paket ---------- */
  paket: [
    {
      name: 'Profil',
      tag: 'Untuk merek yang baru mulai',
      price: 'Rp 28–42 jt',
      unit: 'sekali kerja',
      desc: 'Company profile 6–8 halaman yang menjelaskan siapa kamu, untuk siapa, dan kenapa. Cocok untuk merek dengan satu lini produk.',
      items: ['6–8 halaman', 'Naskah & desain', 'Front-end statis', 'Panduan penyuntingan'],
      featured: false,
      foot: '3–4 minggu'
    },
    {
      name: 'Profil +',
      tag: 'Untuk merek multi-lini',
      price: 'Rp 55–85 jt',
      unit: 'sekali kerja',
      desc: 'Untuk merek dengan banyak lini produk: company profile, halaman seri, panduan pilih, dan katalog yang tetap hidup.',
      items: ['12–16 halaman', 'Halaman seri & panduan pilih', 'Migrasi katalog lama', 'Uji baca 6 pengguna'],
      featured: true,
      foot: '5–7 minggu'
    },
    {
      name: 'Terus hidup',
      tag: 'Setelah rilis',
      priceLabel: 'Mulai dari',
      price: 'Rp 6,5 jt',
      per: '/ bulan',
      unit: 'per bulan',
      desc: 'Situs yang dibiarkan akan basi. Kami baca datanya, uji baca, dan kerjakan perubahan kecil setiap bulan.',
      items: ['Iterasi kecil 2× sebulan', 'Uji baca bulanan', 'Laporan ringkas', 'Jam tanggap 2 hari kerja'],
      featured: false,
      foot: 'Retainer'
    }
  ],

  /* ---------- jurnal ---------- */
  jurnal: [
    {
      tag: 'Esai',
      date: 'Desember 2026',
      read: '6 menit',
      title: 'Company profile bukan katalog: kenapa situs brand gagal menjual',
      excerpt: 'Katalog menjawab “apa yang ada”. Company profile menjawab “kenapa ini ada”. Kebanyakan situs berhenti di yang pertama, lalu bingung kenapa pengunjung tidak bertahan.',
      lead: true,
      body: [
        'Ada satu pola yang kami temui hampir di setiap merek yang datang ke kami: produknya sudah jelas, tapi situsnya tidak bisa menjelaskan produk itu dalam dua menit. Yang ada di layar adalah daftar. Foto, nama, harga, tombol beli. Semuanya benar, dan semuanya tidak menolong orang memutuskan.',
        'Katalog menjawab pertanyaan “apa yang ada”. Company profile menjawab pertanyaan yang lebih awal: kenapa merek ini ada, untuk siapa, dan apa yang mereka lakukan secara berbeda. Tanpa jawaban itu, harga jadi satu-satunya pembanding — dan merek kecil selalu kalah di harga.',
        'Ini bukan soal estetika. Situs yang hanya katalog memaksa pengunjung menyimpulkan sendiri. Sebagian kecil sanggup. Sebagian besar tidak, lalu keluar. Yang bisa dilakukan situs adalah menyusun urutan: konteks dulu, alasan kedua, spesifikasi terakhir. Setelah urutan itu benar, desain punya pekerjaan yang jelas.',
        'Praktisnya, kami mulai dengan satu pertanyaan ke klien: kalau pelanggan cuma punya dua menit di situsmu, kalimat apa yang harus mereka ingat? Jawaban itu jadi beranda. Sisanya jadi halaman.'
      ]
    },
    {
      tag: 'Catatan',
      date: 'November 2026',
      read: '4 menit',
      title: 'Kami berhenti memakai hero slider. Ini yang kami pakai sebagai gantinya',
      excerpt: 'Slider memberi ruang untuk lima pesan, dan memastikan tidak ada satu pun yang terbaca. Satu gambar, satu kalimat, satu tombol bekerja lebih sering.',
      body: [
        'Hero slider selalu terdengar masuk akal saat rapat: “kita punya lima keunggulan, tampilkan semua di atas”. Di layar, hasilnya satu: tidak ada yang dibaca. Pengunjung melihat gambar pertama, lalu menggulir.',
        'Gantinya sederhana. Satu gambar yang dipilih dengan sengaja, satu kalimat yang menyebut apa yang kamu jual, satu tombol ke tindakan yang paling penting. Kalau ada pesan lain, pesan itu mendapat bagiannya sendiri di bawah.',
        'Kami juga berhenti memakai teks di atas foto yang ramai. Kalau foto tidak punya ruang kosong, kami potong atau ganti — bukan menambah lapisan gelap sampai teksnya terbaca.'
      ]
    },
    {
      tag: 'Teknis',
      date: 'Oktober 2026',
      read: '5 menit',
      title: 'Situs statis untuk merek kecil: lebih cepat, lebih murah, lebih tahan lama',
      excerpt: 'Tanpa database, tanpa plugin, tanpa pembaruan keamanan bulanan. Untuk company profile, hampir semua kebutuhan bisa diselesaikan dengan HTML, CSS, dan satu file data.',
      body: [
        'Company profile bukan aplikasi. Isinya halaman yang jarang berubah, beberapa gambar, dan formulir. Untuk kebutuhan itu, CMS berat dan plugin sering menambah masalah, bukan mengurangi.',
        'Situs statis yang kami bangun memuat seluruh halaman sebagai berkas, dengan satu file data untuk bagian yang perlu diperbarui — daftar produk, roster, jurnal. Hasilnya: waktu muat di bawah satu detik di ponsel kelas menengah, dan tidak ada permukaan yang perlu ditambal tiap bulan.',
        'Untuk tim yang tidak nyaman menyunting berkas, kami sediakan satu halaman panduan dan satu sesi serah terima. Kalau nanti butuh CMS, struktur datanya sudah siap dipindahkan.'
      ]
    }
  ]
};
