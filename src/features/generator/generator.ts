import { hexToOklch, oklchToHex } from '../color-engine/color-convert';
export const MOODS = {
  Minimalis: [0.35, 0, 360], Profesional: [0.7, 220, 280], Elegan: [0.6, 290, 360], Ceria: [1.35, 40, 110],
  Tenang: [0.55, 180, 250], Futuristik: [1.25, 240, 320], Natural: [0.75, 70, 160], Luxury: [0.65, 50, 90],
  Playful: [1.4, 0, 360], Editorial: [0.9, 15, 50],
} as const;
export const HARMONIES = {
  Analogous: [30, -30], Complementary: [180, 0], 'Split Complementary': [150, 210],
  Triadic: [120, 240], Tetradic: [90, 180], Monochromatic: [0, 0],
} as const;
export interface Options {
  mood: keyof typeof MOODS; harmony: keyof typeof HARMONIES;
  primary: string; brightness: number; saturation: number;
}
/** Urutan peran: dominan, sekunder, aksen, pendukung, teks. */
export function generate(o: Options, current: string[], locked: boolean[]): string[] {
  const [chroma, from, to] = MOODS[o.mood];
  const p = o.primary ? hexToOklch(o.primary) : null;
  const h = p ? p.h : from + Math.random() * (to - from);
  const [a, b] = HARMONIES[o.harmony];
  const j = () => (Math.random() - 0.5) * 0.06;
  const make = (l: number, c: number, dh: number) =>
    oklchToHex({ l: l + j() + o.brightness / 500, c: c * chroma * (1 + o.saturation / 100), h: (h + dh + 360) % 360 });
  const next = [make(0.94, 0.025, 0), make(0.6, 0.09, a), o.primary || make(0.64, 0.19, b), make(0.82, 0.07, a), make(0.25, 0.04, 0)];
  return next.map((c, i) => locked[i] ? current[i] : c);
}
