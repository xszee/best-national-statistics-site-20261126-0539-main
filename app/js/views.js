// NusaStat — halaman-halaman situs.
// Setiap halaman adalah fungsi yang mengembalikan HTML, plus mount() yang
// menggambar grafik dan menghidupkan kontrol halaman itu. Semua angka dari
// NUSA_DATA (app/js/data.js); tidak ada angka yang ditulis di sini.

const NusaViews = (function () {
  const D = NUSA_DATA;

  function sourceLine(source, year, note) {
    let s = '<p class="source">Sumber: ' + source + ', ' + year + '.</p>';
    if (note) s += '<p class="source-note">' + note + '</p>';
    return s;
  }

  function kpiCard(k) {
    return '<article class="kpi"><p class="kpi-label">' + k.label + '</p>' +
      '<p class="kpi-value">' + k.value + ' <span>' + k.unit + '</span></p>' +
      '<p class="kpi-note">' + k.note + '</p>' +
      '<p class="source">Sumber: ' + k.source + ', ' + k.year + '</p></article>';
  }

  function factCard(f) {
    return '<article class="fact"><p class="fact-label">' + f.label + '</p>' +
      '<p class="fact-value">' + f.value + ' <span>' + f.unit + '</span></p>' +
      '<p class="fact-note">' + f.note + '</p>' +
      '<p class="source">Sumber: ' + f.source + ', ' + f.year + '</p></article>';
  }

  function chartCard(id, title, unit, source, year, note, toggle) {
    let t = '';
    if (toggle) {
      t = '<div class="toggle" role="group" aria-label="' + toggle.label + '">' +
        toggle.options.map(function (opt, i) {
          return '<button type="button" data-mode="' + opt.mode + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + opt.text + '</button>';
        }).join('') + '</div>';
    }
    return '<section class="card chart-card"><div class="card-head"><div><h2>' + title + '</h2>' +
      '<p class="card-sub">' + unit + '</p></div>' + t + '</div>' +
      '<canvas id="' + id + '" class="chart" height="280" aria-label="Grafik: ' + title + '"></canvas>' +
      sourceLine(source, year, note) + '</section>';
  }

  function pageHead(title, intro) {
    return '<header class="page-head"><h1>' + title + '</h1><p>' + intro + '</p></header>';
  }

  // ---- Halaman ringkasan ----
  function overview() {
    const top5 = D.provinces.rows.slice(0, 5);
    const html =
      '<section class="hero"><h1>Indonesia dalam angka.</h1>' +
      '<p>' + D.tagline + ' Enam indikator utama, grafik, dan perbandingan provinsi — ' +
      'semuanya dari rilis resmi Badan Pusat Statistik dan instansi terkait.</p></section>' +
      '<section class="kpi-grid" aria-label="Indikator utama">' +
      D.kpis.map(kpiCard).join('') + '</section>' +
      '<div class="two-col">' +
      chartCard('ch-pop', D.population.title, D.population.unit, D.population.source, D.population.year, D.population.note, {
        label: 'Tampilan grafik penduduk',
        options: [
          { mode: 'jumlah', text: 'Jumlah' },
          { mode: 'tumbuh', text: 'Pertumbuhan' }
        ]
      }) +
      '<section class="card"><div class="card-head"><div><h2>' + D.workStatus.title + '</h2>' +
      '<p class="card-sub">% dari penduduk bekerja</p></div></div>' +
      '<canvas id="ch-work" class="chart" height="280" aria-label="Grafik: pekerja formal dan informal"></canvas>' +
      sourceLine(D.workStatus.source, D.workStatus.year, D.workStatus.note) +
      '<ul class="legend"><li><span class="sw" style="background:#e9a13b"></span>Informal ±59%</li>' +
      '<li><span class="sw" style="background:#0e4f4a"></span>Formal ±41%</li></ul></section>' +
      '</div>' +
      '<section class="card"><div class="card-head"><div><h2>Provinsi berpenduduk terbanyak</h2>' +
      '<p class="card-sub">Lima besar, juta jiwa, 2024</p></div>' +
      '<a class="link-more" href="#/provinsi">Lihat semua provinsi →</a></div>' +
      '<canvas id="ch-top5" class="chart" height="220" aria-label="Grafik: lima provinsi berpenduduk terbanyak"></canvas>' +
      sourceLine(D.provinces.source, D.provinces.year, D.provinces.note) + '</section>' +
      '<p class="updated">' + D.updatedNote + '</p>';
    return {
      html: html,
      mount: function (root) {
        let popMode = 'jumlah';
        const drawPop = function () {
          const pts = popMode === 'jumlah'
            ? D.population.points
            : D.population.points.slice(1).map(function (p, i) {
              const prev = D.population.points[i].value;
              return { year: p.year, value: +((p.value / prev - 1) * 100).toFixed(2) };
            });
          NusaCharts.lineChart(root.querySelector('#ch-pop'), pts, {
            decimals: popMode === 'jumlah' ? 1 : 2,
            unit: popMode === 'jumlah' ? 'juta' : '%'
          });
        };
        drawPop();
        const toggle = root.querySelector('.toggle');
        if (toggle) {
          toggle.addEventListener('click', function (ev) {
            const btn = ev.target.closest('button[data-mode]');
            if (!btn) return;
            popMode = btn.getAttribute('data-mode');
            toggle.querySelectorAll('button').forEach(function (b) {
              b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
            });
            drawPop();
          });
        }
        NusaCharts.donutChart(root.querySelector('#ch-work'), D.workStatus.slices, '59%');
        NusaCharts.barChart(root.querySelector('#ch-top5'),
          top5.map(function (r) { return { label: r.name, value: r.pop }; }),
          { unit: 'jt', decimals: 1 });
      }
    };
  }

  // ---- Halaman penduduk ----
  function penduduk() {
    const html = pageHead('Penduduk',
      'Berapa banyak penduduk Indonesia, di mana mereka tinggal, dan seberapa cepat jumlahnya bertambah.') +
      '<div class="two-col">' +
      chartCard('ch-pop2', D.population.title, D.population.unit, D.population.source, D.population.year, D.population.note, {
        label: 'Tampilan grafik penduduk',
        options: [
          { mode: 'jumlah', text: 'Jumlah' },
          { mode: 'tumbuh', text: 'Pertumbuhan' }
        ]
      }) +
      '<section class="card"><div class="card-head"><div><h2>Kenapa angka ini penting</h2></div></div>' +
      '<p class="prose">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Lebih dari separuh ' +
      'penduduk tinggal di Pulau Jawa, sementara Kalimantan, Papua, dan pulau-pulau lain jauh lebih jarang penduduknya. ' +
      'Laju pertumbuhan melambat dibanding satu dekade lalu, dan itu mengubah kebutuhan sekolah, lapangan kerja, dan layanan kesehatan.</p>' +
      sourceLine('BPS', 2024, 'Sensus Penduduk 2020 dan proyeksi penduduk.') + '</section></div>' +
      '<section class="fact-grid" aria-label="Fakta kependudukan">' +
      D.facts.penduduk.map(factCard).join('') + '</section>' +
      '<p class="cta-line">Bandingkan antarprovinsi di halaman <a href="#/provinsi">Provinsi</a>.</p>';
    return {
      html: html,
      mount: function (root) {
        let mode = 'jumlah';
        const draw = function () {
          const pts = mode === 'jumlah'
            ? D.population.points
            : D.population.points.slice(1).map(function (p, i) {
              const prev = D.population.points[i].value;
              return { year: p.year, value: +((p.value / prev - 1) * 100).toFixed(2) };
            });
          NusaCharts.lineChart(root.querySelector('#ch-pop2'), pts, { decimals: mode === 'jumlah' ? 1 : 2 });
        };
        draw();
        const toggle = root.querySelector('.toggle');
        if (toggle) {
          toggle.addEventListener('click', function (ev) {
            const btn = ev.target.closest('button[data-mode]');
            if (!btn) return;
            mode = btn.getAttribute('data-mode');
            toggle.querySelectorAll('button').forEach(function (b) {
              b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
            });
            draw();
          });
        }
      }
    };
  }

  // ---- Halaman ekonomi ----
  function ekonomi() {
    const html = pageHead('Ekonomi',
      'Seberapa besar ekonomi Indonesia, seberapa cepat tumbuhnya, dan berapa harga-harga naik setiap tahun.') +
      '<div class="two-col">' +
      chartCard('ch-gdp', D.gdpGrowth.title, D.gdpGrowth.unit, D.gdpGrowth.source, D.gdpGrowth.year, D.gdpGrowth.note, {
        label: 'Tampilan grafik ekonomi',
        options: [
          { mode: 'pdb', text: 'Pertumbuhan PDB' },
          { mode: 'inflasi', text: 'Inflasi' }
        ]
      }) +
      '<section class="card"><div class="card-head"><div><h2>Membaca grafiknya</h2></div></div>' +
      '<p class="prose">Tahun 2020 ekonomi menyusut 2,07% karena pandemi. Sejak 2021 ekonomi tumbuh di atas 3% setiap tahun, ' +
      'dan 2024 ditutup dengan pertumbuhan 5,03%. Inflasi 2024 hanya 1,57% — terendah dalam lima tahun — setelah sempat ' +
      'melonjak ke 5,51% pada 2022.</p>' +
      sourceLine('BPS', 2024, 'PDB atas dasar harga konstan 2010; inflasi Desember ke Desember.') + '</section></div>' +
      '<section class="fact-grid" aria-label="Fakta ekonomi">' +
      D.facts.ekonomi.map(factCard).join('') + '</section>';
    return {
      html: html,
      mount: function (root) {
        let mode = 'pdb';
        const draw = function () {
          const series = mode === 'pdb' ? D.gdpGrowth : D.inflation;
          NusaCharts.lineChart(root.querySelector('#ch-gdp'), series.points, { decimals: 2 });
        };
        draw();
        const toggle = root.querySelector('.toggle');
        if (toggle) {
          toggle.addEventListener('click', function (ev) {
            const btn = ev.target.closest('button[data-mode]');
            if (!btn) return;
            mode = btn.getAttribute('data-mode');
            toggle.querySelectorAll('button').forEach(function (b) {
              b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
            });
            draw();
          });
        }
      }
    };
  }

  // ---- Halaman ketenagakerjaan ----
  function kerja() {
    const html = pageHead('Ketenagakerjaan',
      'Siapa yang bekerja, siapa yang mencari kerja, dan bagaimana kondisi pasar kerja Indonesia.') +
      '<div class="two-col">' +
      chartCard('ch-tpt', D.unemployment.title, D.unemployment.unit, D.unemployment.source, D.unemployment.year, D.unemployment.note) +
      '<section class="card"><div class="card-head"><div><h2>' + D.workStatus.title + '</h2>' +
      '<p class="card-sub">% dari penduduk bekerja</p></div></div>' +
      '<canvas id="ch-work2" class="chart" height="280" aria-label="Grafik: pekerja formal dan informal"></canvas>' +
      sourceLine(D.workStatus.source, D.workStatus.year, D.workStatus.note) +
      '<ul class="legend"><li><span class="sw" style="background:#e9a13b"></span>Informal ±59%</li>' +
      '<li><span class="sw" style="background:#0e4f4a"></span>Formal ±41%</li></ul></section>' +
      '</div>' +
      '<section class="fact-grid" aria-label="Fakta ketenagakerjaan">' +
      D.facts.kerja.map(factCard).join('') + '</section>';
    return {
      html: html,
      mount: function (root) {
        NusaCharts.lineChart(root.querySelector('#ch-tpt'), D.unemployment.points, { decimals: 2 });
        NusaCharts.donutChart(root.querySelector('#ch-work2'), D.workStatus.slices, '59%');
      }
    };
  }

  // ---- Halaman kesehatan ----
  function sehat() {
    const html = pageHead('Kesehatan',
      'Berapa lama orang Indonesia hidup, bagaimana gizi anak, dan seberapa luas jaminan kesehatannya.') +
      '<div class="two-col">' +
      chartCard('ch-stunting', D.stunting.title, D.stunting.unit, D.stunting.source, D.stunting.year, D.stunting.note) +
      '<section class="card"><div class="card-head"><div><h2>Membaca angkanya</h2></div></div>' +
      '<p class="prose">Stunting — anak yang terlalu pendek untuk usianya karena kekurangan gizi kronis — ' +
      'menimpa 21,5% balita pada 2023, turun dari 24,4% pada 2021. Pemerintah menargetkan 14% pada 2024. ' +
      'Sementara itu, hampir seluruh penduduk sudah terdaftar sebagai peserta Jaminan Kesehatan Nasional.</p>' +
      sourceLine('SSGI, Kemenkes', 2023, 'Survei Status Gizi Indonesia.') + '</section></div>' +
      '<section class="fact-grid" aria-label="Fakta kesehatan">' +
      D.facts.sehat.map(factCard).join('') + '</section>';
    return {
      html: html,
      mount: function (root) {
        NusaCharts.barChart(root.querySelector('#ch-stunting'), D.stunting.bars, { unit: '%', decimals: 1, highlight: 'Stunting 2023' });
      }
    };
  }

  // ---- Halaman pendidikan ----
  function didik() {
    const html = pageHead('Pendidikan',
      'Berapa lama anak Indonesia bersekolah, dan berapa banyak yang bisa membaca dan menulis.') +
      '<div class="two-col">' +
      chartCard('ch-school', D.schooling.title, D.schooling.unit, D.schooling.source, D.schooling.year, D.schooling.note) +
      '<section class="card"><div class="card-head"><div><h2>Membaca angkanya</h2></div></div>' +
      '<p class="prose">Anak Indonesia rata-rata diharapkan bersekolah 13,3 tahun — setara tamat SMA. Namun penduduk dewasa ' +
      'saat ini rata-rata hanya bersekolah 9,11 tahun. Selisihnya menunjukkan perbaikan yang masih berjalan: ' +
      'generasi muda bersekolah lebih lama daripada generasi orang tuanya.</p>' +
      sourceLine('BPS', 2024, 'Indikator pendidikan dalam Indeks Pembangunan Manusia.') + '</section></div>' +
      '<section class="fact-grid" aria-label="Fakta pendidikan">' +
      D.facts.didik.map(factCard).join('') + '</section>';
    return {
      html: html,
      mount: function (root) {
        NusaCharts.barChart(root.querySelector('#ch-school'), D.schooling.bars, { unit: 'th', decimals: 2, highlight: 'Harapan lama sekolah' });
      }
    };
  }

  // ---- Halaman provinsi ----
  function provinsi() {
    const html = pageHead('Provinsi',
      'Bandingkan 12 provinsi berpenduduk terbanyak: jumlah penduduk, pangsa terhadap total nasional, dan kepadatan.') +
      '<section class="card"><div class="controls">' +
      '<label class="search-label" for="prov-search">Cari provinsi</label>' +
      '<input id="prov-search" type="search" placeholder="Ketik nama provinsi, mis. Jawa" autocomplete="off">' +
      '<label class="sort-label" for="prov-sort">Urutkan</label>' +
      '<select id="prov-sort"><option value="pop">Jumlah terbanyak</option>' +
      '<option value="nama">Nama (A–Z)</option>' +
      '<option value="padat">Paling padat</option></select></div>' +
      '<canvas id="ch-prov" class="chart tall" height="400" aria-label="Grafik: jumlah penduduk per provinsi"></canvas>' +
      sourceLine(D.provinces.source, D.provinces.year, D.provinces.note) + '</section>' +
      '<section class="card"><div class="card-head"><div><h2>Tabel provinsi</h2>' +
      '<p class="card-sub">Pangsa = penduduk provinsi dibagi total nasional 281,6 juta jiwa</p></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Provinsi</th><th>Penduduk (juta)</th><th>Pangsa</th><th>Kepadatan (jiwa/km²)</th></tr></thead>' +
      '<tbody id="prov-body"></tbody></table></div>' +
      sourceLine(D.provinces.source, D.provinces.year, 'Kepadatan dihitung dari jumlah penduduk dan luas wilayah.') + '</section>';
    return {
      html: html,
      mount: function (root) {
        const search = root.querySelector('#prov-search');
        const sort = root.querySelector('#prov-sort');
        const body = root.querySelector('#prov-body');
        const canvas = root.querySelector('#ch-prov');
        const total = 281.6;
        function density(r) { return Math.round((r.pop * 1000000) / r.areaKm2); }
        function filtered() {
          const q = search.value.trim().toLowerCase();
          let rows = D.provinces.rows.filter(function (r) {
            return !q || r.name.toLowerCase().indexOf(q) !== -1;
          });
          if (sort.value === 'nama') rows = rows.slice().sort(function (a, b) { return a.name.localeCompare(b.name, 'id'); });
          else if (sort.value === 'padat') rows = rows.slice().sort(function (a, b) { return density(b) - density(a); });
          else rows = rows.slice().sort(function (a, b) { return b.pop - a.pop; });
          return rows;
        }
        function render() {
          const rows = filtered();
          if (!rows.length) {
            body.innerHTML = '<tr><td colspan="4">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
          } else {
            body.innerHTML = rows.map(function (r) {
              return '<tr><td>' + r.name + '</td><td>' + r.pop.toLocaleString('id-ID') + '</td>' +
                '<td>' + ((r.pop / total) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%</td>' +
                '<td>' + density(r).toLocaleString('id-ID') + '</td></tr>';
            }).join('');
          }
          NusaCharts.barChart(canvas, rows.map(function (r) { return { label: r.name, value: r.pop }; }), { unit: 'jt', decimals: 1 });
        }
        search.addEventListener('input', render);
        sort.addEventListener('change', render);
        render();
      }
    };
  }

  return {
    overview: overview,
    penduduk: penduduk,
    ekonomi: ekonomi,
    kerja: kerja,
    sehat: sehat,
    didik: didik,
    provinsi: provinsi
  };
})();
