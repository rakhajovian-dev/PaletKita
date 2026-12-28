import { expect, test } from 'vitest';
import { colorName } from '../src/features/color-engine/color-names';

test('lima hijau yang berdekatan mendapat nama berbeda', () => {
  const names = ['#D2E7D6', '#8EB29C', '#4B7865', '#23493E', '#0F2721'].map(colorName);
  expect(new Set(names).size).toBe(5);
});
