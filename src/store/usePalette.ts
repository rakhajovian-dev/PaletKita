import { create } from 'zustand';
import { persist, createJSONStorage, type StateStorage } from 'zustand/middleware';
import { normalizeHex } from '../features/color-engine/color-convert';
import { generate, MOODS, HARMONIES, type Options } from '../features/generator/generator';

export const safe: StateStorage = {
  getItem: k => { try { const v = localStorage.getItem(k); if (v) JSON.parse(v); return v; } catch { return null; } },
  setItem: (k, v) => { try { localStorage.setItem(k, v); } catch { console.warn('Penyimpanan penuh atau diblokir'); } },
  removeItem: k => { try { localStorage.removeItem(k); } catch { /* diabaikan */ } },
};
type Theme = 'system' | 'light' | 'dark';
interface State {
  colors: string[]; locked: boolean[]; past: string[][]; future: string[][]; options: Options; theme: Theme;
  commit(next: string[]): void; generate(): void; undo(): void; redo(): void;
  toggleLock(i: number): void; setOptions(o: Partial<Options>): void; setTheme(t: Theme): void;
}
export const usePalette = create<State>()(persist((set, get) => ({
  colors: ['#F1F0F8', '#6D6A9C', '#7C4DFF', '#C5C3E3', '#1E1B33'],
  locked: Array(5).fill(false), past: [], future: [], theme: 'system',
  options: { mood: 'Futuristik', harmony: 'Analogous', primary: '', brightness: 0, saturation: 0 },
  commit: next => set(s => next.join() === s.colors.join() ? s
    : { colors: next, past: [...s.past, s.colors].slice(-40), future: [] }),
  generate: () => { const s = get(); s.commit(generate(s.options, s.colors, s.locked)); },
  undo: () => set(s => s.past.length ? { colors: s.past.at(-1)!, past: s.past.slice(0, -1), future: [s.colors, ...s.future] } : s),
  redo: () => set(s => s.future.length ? { colors: s.future[0], future: s.future.slice(1), past: [...s.past, s.colors] } : s),
  toggleLock: i => set(s => ({ locked: s.locked.map((v, n) => n === i ? !v : v) })),
  setOptions: o => set(s => ({ options: { ...s.options, ...o } })),
  setTheme: theme => set({ theme }),
}), {
  name: 'paletkita', version: 1, storage: createJSONStorage(() => safe),
  partialize: ({ colors, locked, options, theme }) => ({ colors, locked, options, theme }),
  migrate: s => s as State,
  merge: (saved, cur) => {
    const s = (saved ?? {}) as Partial<State>;
    const okColors = Array.isArray(s.colors) && s.colors.length === 5 && s.colors.every(c => typeof c === 'string' && normalizeHex(c));
    const o = { ...cur.options, ...s.options };
    return { ...cur,
      colors: okColors ? s.colors!.map(c => normalizeHex(c)!) : cur.colors,
      locked: Array.isArray(s.locked) && s.locked.length === 5 ? s.locked.map(Boolean) : cur.locked,
      options: o.mood in MOODS && o.harmony in HARMONIES ? o : cur.options,
      theme: s.theme && ['system', 'light', 'dark'].includes(s.theme) ? s.theme : cur.theme };
  },
}));
