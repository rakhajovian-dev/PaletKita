import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { safe } from './usePalette';
import { normalizeHex } from '../features/color-engine/color-convert';
interface Tools {
  type: 'linear' | 'radial'; angle: number; stops: { color: string; pos: number }[] | null;
  image: string; found: { hex: string; share: number }[];
  set(patch: Partial<Tools>): void;
}
export const useTools = create<Tools>()(persist(set => ({
  type: 'linear', angle: 135, stops: null, image: '', found: [], set: patch => set(patch),
}), {
  name: 'paletkita-tools', version: 1, storage: createJSONStorage(() => safe),
  merge: (saved, cur) => {
    const s = (saved ?? {}) as Partial<Tools>;
    return { ...cur,
      type: s.type === 'radial' ? 'radial' : 'linear',
      angle: Number.isFinite(s.angle) ? s.angle! : cur.angle,
      stops: Array.isArray(s.stops) && s.stops.length > 1 && s.stops.every(x => x && normalizeHex(String(x.color)) && Number.isFinite(x.pos)) ? s.stops : null,
      image: typeof s.image === 'string' && s.image.startsWith('data:image/') ? s.image : '',
      found: Array.isArray(s.found) && s.found.every(x => x && normalizeHex(String(x.hex))) ? s.found : [],
    };
  },
}));
