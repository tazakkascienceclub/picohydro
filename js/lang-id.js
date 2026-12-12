I18N.reg('id', {
ui: {
  skip: 'Langsung ke konten',
  nav: { home: 'Beranda', article: 'Artikel', team: 'Tim Peneliti', inst: 'Institusi', gallery: 'Galeri', dash: 'Dashboard', testi: 'Testimoni' },
  title: 'Implementasi Generator Pico-Hidro sebagai Catu Daya Node Sensor LoRa dan Penerangan Area Reservoir',
  footer: '© 2026 KMI Pondok Modern Tazakka. Website ini dibuat dari artikel penelitian “Implementasi Generator Pico-Hidro sebagai Catu Daya Node Sensor LoRa dan Penerangan Area Reservoir”.',
  close: 'Tutup', prev: 'Sebelumnya', next: 'Berikutnya', pause: 'Jeda', play: 'Putar', placeholder: 'Teks pengganti'
},
home: {
  kicker: 'Artikel penelitian · KMI Pondok Modern Tazakka · 2026',
  lead: 'Air yang setiap hari sudah keluar dari reservoir bisa menyalakan node pemantau LoRa sekaligus lampu di sekitar reservoir. Generator pico-hidro mengubah aliran itu menjadi listrik, tanpa infrastruktur baru.',
  cta1: 'Baca artikel', cta2: 'Kenali tim', cta3: 'Buka dashboard',
  statsK: 'Angka kunci', statsT: 'Yang ditunjukkan hasil pengukuran',
  s: {
    head: 'Head pada rancangan', eff: 'Efisiensi konversi tertinggi (pada 2,0 L/s)', pow: 'Energi listrik terbesar per jam (pada 2,5 L/s)',
    dem: 'Kebutuhan harian lampu dan node LoRa', hrs: 'Jam aliran pada 2,0 L/s untuk memenuhinya', bat: 'Cadangan baterai tanpa aliran air'
  },
  u: { m: 'm', pct: '%', whh: 'Wh/jam', wh: 'Wh/hari', h: 'jam', d: 'hari' },
  glK: 'Sekilas', glT: 'Masalah, pendekatan, temuan',
  gl: [
    { t: 'Masalahnya', p: 'Node pemantau reservoir letaknya jauh dari jaringan listrik dan butuh daya sepanjang waktu. Panel surya berhenti saat malam, sedangkan kabel panjang mahal dan mudah rusak.' },
    { t: 'Pendekatannya', p: 'Turbin mini dengan generator 12 V di pipa keluaran reservoir, pengendali pengisian, dan baterai LiFePO₄ 12,8 V 50 Ah menyuplai node ESP32 + LoRa SX1276 serta dua lampu LED 10 W.' },
    { t: 'Temuannya', p: 'Pada head 8 m generator menghasilkan 11,0–76,6 Wh per jam dengan efisiensi 28,0–42,0%. Sekitar 4,5 jam aliran pada 2,0 L/s sudah memenuhi kebutuhan harian 296 Wh.' }
  ],
  canvasLabel: 'Animasi: air jatuh dari reservoir melewati turbin, mengisi baterai, menyalakan lampu, dan menghidupkan node LoRa.'
},
art: {
  tabsLabel: 'Bagian artikel', toc: 'Di halaman ini', refsTab: 'Referensi', pdfTab: 'Halaman PDF',
  download: 'Unduh PDF asli', dlFail: 'Unduhan tidak bisa dimulai; PDF dibuka di tab baru.',
  zoomIn: 'Perbesar', zoomOut: 'Perkecil', page: 'Halaman', of: 'dari', fit: 'Atur ulang zoom', pdfNote: 'Halaman asli artikel dalam bentuk gambar.',
  compiled: 'Disusun oleh', cover: 'KMI Pondok Modern Tazakka · 2026',
  tabs: { abstract: 'Abstrak', ch1: '1 · Pendahuluan', ch2: '2 · Tinjauan Pustaka', ch3: '3 · Metode Penelitian', ch4: '4 · Hasil dan Pembahasan', ch5: '5 · Kesimpulan' },
  eq: {
    ep: 'm = massa air (kg), g = 9,81 m/s², h = head (m)',
    ek: 'v = kecepatan aliran (m/s)',
    v: 'Q = debit (m³/s), A = luas penampang pipa (m²)',
    ee: 'V = tegangan (V), I = arus (A), t = waktu (jam)',
    eta: 'Bagian energi air yang tersedia yang menjadi listrik'
  },
  fig: {
    f1: { cap: 'Gambar 1. Diagram blok generator pico-hidro dan node pemantau LoRa', alt: 'Diagram blok: reservoir, pipa pesat dengan bypass, turbin dan generator, penyearah dan pengendali pengisian, baterai LiFePO₄, konverter buck, lampu LED, node ESP32 LoRa, dan gateway.', cat: 'Diagram' },
    f2: { cap: 'Gambar 2. Pemasangan sistem di area reservoir Pondok Modern Tazakka', alt: 'Seorang teknisi berjongkok di samping reservoir beton biru, mengerjakan pipa keluaran; panel listrik dan tiang lampu terpasang di dinding.', cat: 'Foto' },
    f3: { cap: 'Gambar 3. Perkiraan daya listrik terhadap debit untuk tiga nilai head', alt: 'Grafik garis daya listrik terhadap debit untuk head 5, 8, dan 11 m, dengan garis putus-putus pada kebutuhan beban rata-rata sekitar 12,3 W.', cat: 'Grafik' }
  },
  tbl: {
    t1: { cap: 'Tabel 1. Komponen utama sistem', head: ['Komponen', 'Spesifikasi', 'Fungsi'],
      rows: [
        ['Turbin air mini + generator', '12 V DC, maks. ±80 W, ulir pipa 1–2 inci', 'Pembangkitan daya'],
        ['Pengendali pengisian', 'Konverter buck dengan proteksi arus lebih', 'Pengisian baterai'],
        ['Baterai', 'LiFePO₄ 12,8 V 50 Ah dengan BMS', 'Penyimpanan energi'],
        ['Mikrokontroler', 'ESP32 DevKit', 'Pengolahan data'],
        ['Modul komunikasi', 'LoRa SX1276 433/920 MHz', 'Pengiriman data'],
        ['Sensor tinggi air', 'JSN-SR04T ultrasonik (tahan air)', 'Level reservoir'],
        ['Sensor aliran', 'Sensor aliran efek Hall', 'Debit'],
        ['Sensor arus–tegangan', 'INA219', 'Daya generator'],
        ['Penerangan', '2 × LED 12 V 10 W + LDR dan relai', 'Lampu malam'],
        ['Pipa dan katup', 'PVC, katup bypass, pengukur tekanan', 'Jalur aliran dan uji tekanan']
      ] },
    t2: { cap: 'Tabel 2. Energi air dan energi listrik per jam operasi (h = 8 m, pipa 38 mm)',
      head: ['Debit (L/s)', 'Massa air (kg)', 'Kecepatan (m/s)', 'Energi potensial (Wh)', 'Energi kinetik (Wh)', 'Energi listrik (Wh)'] },
    t3: { cap: 'Tabel 3. Energi listrik terukur dan efisiensi konversi (1 jam per debit)',
      head: ['Debit (L/s)', 'Tegangan (V)', 'Arus (A)', 'Energi listrik (Wh)', 'Efisiensi (%)'] },
    t4: { cap: 'Tabel 4. Kebutuhan energi beban harian', head: ['Beban', 'Daya (W)', 'Durasi (jam)', 'Energi (Wh)'],
      r1: 'Node ESP32 + LoRa + sensor', p1: '0,5 (rata-rata, konservatif)', r2: '2 × lampu LED 10 W', total: 'Total', loss: 'Total termasuk rugi konversi (efisiensi 85%)' },
    t5: { cap: 'Tabel 5. Neraca energi harian menurut lama aliran (keluaran terukur: 47,2 Wh/jam pada 1,5 L/s dan 65,9 Wh/jam pada 2,0 L/s)',
      head: ['Lama aliran (jam/hari)', 'Energi pada 1,5 L/s (Wh)', 'Energi pada 2,0 L/s (Wh)', 'Kebutuhan (Wh)'] }
  },
  sec: {
    abstract: { t: 'Abstrak', b: [
      ['p', 'Sistem pemantauan air berbasis Internet of Things (IoT) di pondok pesantren biasanya dipasang di sekitar reservoir yang jauh dari jaringan listrik, sehingga penyediaan daya menjadi kendala utama. Kami memanfaatkan air yang mengalir turun dari reservoir Pondok Modern Tazakka untuk membangkitkan listrik dengan generator pico-hidro. Tujuan kami adalah menghitung energi yang dibawa air saat mencapai turbin (potensial dan kinetik), mengukur energi listrik yang dihasilkan, mencari efisiensi konversinya, dan memakai listrik itu untuk menerangi area reservoir serta menjalankan node LoRa yang memantau pasokan air.'],
      ['p', 'Sistem ini menggabungkan turbin air mini dengan generator 12 V, pengendali pengisian, baterai LiFePO₄ 12,8 V 50 Ah, node ESP32 dengan modul LoRa SX1276, sensor tinggi air, sensor aliran, sensor arus–tegangan INA219, dan lampu LED 12 V. Pada head 8 m dan debit 0,5–2,5 L/s, air membawa energi potensial 39,2–196,2 Wh per jam, sedangkan energi kinetiknya di dalam pipa hanya 0,05–6,07 Wh per jam (kurang dari 3,1%), sehingga head jauh lebih penting daripada kecepatan.'],
      ['p', 'Dalam pengujian, generator menghasilkan 11,0–76,6 Wh per jam dengan efisiensi konversi 28,0–42,0%, dengan puncak pada 2,0 L/s. Lampu dan node LoRa bersama-sama membutuhkan sekitar 296 Wh per hari; kebutuhan itu bisa dipenuhi oleh sekitar 4,5 jam aliran pada 2,0 L/s, atau sekitar 6,3 jam pada 1,5 L/s, dan baterai menyimpan cadangan sekitar 1,7 hari. Air yang sudah keluar dari reservoir setiap hari karenanya dapat menghidupkan pemantauan sekaligus penerangan, tanpa infrastruktur baru.'],
      ['kw', 'Kata kunci', 'pico-hidro, reservoir, catu daya mandiri, LoRa, ESP32, energi terbarukan']
    ] },
    ch1: { n: 'Bab 1', t: 'Pendahuluan', b: [
      ['p', 'Air bersih adalah kebutuhan dasar di pondok pesantren. Air dipakai untuk wudu, mandi, mencuci, dan memasak. Agar pasokannya aman, Pondok Modern Tazakka telah membangun sistem pemantauan reservoir berbasis mikrokontroler ESP32 dan radio LoRa, yang mengirim data tinggi air dan konsumsi ke pusat komando. LoRa dipilih karena jangkauannya jauh dengan daya yang sangat kecil [1,2].'],
      ['p', 'Node pemantau memang hemat daya, tetapi tetap membutuhkannya sepanjang waktu. Reservoir biasanya jauh dari gedung utama, sehingga menarik kabel ke sana mahal dan rawan gangguan. Panel surya bergantung pada cuaca dan tidak menghasilkan apa pun di malam hari [3], padahal area reservoir juga perlu penerangan setelah gelap.'],
      ['p', 'Sementara itu, air dalam jumlah besar mengalir karena gravitasi dari reservoir ke jaringan distribusi setiap hari, dan energi pada aliran itu selama ini terbuang. Sejumlah penelitian menunjukkan bahwa turbin kecil dapat memulihkan energi dari jaringan pipa air tanpa mengganggu fungsi utamanya [4,5]. Generator berdaya di bawah 5 kW, yang disebut pico-hidro, cocok untuk beban kecil seperti perangkat IoT dan penerangan [6,7].'],
      ['p', 'Penelitian ini memanfaatkan aliran keluar reservoir sebagai sumber daya melalui generator pico-hidro. Listriknya menerangi area reservoir dan menyuplai node LoRa yang memantau pasokan air, sehingga sistem pemantauan berjalan dengan energi dari air yang justru dipantaunya.'],
      ['p', 'Untuk itu, penelitian ini mengkaji empat hal: berapa besar energi potensial dan kinetik yang dibawa air saat jatuh dari reservoir ke turbin, berapa energi listrik yang dihasilkan turbin, seberapa efisien energi air itu dikonversi menjadi listrik, dan apakah listrik itu cukup untuk menerangi area reservoir serta menjalankan node LoRa yang memantau pasokan air.'],
      ['p', 'Dengan demikian, penelitian ini bertujuan memanfaatkan aliran keluar reservoir sebagai sumber listrik, mengukur energi air, keluaran listrik turbin, dan efisiensi konversinya, serta memakai listrik itu untuk penerangan dan node pemantau LoRa. Hasilnya adalah catu daya yang bersih dan mandiri, yang juga memberi santri cara langsung untuk belajar tentang energi terbarukan.']
    ] },
    ch2: { n: 'Bab 2', t: 'Tinjauan Pustaka', b: [
      ['h', 'I', 'Pembangkitan Listrik Pico-Hidro'],
      ['p', 'Pembangkit listrik tenaga air dikelompokkan menurut kapasitasnya, dan yang berdaya di bawah 5 kW disebut pico-hidro [8]. Paish [6] menyebut tenaga air skala kecil sebagai salah satu pilihan energi terbarukan yang paling hemat biaya dan andal untuk daerah terpencil. Keluarannya bergantung pada dua faktor utama, yaitu head (seberapa jauh air jatuh) dan debit, bersama efisiensi turbin dan generator [7].'],
      ['p', 'Pemilihan turbin bergantung pada kombinasi head dan debit. Williamson dkk. [8] menemukan bahwa turbin propeller dan Turgo adalah pilihan yang baik untuk pico-hidro head rendah. Turbin crossflow menangani debit yang berubah-ubah dengan baik, karena efisiensinya cukup stabil pada beban sebagian [9]. Elbatran dkk. [10] juga menunjukkan besarnya potensi turbin head rendah berbiaya murah untuk menghadirkan listrik ke daerah perdesaan dan terpencil.'],
      ['h', 'II', 'Energi Potensial, Energi Kinetik, dan Efisiensi Konversi'],
      ['p', 'Air di reservoir menyimpan energi potensial karena ketinggiannya:'],
      ['eq', 'ep'],
      ['p', 'Saat air mengalir turun di dalam pipa, sebagian energi potensial itu menjadi energi kinetik, dengan kecepatan aliran diperoleh dari debit dibagi luas penampang pipa [7]:'],
      ['eq', 'ek'], ['eq', 'v'],
      ['p', 'Energi kinetik hanyalah energi potensial dalam bentuk lain, sehingga total energi yang tersedia pada air sama dengan energi potensial awalnya.'],
      ['p', 'Turbin mengubah energi air menjadi putaran, dan generator mengubah putaran itu menjadi listrik:'],
      ['eq', 'ee'],
      ['p', 'Efisiensi konversi adalah bagian dari energi air yang tersedia yang berakhir sebagai listrik:'],
      ['eq', 'eta'],
      ['p', 'Nilainya selalu di bawah 100% karena energi hilang akibat gesekan di pipa serta di dalam turbin dan generator. Pembangkit mikro-hidro yang dirancang baik dapat mencapai 70–90% [7], sedangkan turbin pico-hidro sederhana berbiaya rendah biasanya jauh di bawahnya [10].'],
      ['h', 'III', 'Pemulihan Energi pada Jaringan Air (Hidro dalam Pipa)'],
      ['p', 'Energi air tidak harus berasal dari sungai; jaringan pipa yang sudah ada juga bisa menyediakannya. McNabola dkk. [4] menunjukkan bahwa jaringan pasokan air membawa tekanan berlebih di banyak titik. Tekanan itu biasanya dibuang di katup pereduksi tekanan, padahal mikro-turbin dapat mengubahnya menjadi listrik. Casini [5] menunjukkan bahwa hidro dalam pipa bekerja baik pada skala kota maupun gedung untuk beban kecil seperti sensor dan penerangan, dan Bousquet dkk. [11] menemukan potensi serupa pada jaringan air limbah. Semua itu tidak memerlukan bendungan atau saluran baru.'],
      ['h', 'IV', 'Komunikasi LoRa dan Catu Daya IoT'],
      ['p', 'LoRa (Long Range) adalah teknologi Low Power Wide Area Network (LPWAN) yang dapat berkomunikasi sejauh beberapa kilometer dengan daya yang sangat kecil [1,2]. Mekki dkk. [12] membandingkan teknologi LPWAN dan menyimpulkan bahwa LoRa cocok untuk jaringan pribadi berskala besar, karena dapat dipasang tanpa langganan. Namun konsumsi daya yang rendah tidak menghilangkan kebutuhan akan daya; untuk jangka panjang, keandalan perangkat IoT hanya sebaik sumber energinya. Raghunathan dkk. [3] menekankan bahwa sistem pemanen energi untuk perangkat nirkabel membutuhkan penyimpanan dan pengelolaan daya yang cermat, karena sumber terbarukan datang dan pergi.'],
      ['h', 'V', 'Posisi Penelitian'],
      ['p', 'Sebagian besar penelitian terdahulu meninjau pico-hidro untuk listrik rumah tangga di sepanjang sungai, atau pemulihan energi pada jaringan air perkotaan yang besar. Penelitian ini mengisi celah di antara keduanya. Penelitian ini memakai aliran keluar reservoir pesantren, menganalisis energi dan efisiensi konversinya, dan menghubungkannya dengan sistem pemantauan LoRa yang juga mencatat kinerja generator.']
    ] },
    ch3: { n: 'Bab 3', t: 'Metode Penelitian', b: [
      ['h', 'I', 'Lokasi dan Alur Penelitian'],
      ['p', 'Kami melaksanakan penelitian di reservoir Pondok Modern Tazakka, Sidayu, Bandar, Batang, Jawa Tengah, Indonesia, pada Oktober 2026, dengan pendekatan rancang-bangun dalam lima tahap.'],
      ['ol', [
        '<b>Survei lapangan:</b> mengukur head (selisih tinggi antara permukaan air reservoir dan lokasi turbin), debit pada berbagai waktu dalam sehari, dan pemakaian air harian.',
        '<b>Perancangan:</b> menghitung potensi daya, memilih turbin dan generator, menghitung kebutuhan energi beban, dan menentukan ukuran baterai.',
        '<b>Perakitan:</b> memasang turbin pada pipa keluaran reservoir dengan jalur bypass, serta merakit panel listrik, node pemantau, dan penerangan.',
        '<b>Pengujian:</b> memeriksa karakteristik daya keluaran, pengisian baterai, ketahanan operasi, dan pengaruhnya pada tekanan air di keran.',
        '<b>Analisis:</b> menyusun neraca energi harian yang membandingkan energi yang dihasilkan dengan energi yang dibutuhkan.'
      ]],
      ['h', 'II', 'Rancangan Sistem'],
      ['p', 'Gambar 1 menunjukkan diagram blok sistem. Air dari reservoir mengalir melalui pipa pesat ke turbin air mini yang dikopel dengan generator 12 V. Penyearah dan pengendali pengisian mengatur keluaran generator sebelum disimpan di baterai LiFePO₄. Baterai menyuplai dua beban: node pemantau, melalui konverter buck 5 V/3,3 V, dan lampu LED 12 V yang menyala sendiri saat gelap. Setelah turbin, air melanjutkan ke jalur distribusi. Katup bypass dapat mengalirkan air melewati turbin saat perawatan atau setiap kali tekanan di keran perlu dijaga.'],
      ['fig', 'f1'],
      ['p', 'Node ESP32 juga mencatat tegangan dan arus generator dengan sensor INA219, sehingga pusat komando dapat mengikuti kinerja generator melalui jaringan LoRa.'],
      ['h', 'III', 'Alat dan Bahan'],
      ['p', 'Komponen utama yang dipakai dalam rakitan ini tercantum pada Tabel 1.'],
      ['tbl', 't1'],
      ['h', 'IV', 'Pengukuran dan Perhitungan Energi'],
      ['ol', [
        '<b>Head (h):</b> selisih tinggi antara permukaan air reservoir dan turbin, diukur dengan meteran dan selang waterpass.',
        '<b>Debit (Q):</b> dibaca dari sensor aliran dan dicek silang dengan membagi volume ember dengan waktu pengisiannya.',
        '<b>Kecepatan aliran (v):</b> dihitung dengan membagi debit dengan luas penampang pipa berdiameter dalam 38 mm (1,5 inci).',
        '<b>Energi air:</b> massa air selama satu jam dihitung dari debit, lalu energi potensial dan kinetiknya dihitung (Bab 2, Bagian II).',
        '<b>Energi listrik dan efisiensi:</b> tegangan × arus × waktu dari sensor INA219, lalu dibandingkan dengan energi potensial air.'
      ]],
      ['h', 'V', 'Prosedur Pengujian'],
      ['p', 'Pengujian direncanakan dalam empat bagian. Yang pertama adalah uji karakteristik dan efisiensi, yaitu kami mengukur tegangan, arus, dan energi listrik generator selama satu jam pada lima bukaan katup, masing-masing memberi debit yang berbeda. Yang kedua adalah uji pengisian baterai, dan yang ketiga uji ketahanan selama 7–14 hari untuk mengamati waktu aktif node LoRa dan jam nyala lampu. Yang keempat adalah uji tekanan air keran, dengan membandingkan aliran melalui turbin dan aliran melalui bypass. Makalah ini melaporkan uji yang pertama. Uji pengisian baterai, ketahanan, dan tekanan keran masih berjalan, dan hasilnya akan dilaporkan setelah masa pengamatan selesai.'],
      ['p', 'Putaran analisis pertama memakai nilai rancangan head 8 m, debit 0,5–2,5 L/s, dan efisiensi yang diasumsikan 40%; nilai-nilai ini kemudian diganti dengan hasil pengukuran.']
    ] },
    ch4: { n: 'Bab 4', t: 'Hasil dan Pembahasan', b: [
      ['h', 'I', 'Hasil Prototipe'],
      ['p', 'Sistem yang jadi terdiri dari tiga bagian: (1) unit pembangkit, yaitu turbin air mini di pipa keluaran reservoir dengan katup bypass dan pengukur tekanan; (2) panel tahan air yang memuat pengendali pengisian, baterai, konverter buck, dan relai lampu; serta (3) node ESP32-LoRa yang membaca sensor tinggi air, sensor aliran, serta tegangan dan arus generator, lalu mengirim datanya ke gateway di pusat komando. Untuk menghemat energi, node mengirim data setiap 5 menit dan tetap dalam mode deep-sleep di antaranya.'],
      ['fig', 'f2'],
      ['h', 'II', 'Energi Air Awal dan Energi Listrik'],
      ['p', 'Tabel 2 memberikan energi air yang dihitung saat jatuh dari reservoir ke turbin selama satu jam pada head 8 m, beserta energi listrik yang diharapkan pada efisiensi rancangan 40%.'],
      ['tbl', 't2'],
      ['p', 'Energi kinetik air di dalam pipa hanya sekitar 0,1–3,1% dari energi potensialnya. Hampir seluruh energi yang bisa dipakai berasal dari ketinggian reservoir, dan kecepatan air di pipa hanyalah bentuk sementara dari energi itu. Karena itu head adalah faktor terpenting dalam perancangan, dan turbin sebaiknya diletakkan pada titik serendah yang praktis di bawah reservoir.'],
      ['p', 'Gambar 3 menunjukkan pengaruh head terhadap daya listrik. Pada head 5 m keluarannya turun, tetapi selama air mengalir keluarannya tetap melebihi kebutuhan beban rata-rata (sekitar 12,3 W) pada debit di atas kira-kira 0,65 L/s. Karena alirannya tidak kontinu, head yang lebih rendah terutama berarti dibutuhkan lebih banyak jam aliran setiap hari untuk memenuhi kebutuhan. Sistem ini tetap dapat bekerja pada reservoir yang letaknya hanya sedikit di atas titik keluaran.'],
      ['fig', 'f3'],
      ['h', 'III', 'Efisiensi Konversi Energi'],
      ['p', 'Kami memperoleh efisiensi konversi dari uji karakteristik dengan membandingkan energi listrik terukur dengan energi potensial air pada Tabel 2. Tabel 3 memuat hasil pengukurannya.'],
      ['tbl', 't3'],
      ['p', 'Ambil 1,5 L/s sebagai contoh. Selama satu jam, energi potensial air adalah 117,7 Wh. Generator mengeluarkan 13,1 V dan 3,6 A selama jam itu, atau 47,2 Wh, sehingga efisiensi konversinya 47,2 / 117,7 × 100% ≈ 40,1%. Sisanya, sekitar 60%, hilang karena gesekan pipa, rugi mekanis pada turbin, dan panas pada generator. Efisiensi naik dari 28,0% pada 0,5 L/s ke puncak 42,0% pada 2,0 L/s, lalu turun lagi ke 39,0% pada 2,5 L/s, saat turbin bekerja melewati titik operasi terbaiknya.'],
      ['h', 'IV', 'Kebutuhan Energi Beban dan Neraca Energi'],
      ['p', 'Tabel 4 merangkum beban harian. Lampu LED mengambil sebagian besar energi, sedangkan node pemantau hanya butuh sekitar 12 Wh per hari. Angka itu tergolong tinggi, karena node menghabiskan sebagian besar waktunya dalam mode deep-sleep.'],
      ['tbl', 't4'],
      ['p', 'Air mengalir hanya saat ada yang memakainya, jadi kami menghitung neraca energi menurut berapa jam sehari air mengalir, memakai keluaran terukur dari Tabel 3. Seperti ditunjukkan Tabel 5, 6 jam aliran pada 1,5 L/s menghasilkan sekitar 283 Wh, sedikit di bawah kebutuhan 296 Wh; sekitar 6,3 jam akan mencukupi. Pada 2,0 L/s, sekitar 4,5 jam aliran sudah cukup, dan 6 jam menghasilkan sekitar 395 Wh, menyisakan surplus untuk mengisi baterai.'],
      ['tbl', 't5'],
      ['p', 'Baterai LiFePO₄ 12,8 V 50 Ah menyimpan sekitar 640 Wh, dan sekitar 512 Wh (80%) di antaranya dapat dipakai dengan aman. Ini menjaga beban tetap menyala sekitar 1,7 hari tanpa aliran air sama sekali, misalnya saat distribusi terhenti atau pemakaian air sangat rendah.'],
      ['h', 'V', 'Pembahasan'],
      ['p', 'Analisis energi menunjukkan bahwa ketinggian reservoir adalah asal energinya, sedangkan efisiensi konversi menentukan berapa banyak yang menjadi listrik. Efisiensi bisa dinaikkan dengan memperpendek pipa, mengurangi tikungan, dan memilih turbin yang sesuai dengan debit yang sebenarnya ada di lokasi [8,9]. Di sisi beban, node LoRa hanya butuh sekitar 12 Wh per hari dan selalu bisa disuplai, sedangkan lampu mengambil paling banyak. Node pemantau karenanya diprioritaskan, dan lampu dapat diredupkan saat tegangan baterai turun, seperti dianjurkan pedoman pengelolaan daya untuk sistem pemanen energi [3].'],
      ['p', 'Perbedaan terbesar dari pico-hidro berbasis sungai, tempat air mengalir sepanjang hari, adalah bahwa aliran kami terputus-putus [6,7]. Pemakaian air di pesantren menumpuk pada pagi hari dan sebelum salat berjamaah, sehingga baterai harus menjembatani jeda di antaranya. Turbin juga menurunkan tekanan di keran [4,5]; katup bypass ada untuk mengatasinya. Uji pengisian baterai, ketahanan, dan tekanan keran masih berjalan, sehingga keandalan jangka panjang sistem dan pengaruhnya pada tekanan keran belum dapat dipastikan lewat pengukuran.']
    ] },
    ch5: { n: 'Bab 5', t: 'Kesimpulan', b: [
      ['p', 'Penelitian ini menunjukkan bahwa air yang keluar dari reservoir Pondok Modern Tazakka dapat diubah menjadi listrik yang berguna dengan generator pico-hidro, tanpa membangun infrastruktur air baru. Pada head 8 m dan debit 0,5–2,5 L/s, air membawa energi 39,2–196,2 Wh per jam, hampir seluruhnya berupa energi potensial; energi kinetik di dalam pipa hanya 0,1–3,1%, yang menegaskan bahwa head adalah faktor terpenting. Turbin menghasilkan listrik 11,0–76,6 Wh per jam, dengan efisiensi konversi 28,0–42,0% dan hasil terbaik pada 2,0 L/s, sedangkan sisa energinya hilang karena gesekan di pipa, turbin, dan generator.'],
      ['p', 'Diukur terhadap tujuannya, sistem ini berhasil. Lampu dan node pemantau LoRa membutuhkan sekitar 296 Wh per hari, yang bisa dipenuhi oleh sekitar 4,5 jam aliran pada 2,0 L/s atau sekitar 6,3 jam pada 1,5 L/s, dan baterai menjaga kedua beban tetap menyala sekitar 1,7 hari tanpa aliran sama sekali. Sistem pemantauan dengan demikian dapat berjalan dengan energi dari air yang dipantaunya sendiri. Dua catatan tetap ada: efisiensinya sederhana dibandingkan pembangkit mikro-hidro yang dirancang baik, dan uji pengisian baterai, ketahanan, dan tekanan keran masih berjalan, sehingga keandalan jangka panjang dan pengaruhnya pada tekanan keran belum dapat dipastikan.'],
      ['p', 'Karena pendekatan ini hanya bergantung pada aliran gravitasi yang sudah ada, turbin berbiaya rendah, dan elektronik yang mudah didapat, pendekatan ini dapat diulang di lokasi serupa, seperti pesantren lain, sekolah, desa, atau perusahaan air kecil yang menyimpan air di reservoir tinggi yang jauh dari jaringan listrik. Yang dibutuhkan lokasi seperti itu adalah head beberapa meter dan beberapa jam aliran per hari; pada head yang lebih rendah, seperti 5 m, sistem tetap bekerja tetapi memerlukan lebih banyak jam aliran untuk memenuhi kebutuhan yang sama. Langkah berikutnya adalah menyelesaikan uji yang tersisa, menjalankan sistem dalam waktu lebih lama, membandingkan beberapa jenis turbin untuk menaikkan efisiensi, dan mengembangkan sistem hibrida pico-hidro dan surya.']
    ] }
  }
},
team: {
  kicker: 'Susunan pemain inti', title: '<em>Tim Peneliti</em>',
  lead: 'Enam santri penyusun artikel, tampil satu per satu. Tiap orang tampil enam detik.',
  label: 'Penyusun', role: 'Penyusun artikel', inst: 'KMI Pondok Modern Tazakka',
  bio: 'Teks pengganti: profil singkat anggota tim ini akan ditambahkan di sini.',
  soon: 'Foto / video menyusul', of: 'dari', list: 'Anggota tim', stage: 'Panggung anggota tim'
},
inst: {
  kicker: 'Institusi', title: 'Pondok Modern <em>Tazakka</em>', name: 'Pondok Modern Tazakka',
  sumT: 'Tentang institusi',
  sum: 'Pondok Modern Tazakka adalah pondok pesantren di Bandar, Batang, Jawa Tengah. Program utamanya adalah KMI, dan pesantren ini juga mengelola madrasah ibtidaiyah MI Al-Asyraf Tazakka.',
  addrT: 'Alamat', addr: 'Ds. Sidayu, Kec. Bandar, Kab. Batang, Jawa Tengah 51254',
  srcT: 'Sumber', src: 'Situs resmi, tazakka.or.id', srcNote: 'Ringkasan dan alamat berasal dari situs resmi (salinan tersimpan halaman tersebut, diambil 9 Desember 2026).',
  factsK: 'Fakta dari artikel', factsT: 'Lokasi penelitian dan sistemnya',
  facts: [
    { v: 'Sidayu, Bandar, Batang', l: 'Lokasi reservoir (Jawa Tengah, Indonesia)' },
    { v: 'Oktober 2026', l: 'Waktu penelitian' },
    { v: '8 m', l: 'Head dari permukaan reservoir ke turbin (nilai rancangan)' },
    { v: '38 mm', l: 'Diameter dalam pipa (1,5 inci)' },
    { v: '0,5–2,5 L/s', l: 'Debit yang diuji' },
    { v: '12,8 V · 50 Ah', l: 'Baterai LiFePO₄, sekitar 640 Wh' }
  ],
  sysK: 'Sistem yang dipantau', sysT: 'Yang dipantau dan disuplai daya',
  sys: ['Tinggi air reservoir (ultrasonik JSN-SR04T)', 'Debit (sensor efek Hall)', 'Tegangan dan arus generator (INA219)', 'Penerangan area reservoir (2 × LED 10 W)', 'Tautan LoRa (ESP32 + SX1276 ke gateway)', 'Pusat komando (data tinggi air dan konsumsi)']
},
gal: {
  kicker: 'Galeri', title: 'Gambar dari <em>artikel</em>', lead: 'Semua gambar pada artikel, ditambah logo institusi dari sampulnya.',
  all: 'Semua', Diagram: 'Diagram', Photo: 'Foto', Chart: 'Grafik', Logo: 'Logo',
  logoCap: 'Logo Pondok Modern Tazakka (sampul artikel)', open: 'Buka gambar'
},
dash: {
  kicker: 'Dashboard', title: 'Angka yang bisa <em>dijelajahi</em>',
  lead: 'Setiap nilai di sini berasal dari Tabel 2–5, persamaan pada Bab 2, atau Gambar 3 artikel. Arahkan kursor atau ketuk tanda untuk membacanya.',
  src: 'Sumber', calcK: 'Kalkulator', calcT: 'Kalkulator neraca energi',
  calcLead: 'Coba debit, head, dan jam aliran Anda sendiri. Energi air adalah E<sub>p</sub> = m·g·h; listriknya adalah energi itu dikali efisiensi.',
  flow: 'Debit', head: 'Head', hours: 'Jam aliran per hari', effMode: 'Efisiensi',
  effMeasured: 'Terukur (Tabel 3, diinterpolasi)', effDesign: 'Nilai rancangan (40%)', effCustom: 'Atur sendiri',
  effNote: 'Efisiensi terukur diperoleh pada head 8 m; pada head lain nilainya hanya pendekatan.',
  o: { ep: 'Energi potensial air per jam', ee: 'Energi listrik per jam', pw: 'Daya listrik rata-rata saat mengalir', day: 'Energi listrik per hari', dem: 'Kebutuhan harian (Tabel 4)', bal: 'Selisih', need: 'Jam aliran yang dibutuhkan per hari', bat: 'Cadangan baterai (512 Wh terpakai)' },
  ok: 'Surplus', short: 'Kekurangan', enough: 'Kebutuhan terpenuhi', notEnough: 'Kebutuhan belum terpenuhi',
  c1: { t: 'Energi air dan energi listrik per jam', s: 'Tabel 2 · head 8 m, pipa 38 mm, efisiensi rancangan 40%', pot: 'Potensial', kin: 'Kinetik', ele: 'Listrik (40%)', note: 'Energi kinetik paling banyak 3,1% dari energi potensial: head jauh lebih penting daripada kecepatan.' },
  c2: { t: 'Efisiensi konversi terukur', s: 'Tabel 3 · η = E_listrik / E_p', meas: 'Terukur', des: 'Rancangan (40%)', peak: 'Puncak 42,0% pada 2,0 L/s' },
  c3: { t: 'Daya listrik terhadap debit dan head', s: 'Gambar 3 · daya = 0,4 × ρ·g·Q·h', load: 'Beban rata-rata ≈ 12,3 W', hLbl: 'Head', note: 'Garis 8 m menghasilkan kembali kolom listrik pada Tabel 2 (efisiensi rancangan 40%).' },
  c4: { t: 'Neraca energi harian', s: 'Tabel 5 · keluaran terukur', dem: 'Kebutuhan 296 Wh', hoursLbl: 'jam aliran per hari' },
  c5: { t: 'Ke mana kebutuhan harian itu pergi', s: 'Tabel 4', node: 'Node LoRa', lamps: 'Lampu LED', loss: 'Rugi konversi', tot: 'Total ≈ 296 Wh/hari' },
  axes: { flow: 'Debit (L/s)', wh: 'Energi (Wh per jam)', eff: 'Efisiensi (%)', w: 'Daya (W)', dwh: 'Energi (Wh per hari)' }
}
});
