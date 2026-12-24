import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { glofPeakM3s, waveArrivalMin } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.lakes.map(l=>({ ...l, q: glofPeakM3s(l.vol_m3, l.h_m), w30: waveArrivalMin(30, 7.5) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['lake,vol_mm3,h_m,peak_m3s', ...rows.map(r=>`${r.id},${r.vol_m3/1e6},${r.h_m},${r.q.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — GLOF Moraine-Dam Wave Clock', '',
  `Using Froehlich breach scaling, a **25 Mm³ / 30 m moraine lake** releases a peak near **${rows[2].q.toFixed(0)} m³/s** — reaching a town **30 km downstream in ~${rows[2].w30.toFixed(0)} minutes** at 7.5 m/s wave celerity. At **100 Mm³ / 50 m**, peak discharge climbs past **${rows[4].q.toFixed(0)} m³/s**.`, '',
  '## What This Calculation Cannot Say',
  '- Valley geometry, sediment entrainment (bulking into debris flow), and hydropower dams heavily attenuate or amplify the wave.',
  '- Early-warning acoustic/level gauges near the moraine lip determine how many minutes are actually usable.', ''
].join('\n'));
console.log('Wrote GLOF wave clock results');
