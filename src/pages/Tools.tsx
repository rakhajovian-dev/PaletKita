import { colorName } from '../features/color-engine/color-names';
import { useState } from 'react';
import { usePalette } from '../store/usePalette';
import { textOn } from '../features/color-engine/color-convert';
import { useTools } from '../store/useTools';
import { kmeans, toPalette } from '../features/color-engine/color-extraction';
import { useCopy } from '../hooks/useCopy';

export default function Tools() {
  const { colors, locked, commit } = usePalette();
  const { type, angle, image, found, set } = useTools();
  const saved = useTools(t => t.stops);
  const stops = saved ?? [colors[1], colors[2], colors[3]].map((color, i) => ({ color, pos: i * 50 }));
  const setStops = (next: typeof stops) => set({ stops: next });
  const [error, setError] = useState('');
  const { copy, notify, toast } = useCopy();
  const list = [...stops].sort((a, b) => a.pos - b.pos).map(s => `${s.color} ${s.pos}%`).join(', ');
  const gradient = type === 'linear' ? `linear-gradient(${angle}deg, ${list})` : `radial-gradient(circle, ${list})`;
  const edit = (i: number, patch: Partial<{ color: string; pos: number }>) => setStops(stops.map((s, n) => n === i ? { ...s, ...patch } : s));
  const load = async (file?: File) => {
    if (!file) return;
    setError(''); set({ found: [], image: '' });
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type)) return setError('Format tidak didukung. Gunakan PNG, JPG, WebP, atau GIF.');
    if (file.size > 10e6) return setError('Ukuran gambar maksimal 10 MB.');
    try {
      const bmp = await createImageBitmap(file), ratio = Math.min(1, 120 / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas');
      cv.width = Math.max(1, Math.round(bmp.width * ratio)); cv.height = Math.max(1, Math.round(bmp.height * ratio));
      const ctx = cv.getContext('2d')!;
      ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
      const found = kmeans(ctx.getImageData(0, 0, cv.width, cv.height).data);
      const thumb = document.createElement('canvas'), r = Math.min(1, 320 / Math.max(bmp.width, bmp.height));
      thumb.width = Math.max(1, Math.round(bmp.width * r)); thumb.height = Math.max(1, Math.round(bmp.height * r));
      thumb.getContext('2d')!.drawImage(bmp, 0, 0, thumb.width, thumb.height); bmp.close();
      set({ found, image: thumb.toDataURL('image/webp', 0.8) });
    } catch (e) { setError(e instanceof Error ? e.message : 'Gambar gagal dibaca.'); }
  };
  const apply = () => {
    commit(toPalette(found).map((c, i) => locked[i] ? colors[i] : c));
    notify('Palet diterapkan ke Studio');
  };
  return (
    <section className="page">
      <h1>Gradient & Extractor</h1>
      <div className="preview" style={{ background: gradient }} />
      <div className="panel glass">
        <label>Jenis<select value={type} onChange={e => set({ type: e.target.value as 'linear' | 'radial' })}><option value="linear">Linear</option><option value="radial">Radial</option></select></label>
        {type === 'linear' && <label>Arah {angle}°<input type="range" max="360" value={angle} onChange={e => set({ angle: +e.target.value })} /></label>}
        {stops.map((s, i) => <div key={i} className="stop">
          <input type="color" aria-label={`Warna stop ${i + 1}`} value={s.color} onChange={e => edit(i, { color: e.target.value.toUpperCase() })} />
          <input type="range" aria-label={`Posisi stop ${i + 1}`} value={s.pos} onChange={e => edit(i, { pos: +e.target.value })} />
          <button className="btn" disabled={stops.length < 3} onClick={() => setStops(stops.filter((_, n) => n !== i))}>Hapus</button></div>)}
        <button className="btn" disabled={stops.length > 5} onClick={() => setStops([...stops, { color: colors[0], pos: 100 }])}>Tambah stop</button>
        <code>background: {gradient};</code>
        <button className="btn primary" onClick={() => copy(`background: ${gradient};`)}>Salin CSS</button>
      </div>
      <h2>Ambil warna dari gambar</h2>
      <label className="drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); load(e.dataTransfer.files[0]); }}>
        Letakkan gambar di sini atau pilih file. Gambar diproses di perangkatmu.
        <input type="file" accept="image/*" onChange={e => load(e.target.files?.[0])} />
      </label>
      {error && <p role="alert">{error}</p>}
      {image && <img className="shot" src={image} alt="Pratinjau gambar yang diunggah" />}
      {found.length > 0 && <>
        <div className="chips">{found.map((f, i) => <button key={i} style={{ background: f.hex, color: textOn(f.hex) }} onClick={() => copy(f.hex)}><strong>{colorName(f.hex)}</strong><br />{f.hex}<br />{Math.round(f.share * 100)}%</button>)}</div>
        <button className="btn primary" onClick={apply}>Terapkan ke Studio</button></>}
      {toast}
    </section>
  );
}
