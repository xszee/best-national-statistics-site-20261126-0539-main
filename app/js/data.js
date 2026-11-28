// NusaStat — data angka Indonesia.
// Setiap angka membawa sumber dan tahun rujukannya. Angka dibulatkan ke satu
// desimal bila sumber aslinya lebih rinci; tidak ada angka yang dikarang.
// Sumber utama: Badan Pusat Statistik (BPS), bps.go.id — kecuali disebut lain.

const NUSA_DATA = {
  siteName: 'NusaStat',
  tagline: 'Statistik Indonesia, dibaca semua orang.',
  updatedNote: 'Terakhir diperbarui: 28 November 2026. Angka memakai rilis resmi terbaru yang tersedia saat itu.',

  // Kartu indikator utama di halaman ringkasan.
  kpis: [
    { label: 'Jumlah penduduk', value: '281,6', unit: 'juta jiwa', note: 'Proyeksi pertengahan tahun', source: 'BPS', year: 2024 },
    { label: 'Pertumbuhan ekonomi', value: '5,03', unit: '% per tahun', note: 'PDB harga konstan 2010', source: 'BPS', year: 2024 },
    { label: 'Inflasi', value: '1,57', unit: '% (y-on-y)', note: 'Indeks harga konsumen', source: 'BPS', year: 2024 },
    { label: 'Pengangguran terbuka', value: '4,91', unit: '% angkatan kerja', note: 'Survei Angkatan Kerja Nasional', source: 'BPS', year: 2024 },
    { label: 'Penduduk miskin', value: '8,57', unit: '% penduduk', note: 'Garis kemiskinan September', source: 'BPS', year: 2024 },
    { label: 'Indeks Pembangunan Manusia', value: '75,02', unit: 'skor 0–100', note: 'Kesehatan, pendidikan, standar hidup', source: 'BPS', year: 2024 }
  ],

  // Jumlah penduduk 2020–2024 (juta jiwa). 2020 dari Sensus Penduduk,
  // 2021–2024 proyeksi resmi BPS.
  population: {
    title: 'Jumlah penduduk Indonesia',
    unit: 'juta jiwa',
    source: 'BPS',
    year: 2024,
    note: '2020: Sensus Penduduk. 2021–2024: proyeksi penduduk.',
    points: [
      { year: 2020, value: 270.2 },
      { year: 2021, value: 272.7 },
      { year: 2022, value: 275.8 },
      { year: 2023, value: 278.7 },
      { year: 2024, value: 281.6 }
    ]
  },

  // Pertumbuhan PDB 2020–2024 (% per tahun, harga konstan 2010, BPS).
  gdpGrowth: {
    title: 'Pertumbuhan ekonomi (PDB)',
    unit: '% per tahun',
    source: 'BPS',
    year: 2024,
    note: 'Atas dasar harga konstan 2010.',
    points: [
      { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 },
      { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 },
      { year: 2024, value: 5.03 }
    ]
  },

  // Inflasi tahunan 2020–2024 (% y-on-y, BPS).
  inflation: {
    title: 'Inflasi tahunan',
    unit: '% (y-on-y)',
    source: 'BPS',
    year: 2024,
    note: 'Indeks Harga Konsumen, Desember ke Desember.',
    points: [
      { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 },
      { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 },
      { year: 2024, value: 1.57 }
    ]
  },

  // Tingkat pengangguran terbuka, Agustus (% angkatan kerja, BPS).
  unemployment: {
    title: 'Tingkat pengangguran terbuka',
    unit: '% angkatan kerja',
    source: 'BPS',
    year: 2024,
    note: 'Survei Angkatan Kerja Nasional, Agustus.',
    points: [
      { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 },
      { year: 2024, value: 4.91 }
    ]
  },

  // Status pekerjaan Agustus 2024 (% dari penduduk bekerja, BPS).
  workStatus: {
    title: 'Pekerja formal dan informal',
    source: 'BPS',
    year: 2024,
    note: 'Survei Angkatan Kerja Nasional, Agustus 2024.',
    slices: [
      { label: 'Informal', value: 59, color: '#e9a13b' },
      { label: 'Formal', value: 41, color: '#0e4f4a' }
    ]
  },

  // Stunting balita vs target nasional (%, SSGI Kemenkes 2023).
  stunting: {
    title: 'Balita stunting vs target nasional',
    unit: '% balita',
    source: 'SSGI, Kemenkes',
    year: 2023,
    note: 'Target 14% adalah sasaran Rencana Pembangunan Jangka Menengah Nasional 2020–2024.',
    bars: [
      { label: 'Stunting 2023', value: 21.5 },
      { label: 'Target 2024', value: 14 }
    ]
  },

  // Lama sekolah: kenyataan vs harapan (tahun, BPS 2024).
  schooling: {
    title: 'Lama sekolah: kenyataan vs harapan',
    unit: 'tahun',
    source: 'BPS',
    year: 2024,
    note: 'Harapan lama sekolah untuk anak usia 7 tahun; rata-rata lama sekolah untuk penduduk 25 tahun ke atas.',
    bars: [
      { label: 'Rata-rata lama sekolah', value: 9.11 },
      { label: 'Harapan lama sekolah', value: 13.3 }
    ]
  },

  // 12 provinsi berpenduduk terbanyak, 2024 (juta jiwa, proyeksi BPS).
  // areaKm2 dipakai untuk menghitung kepadatan (jiwa/km2).
  provinces: {
    title: 'Provinsi berpenduduk terbanyak',
    source: 'BPS',
    year: 2024,
    note: 'Proyeksi penduduk 2024. Kepadatan dihitung dari luas wilayah.',
    rows: [
      { name: 'Jawa Barat', pop: 49.9, areaKm2: 35378 },
      { name: 'Jawa Timur', pop: 41.5, areaKm2: 47803 },
      { name: 'Jawa Tengah', pop: 37.9, areaKm2: 32800 },
      { name: 'Sumatera Utara', pop: 16.0, areaKm2: 72981 },
      { name: 'Banten', pop: 12.4, areaKm2: 9662 },
      { name: 'DKI Jakarta', pop: 10.7, areaKm2: 664 },
      { name: 'Sulawesi Selatan', pop: 9.4, areaKm2: 46717 },
      { name: 'Lampung', pop: 9.3, areaKm2: 34623 },
      { name: 'Sumatera Selatan', pop: 8.9, areaKm2: 91592 },
      { name: 'Riau', pop: 6.9, areaKm2: 87023 },
      { name: 'Sumatera Barat', pop: 6.0, areaKm2: 42012 },
      { name: 'Kalimantan Barat', pop: 5.9, areaKm2: 147307 }
    ]
  },

  // Fakta per halaman, masing-masing dengan sumber + tahun.
  facts: {
    penduduk: [
      { label: 'Kepadatan penduduk', value: '148', unit: 'jiwa/km²', source: 'BPS', year: 2024, note: 'Dihitung dari jumlah penduduk dan luas wilayah.' },
      { label: 'Penduduk Pulau Jawa', value: '±56', unit: '% dari total', source: 'BPS', year: 2024, note: 'Jawa Barat, Jawa Timur, Jawa Tengah, Banten, DKI Jakarta, dan DI Yogyakarta.' },
      { label: 'Rasio jenis kelamin', value: '±102', unit: 'laki-laki per 100 perempuan', source: 'BPS', year: 2024, note: 'Proyeksi penduduk.' },
      { label: 'Provinsi terpadat', value: 'DKI Jakarta', unit: '±16.100 jiwa/km²', source: 'BPS', year: 2024, note: 'Dihitung dari jumlah penduduk dan luas wilayah.' }
    ],
    ekonomi: [
      { label: 'PDB harga berlaku', value: 'Rp22.139', unit: 'triliun', source: 'BPS', year: 2024, note: 'Produk Domestik Bruto atas dasar harga berlaku.' },
      { label: 'PDB per kapita', value: 'Rp78,6', unit: 'juta per tahun', source: 'BPS', year: 2024, note: 'Atas dasar harga berlaku.' },
      { label: 'Nilai ekspor', value: 'US$264,7', unit: 'miliar', source: 'BPS', year: 2024, note: 'Ekspor barang (migas dan nonmigas).' },
      { label: 'Koefisien Gini', value: '0,381', unit: 'skala 0–1', source: 'BPS', year: 2024, note: 'September 2024; 0 berarti merata sempurna.' }
    ],
    kerja: [
      { label: 'Angkatan kerja', value: '152,1', unit: 'juta orang', source: 'BPS', year: 2024, note: 'Survei Angkatan Kerja Nasional, Agustus 2024.' },
      { label: 'Pekerja informal', value: '±59', unit: '% dari yang bekerja', source: 'BPS', year: 2024, note: 'Agustus 2024.' },
      { label: 'Pekerja formal', value: '±41', unit: '% dari yang bekerja', source: 'BPS', year: 2024, note: 'Agustus 2024.' },
      { label: 'Pengangguran muda (15–24 th)', value: '±16', unit: '% angkatan kerja muda', source: 'BPS', year: 2024, note: 'Agustus 2024; jauh di atas rata-rata nasional.' }
    ],
    sehat: [
      { label: 'Angka harapan hidup', value: '73,9', unit: 'tahun', source: 'BPS', year: 2023, note: 'Perkiraan umur saat lahir.' },
      { label: 'Balita stunting', value: '21,5', unit: '% balita', source: 'SSGI, Kemenkes', year: 2023, note: 'Survei Status Gizi Indonesia.' },
      { label: 'Peserta JKN', value: '±278', unit: 'juta peserta', source: 'BPJS Kesehatan', year: 2024, note: 'Jaminan Kesehatan Nasional.' },
      { label: 'Fasilitas kesehatan', value: '10.400+', unit: 'puskesmas', source: 'Kemenkes', year: 2024, note: 'Pusat kesehatan masyarakat di seluruh Indonesia.' }
    ],
    didik: [
      { label: 'Rata-rata lama sekolah', value: '9,11', unit: 'tahun', source: 'BPS', year: 2024, note: 'Penduduk usia 25 tahun ke atas.' },
      { label: 'Harapan lama sekolah', value: '13,3', unit: 'tahun', source: 'BPS', year: 2024, note: 'Perkiraan lama sekolah anak usia 7 tahun.' },
      { label: 'Melek huruf 15+', value: '96,5', unit: '% penduduk', source: 'BPS', year: 2023, note: 'Penduduk usia 15 tahun ke atas yang bisa membaca dan menulis.' },
      { label: 'Angka partisipasi sekolah 7–12 th', value: '99,3', unit: '% anak usia sekolah', source: 'BPS', year: 2023, note: 'Anak usia 7–12 tahun yang bersekolah.' }
    ]
  }
};
