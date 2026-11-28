// NusaStat — gambar grafik di <canvas> dengan kode sendiri, tanpa pustaka.
// Tiga jenis grafik: batang horizontal, garis, dan donat. Semua teks memakai
// font sistem supaya tidak ada unduhan font dari jaringan.

const NusaCharts = (function () {
  const INK = '#1c2b2a';
  const MUTED = '#5c6b68';
  const GRID = '#e3e0d6';
  const TEAL = '#0e4f4a';
  const TEAL_SOFT = '#7fb5ad';
  const AMBER = '#e9a13b';
  const PAPER = '#ffffff';

  // Siapkan kanvas: samakan ukuran piksel dengan ukuran tampilan x DPR.
  function setup(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 600;
    const h = canvas.clientHeight || 280;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function niceMax(max) {
    if (max <= 0) return 1;
    const pow = Math.pow(10, Math.floor(Math.log10(max)));
    const n = max / pow;
    const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  function fmtId(n, decimals) {
    return Number(n).toLocaleString('id-ID', {
      minimumFractionDigits: decimals || 0,
      maximumFractionDigits: decimals || 0
    });
  }

  // Batang horizontal: cocok untuk nama provinsi yang panjang.
  // data: [{label, value}], opts: {unit, decimals, highlight}
  function barChart(canvas, data, opts) {
    const o = opts || {};
    const { ctx, w, h } = setup(canvas);
    const padL = 132;
    const padR = 64;
    const padT = 12;
    const padB = 14;
    const rows = data.length;
    const rowH = Math.min(34, (h - padT - padB) / rows);
    const max = niceMax(Math.max.apply(null, data.map(function (d) { return d.value; })));
    const barW = w - padL - padR;
    ctx.font = '13px system-ui, -apple-system, sans-serif';
    ctx.textBaseline = 'middle';
    data.forEach(function (d, i) {
      const y = padT + i * rowH + rowH / 2;
      const bw = Math.max(2, (d.value / max) * barW);
      ctx.fillStyle = o.highlight === d.label ? AMBER : (i % 2 ? TEAL_SOFT : TEAL);
      ctx.beginPath();
      ctx.roundRect(padL, y - 9, bw, 18, 4);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.textAlign = 'right';
      ctx.fillText(d.label, padL - 10, y);
      ctx.textAlign = 'left';
      ctx.fillStyle = MUTED;
      ctx.fillText(fmtId(d.value, o.decimals || 0) + (o.unit ? ' ' + o.unit : ''), padL + bw + 8, y);
    });
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(padL, padT - 4);
    ctx.lineTo(padL, h - padB);
    ctx.stroke();
  }

  // Grafik garis dengan titik dan area tipis di bawah garis.
  // points: [{year, value}], opts: {unit, decimals, color}
  function lineChart(canvas, points, opts) {
    const o = opts || {};
    const { ctx, w, h } = setup(canvas);
    const padL = 52;
    const padR = 46;
    const padT = 18;
    const padB = 30;
    const vals = points.map(function (p) { return p.value; });
    let min = Math.min.apply(null, vals);
    let max = Math.max.apply(null, vals);
    if (min > 0 && min / max > 0.7) min = 0;
    const span = (max - min) || 1;
    const xAt = function (i) {
      if (points.length === 1) return padL + (w - padL - padR) / 2;
      return padL + (i * (w - padL - padR)) / (points.length - 1);
    };
    const yAt = function (v) { return padT + ((max - v) / span) * (h - padT - padB); };
    // Garis grid + label sumbu Y.
    ctx.font = '12px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let g = 0; g <= 4; g++) {
      const v = min + (span * g) / 4;
      const y = yAt(v);
      ctx.strokeStyle = GRID;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillStyle = MUTED;
      ctx.fillText(fmtId(v, o.decimals !== undefined ? o.decimals : 1), padL - 8, y);
    }
    // Area di bawah garis.
    ctx.beginPath();
    points.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
      else ctx.lineTo(xAt(i), yAt(p.value));
    });
    ctx.lineTo(xAt(points.length - 1), h - padB);
    ctx.lineTo(xAt(0), h - padB);
    ctx.closePath();
    ctx.fillStyle = 'rgba(14, 79, 74, 0.08)';
    ctx.fill();
    // Garis + titik.
    ctx.beginPath();
    points.forEach(function (p, i) {
      if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
      else ctx.lineTo(xAt(i), yAt(p.value));
    });
    ctx.strokeStyle = o.color || TEAL;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.lineWidth = 1;
    points.forEach(function (p, i) {
      ctx.beginPath();
      ctx.arc(xAt(i), yAt(p.value), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = PAPER;
      ctx.fill();
      ctx.strokeStyle = o.color || TEAL;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.lineWidth = 1;
      // Label nilai: di atas titik, kecuali titik yang terlalu dekat ke atas
      // (label dipindah ke bawah titik) dan titik ujung yang labelnya
      // digeser masuk supaya tidak menabrak label sumbu atau tepi kanvas.
      const py = yAt(p.value);
      const ly = py - 14 < padT + 6 ? py + 18 : py - 14;
      ctx.fillStyle = INK;
      if (i === 0) {
        ctx.textAlign = 'left';
        ctx.fillText(fmtId(p.value, o.decimals !== undefined ? o.decimals : 1), xAt(i) + 6, ly);
      } else if (i === points.length - 1) {
        ctx.textAlign = 'right';
        ctx.fillText(fmtId(p.value, o.decimals !== undefined ? o.decimals : 1), xAt(i) - 6, ly);
      } else {
        ctx.textAlign = 'center';
        ctx.fillText(fmtId(p.value, o.decimals !== undefined ? o.decimals : 1), xAt(i), ly);
      }
      ctx.fillStyle = MUTED;
      ctx.textAlign = 'center';
      ctx.fillText(String(p.year), xAt(i), h - 12);
    });
  }

  // Donat dua irisan dengan label tengah.
  // slices: [{label, value, color}], centerLabel: string
  function donutChart(canvas, slices, centerLabel) {
    const { ctx, w, h } = setup(canvas);
    const cx = w / 2;
    const cy = h / 2;
    const r = Math.min(w, h) / 2 - 14;
    const total = slices.reduce(function (s, x) { return s + x.value; }, 0) || 1;
    let start = -Math.PI / 2;
    slices.forEach(function (s) {
      const sweep = (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + sweep);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      start += sweep;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2);
    ctx.fillStyle = PAPER;
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
    ctx.fillText(centerLabel, cx, cy - 8);
    ctx.font = '12px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = MUTED;
    ctx.fillText('dari yang bekerja', cx, cy + 14);
  }

  return { barChart: barChart, lineChart: lineChart, donutChart: donutChart, fmtId: fmtId };
})();
