export type RGB = [number, number, number];
export interface OKLCH { l: number; c: number; h: number }
export function normalizeHex(v: string): string | null {
  const m = v.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const s = m[1].length === 3 ? [...m[1]].map(x => x + x).join('') : m[1];
  return '#' + s.toUpperCase();
}
export const hexToRgb = (h: string): RGB => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) as RGB;
const lin = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const gam = (v: number) => v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
export function hexToOklch(hex: string): OKLCH {
  const [r, g, b] = hexToRgb(hex).map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { l: L, c: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
}
function toLinear({ l: L, c, h }: OKLCH): RGB {
  const A = c * Math.cos(h * Math.PI / 180), B = c * Math.sin(h * Math.PI / 180);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}
/** Gamut mapping: chroma dikurangi (hue & lightness tetap) sampai masuk sRGB. */
export function oklchToHex(col: OKLCH): string {
  const l = Math.min(1, Math.max(0, col.l));
  const inside = (c: number) => toLinear({ ...col, l, c }).every(v => v >= -1e-4 && v <= 1.0001);
  let c = col.c;
  if (!inside(c)) {
    let lo = 0, hi = c;
    for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (inside(mid)) lo = mid; else hi = mid; }
    c = lo;
  }
  return '#' + toLinear({ ...col, l, c }).map(v =>
    Math.round(gam(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}
export function rgbToHsl(rgb: RGB): RGB {
  const [r, g, b] = rgb.map(v => v / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b), l = max - d / 2;
  const h = !d ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [Math.round(h * 60), Math.round(d ? d / (1 - Math.abs(2 * l - 1)) * 100 : 0), Math.round(l * 100)];
}
const lum = (h: string) => { const [r, g, b] = hexToRgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
export const textOn = (bg: string) => contrast(bg, '#000000') >= contrast(bg, '#FFFFFF') ? '#000000' : '#FFFFFF';
export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
export function scale(hex: string) {
  const { c, h } = hexToOklch(hex);
  return STEPS.map((step, i) => ({ step, hex: oklchToHex({ l: 0.97 - i * 0.082, c: c * (i < 2 ? 0.4 + i * 0.25 : 1), h }) }));
}
