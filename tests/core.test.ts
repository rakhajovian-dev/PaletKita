// @vitest-environment jsdom
import { expect, test } from 'vitest';
import { contrast } from '../src/features/color-engine/color-convert';
import { colorTokens } from '../src/features/design-tokens/tokens';
import { kmeans, toPalette } from '../src/features/color-engine/color-extraction';
import { shortcutAction } from '../src/hooks/shortcuts';

test('token teks dan varian accessible lolos 4,5:1', () => {
  const src = ['#808080', '#777777', '#FFFF00', '#000000', '#888888'], copy = [...src];
  for (const mode of ['light', 'dark'] as const) {
    const t = colorTokens(src, mode);
    for (const [k, v] of Object.entries(t))
      if (/^(text-.*|(?!on-).*-accessible)$/.test(k))
        for (const bg of [t.background, t.surface]) expect(contrast(v, bg)).toBeGreaterThanOrEqual(4.5);
  }
  expect(src).toEqual(copy);
});
test('gambar satu warna: satu hasil, palet tetap 5', () => {
  const found = kmeans(new Uint8ClampedArray([255, 0, 0, 255, 255, 0, 0, 255]));
  expect(found).toEqual([{ hex: '#FF0000', share: 1 }]);
  expect(toPalette(found)).toHaveLength(5);
});
test('pintasan', () => {
  const press = (tag: string, init: KeyboardEventInit) => {
    const el = document.createElement(tag);
    let result: string | null = null;
    el.addEventListener('keydown', e => { result = shortcutAction(e); });
    el.dispatchEvent(new KeyboardEvent('keydown', init));
    return result;
  };
  expect(press('button', { key: 'z', ctrlKey: true })).toBe('undo');
  expect(press('a', { key: 'y', ctrlKey: true })).toBe('redo');
  expect(press('input', { key: 'z', ctrlKey: true })).toBeNull();
  expect(press('button', { key: ' ', code: 'Space' })).toBeNull();
});
