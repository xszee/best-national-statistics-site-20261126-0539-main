// NusaStat — program penyerahan (main.ts).
// Menyalin app/ dan screenshots/ dari repositori ke direktori keluaran, lalu
// menulis dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
// Direktori keluaran: MAKEFUN_OUTPUT_DIR bila ada, kalau tidak /output.
// Hanya memakai pustaka standar Node.js; tidak ada jaringan.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Batas yang dipakai penilai untuk dossier ini (dari RULES.txt):
// teks 160 KiB, 3–4 tangkapan layar @ 256 KiB, app/ maks. 993 berkas / 16 MiB.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000
};

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function main(): void {
  const appSrc = join(repoRoot, 'app');
  const shotsSrc = join(repoRoot, 'screenshots');
  const appDst = join(outDir, 'app');
  const shotsDst = join(outDir, 'screenshots');

  if (!existsSync(appSrc)) throw new Error('app/ tidak ditemukan di ' + repoRoot);
  if (!existsSync(shotsSrc)) throw new Error('screenshots/ tidak ditemukan di ' + repoRoot);
  const shots = readdirSync(shotsSrc).filter(function (f) { return !f.startsWith('.'); });
  if (shots.length < 3 || shots.length > 4) {
    throw new Error('screenshots/ harus berisi 3 atau 4 berkas, ditemukan ' + shots.length);
  }

  mkdirSync(outDir, { recursive: true });
  rmSync(appDst, { recursive: true, force: true });
  rmSync(shotsDst, { recursive: true, force: true });
  rmSync(join(outDir, 'dossier.json'), { force: true });

  cpSync(appSrc, appDst, { recursive: true });
  cpSync(shotsSrc, shotsDst, { recursive: true });

  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log('dossier.json ditulis: ' + dossier.length + ' byte ke ' + outDir);
}

main();
