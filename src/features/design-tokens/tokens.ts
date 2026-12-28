import { contrast, hexToOklch, oklchToHex, textOn } from '../color-engine/color-convert';
export type Mode = 'light' | 'dark';
/** Warna terdekat (hue tetap, lightness digeser) yang lolos kontras pada semua latar. */
export function ensure(hex: string, bgs: string[], min = 4.5): string {
  const ok = (h: string) => bgs.every(b => contrast(h, b) >= min);
  if (ok(hex)) return hex;
  const o = hexToOklch(hex);
  for (let d = 0.01; d <= 1; d += 0.01)
    for (const l of [o.l - d, o.l + d]) {
      if (l < 0 || l > 1) continue;
      const h = oklchToHex({ ...o, l });
      if (ok(h)) return h;
    }
  return textOn(bgs[0]);
}
export function colorTokens([dominant, secondary, accent, support, text]: string[], mode: Mode) {
  const dark = mode === 'dark', d = hexToOklch(dominant), t = hexToOklch(text);
  const tint = (l: number) => oklchToHex({ l, c: Math.min(d.c, 0.025), h: d.h });
  const background = dark ? tint(0.18) : d.l >= 0.9 ? dominant : tint(0.96);
  const surface = tint(dark ? 0.24 : 0.99);
  const bgs = [background, surface];
  const ink = (l: number) => ensure(oklchToHex({ l, c: Math.min(t.c, 0.04), h: t.h }), bgs);
  const out: Record<string, string> = {
    background, surface, border: tint(dark ? 0.34 : 0.88), 'border-strong': ensure(tint(0.6), bgs, 3),
    'text-primary': ink(dark ? 0.95 : 0.24), 'text-secondary': ink(dark ? 0.83 : 0.42), 'text-muted': ink(dark ? 0.73 : 0.52),
  };
  const status = (h: number) => oklchToHex({ l: dark ? 0.75 : 0.52, c: 0.14, h });
  for (const [name, hex] of Object.entries({ primary: accent, secondary, accent: support,
    success: status(145), warning: status(75), danger: status(25) })) {
    const strong = ensure(hex, bgs);
    Object.assign(out, { [name]: hex, [`on-${name}`]: textOn(hex), [`${name}-accessible`]: strong, [`on-${name}-accessible`]: textOn(strong) });
  }
  return out;
}
export const BASE_TOKENS = {
  'font-heading': "'Space Grotesk', system-ui, sans-serif", 'font-body': "Manrope, system-ui, sans-serif",
  'heading-scale': '1.25', 'body-scale': '1rem', 'line-height': '1.6',
  radius: '0.75rem', spacing: '0.5rem', shadow: '0 12px 36px rgb(20 10 60 / 0.14)', elevation: '1',
};
export const designTokens = (colors: string[]) =>
  ({ source: colors, light: colorTokens(colors, 'light'), dark: colorTokens(colors, 'dark'), base: BASE_TOKENS });
export function toCss(colors: string[]) {
  const t = designTokens(colors);
  const block = (sel: string, o: Record<string, string>, p: string) =>
    `${sel} {\n${Object.entries(o).map(([k, v]) => `  --${p}${k}: ${v};`).join('\n')}\n}`;
  return [block(':root', t.base, ''), block(':root', t.light, 'color-'), block('[data-theme="dark"]', t.dark, 'color-')].join('\n\n');
}
