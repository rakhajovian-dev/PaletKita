import { hexToOklch, hexToRgb, rgbToHsl } from './color-convert';
const CSS = 'black:000000,white:ffffff,gray:808080,silver:c0c0c0,dimgray:696969,whitesmoke:f5f5f5,red:ff0000,crimson:dc143c,maroon:800000,salmon:fa8072,coral:ff7f50,tomato:ff6347,orange:ffa500,gold:ffd700,khaki:f0e68c,yellow:ffff00,olive:808000,chocolate:d2691e,sienna:a0522d,tan:d2b48c,beige:f5f5dc,ivory:fffff0,lime:00ff00,green:008000,seagreen:2e8b57,darkgreen:006400,teal:008080,turquoise:40e0d0,cyan:00ffff,skyblue:87ceeb,steelblue:4682b4,royalblue:4169e1,blue:0000ff,navy:000080,midnightblue:191970,indigo:4b0082,slateblue:6a5acd,rebeccapurple:663399,purple:800080,violet:ee82ee,orchid:da70d6,magenta:ff00ff,hotpink:ff69b4,pink:ffc0cb,lavender:e6e6fa,plum:dda0dd,slategray:708090'
  .split(',').map(x => x.split(':'));
const lab = (hex: string) => { const { l, c, h } = hexToOklch(hex); return [l, c * Math.cos(h * Math.PI / 180), c * Math.sin(h * Math.PI / 180)]; };
/** Nama CSS terdekat berdasarkan jarak di OKLab (perkiraan, bukan nama resmi warna itu). */
export function nearestCss(hex: string) {
  const a = lab(hex);
  const dist = (x: string) => Math.hypot(...lab('#' + x).map((v, i) => v - a[i]));
  return CSS.reduce((best, c) => dist(c[1]) < dist(best[1]) ? c : best)[0];
}
export function formats(hex: string): [string, string, string][] {
  const rgb = hexToRgb(hex), [r, g, b] = rgb.map(v => v / 255);
  const [h, s, l] = rgbToHsl(rgb), max = Math.max(r, g, b), d = max - Math.min(r, g, b), k = 1 - max;
  const cmyk = [r, g, b].map(v => k === 1 ? 0 : Math.round((1 - v - k) / (1 - k) * 100));
  const o = hexToOklch(hex), [L, A, B] = lab(hex);
  return [
    ['HEX', hex, 'Tiga pasang angka basis 16 untuk merah, hijau, biru. Format umum di CSS.'],
    ['RGB', `rgb(${rgb.join(', ')})`, 'Intensitas cahaya 0–255 tiap kanal, dipakai untuk layar.'],
    ['HSL', `hsl(${h}, ${s}%, ${l}%)`, 'Hue (sudut), saturasi, terang. Mudah untuk variasi UI.'],
    ['HSV', `hsv(${h}, ${max ? Math.round(d / max * 100) : 0}%, ${Math.round(max * 100)}%)`, 'Model yang lazim pada color picker aplikasi desain.'],
    ['CMYK', `cmyk(${cmyk.join('%, ')}%, ${Math.round(k * 100)}%)`, 'Perkiraan untuk cetak. Cek proof dengan profil ICC percetakan.'],
    ['OKLab', `oklab(${L.toFixed(3)} ${A.toFixed(3)} ${B.toFixed(3)})`, 'Ruang perseptual: jarak angka mendekati beda yang terlihat mata.'],
    ['OKLCH', `oklch(${o.l.toFixed(3)} ${o.c.toFixed(3)} ${o.h.toFixed(1)})`, 'OKLab dalam bentuk terang, chroma, hue. Cocok untuk skala warna.'],
    ['Nama CSS terdekat', nearestCss(hex), 'Kata kunci warna CSS yang paling mirip.'],
  ];
}
export function character(hex: string) {
  const { c, h } = hexToOklch(hex);
  if (c < 0.03) return ['Netral, tenang, fleksibel', 'editorial, portofolio, brand minimalis'];
  if (h < 75 || h >= 320) return ['Hangat, berenergi, menarik perhatian', 'kuliner, fashion, kampanye'];
  if (h < 110) return ['Cerah, optimistis', 'pendidikan, produk anak, promosi'];
  if (h < 215) return ['Segar, seimbang, dekat dengan alam', 'kesehatan, lingkungan, gaya hidup'];
  if (h < 275) return ['Tenang, tepercaya', 'teknologi, keuangan, layanan profesional'];
  return ['Imajinatif, ekspresif', 'kreatif, hiburan, produk premium'];
}
