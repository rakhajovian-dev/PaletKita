import { hexToOklch, oklchToHex } from './color-convert';
/** K-means sederhana dengan inisialisasi deterministik. */
export function kmeans(data: Uint8ClampedArray, k = 5) {
  const px: number[][] = [];
  for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 127) px.push([data[i], data[i + 1], data[i + 2]]);
  if (!px.length) throw new Error('Gambar kosong atau sepenuhnya transparan.');
  const dist = (a: number[], b: number[]) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  k = Math.min(k, new Set(px.map(p => p.join())).size);
  const centers = [px[0]];
  while (centers.length < k) {
    let far = px[0], best = -1;
    for (const p of px) { const d = Math.min(...centers.map(c => dist(p, c))); if (d > best) { best = d; far = p; } }
    centers.push(far);
  }
  let counts: number[] = [];
  for (let step = 0; step < 10; step++) {
    const sum = centers.map(() => [0, 0, 0]); counts = centers.map(() => 0);
    for (const p of px) {
      let n = 0;
      for (let i = 1; i < k; i++) if (dist(p, centers[i]) < dist(p, centers[n])) n = i;
      counts[n]++; p.forEach((v, j) => sum[n][j] += v);
    }
    sum.forEach((s, i) => { if (counts[i]) centers[i] = s.map(v => v / counts[i]); });
  }
  return centers.map((c, i) => ({ hex: '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(), share: counts[i] / px.length }))
    .filter(c => c.share > 0).sort((a, b) => b.share - a.share);
}

/** Susun 5 peran dari 1-5 warna; peran yang kurang diturunkan dari warna gambar. */
export function toPalette(found: { hex: string }[]): string[] {
  const all = found.map(f => ({ hex: f.hex, ...hexToOklch(f.hex) })).sort((a, b) => b.l - a.l);
  const vivid = [...(all.length === 5 ? all.slice(1, 4) : all)].sort((a, b) => b.c - a.c);
  const accent = vivid[0];
  if (all.length === 5) return [all[0].hex, vivid[1].hex, accent.hex, vivid[2].hex, all[4].hex];
  const make = (l: number, c: number) => oklchToHex({ l, c, h: accent.h });
  return [make(0.95, Math.min(accent.c, 0.02)), vivid[1]?.hex ?? make(0.55, accent.c * 0.6), accent.hex,
    vivid[2]?.hex ?? make(0.82, accent.c * 0.5), make(0.25, Math.min(accent.c, 0.04))];
}
