import { colorName } from '../features/color-engine/color-names';
import { useEffect, useState } from 'react';
import { Lock, Unlock, Pencil, Info, Layers, Copy, Undo2, Redo2, Shuffle } from 'lucide-react';
import { usePalette } from '../store/usePalette';
import { hexToRgb, normalizeHex, textOn } from '../features/color-engine/color-convert';
import { MOODS, HARMONIES, type Options } from '../features/generator/generator';
import { shortcutAction } from '../hooks/shortcuts';
import ColorModal from '../components/ColorModal';

const ROLES = ['Dominan 60%', 'Sekunder 30%', 'Aksen 10%', 'Pendukung', 'Teks'];
type Open = { i: number; mode: 'edit' | 'info' | 'scale' };

export default function Studio() {
  const s = usePalette();
  const [open, setOpen] = useState<Open | null>(null);
  const [toast, setToast] = useState('');
  const [primary, setPrimary] = useState(s.options.primary);
  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); setToast(`${t} disalin`); }
    catch { setToast('Gagal menyalin. Salin kode secara manual.'); }
  };
  useEffect(() => { if (!toast) return; const id = setTimeout(() => setToast(''), 2200); return () => clearTimeout(id); }, [toast]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const action = open ? null : shortcutAction(e);
      if (!action) return;
      e.preventDefault();
      usePalette.getState()[action]();
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);
  const toastEl = <div className="toast glass" role="status" hidden={!toast}>{toast}</div>;
  return (
    <section className="studio">
      <header className="bar glass">
        <h1>Studio palet</h1>
        <select aria-label="Mood" value={s.options.mood} onChange={e => s.setOptions({ mood: e.target.value as Options['mood'] })}>
          {Object.keys(MOODS).map(m => <option key={m}>{m}</option>)}</select>
        <select aria-label="Harmoni" value={s.options.harmony} onChange={e => s.setOptions({ harmony: e.target.value as Options['harmony'] })}>
          {Object.keys(HARMONIES).map(m => <option key={m}>{m}</option>)}</select>
        <input className="field" aria-label="Warna utama (opsional)" placeholder="Warna utama #HEX" value={primary}
          onChange={e => { setPrimary(e.target.value); const h = normalizeHex(e.target.value); if (h || !e.target.value) s.setOptions({ primary: h ?? '' }); }} />
        {(['brightness', 'saturation'] as const).map(k => <label key={k}>{k === 'brightness' ? 'Kecerahan' : 'Saturasi'}
          <input type="range" min={-50} max={50} value={s.options[k]} onChange={e => s.setOptions({ [k]: +e.target.value })} /></label>)}
        <button className="btn" onClick={s.undo} disabled={!s.past.length} aria-label="Undo"><Undo2 size={18} /></button>
        <button className="btn" onClick={s.redo} disabled={!s.future.length} aria-label="Redo"><Redo2 size={18} /></button>
        <button className="btn primary" onClick={s.generate}><Shuffle size={18} /> Generate</button>
      </header>
      <div className="columns">
        {s.colors.map((hex, i) => (
          <article key={i} className="swatch" style={{ background: hex, color: textOn(hex) }}>
            <p>{ROLES[i]}</p>
            <div className="tools">
              <button onClick={() => s.toggleLock(i)} aria-pressed={s.locked[i]} aria-label="Kunci warna">{s.locked[i] ? <Lock /> : <Unlock />}</button>
              <button onClick={() => setOpen({ i, mode: 'edit' })} aria-label="Edit warna"><Pencil /></button>
              <button onClick={() => setOpen({ i, mode: 'info' })} aria-label="Info warna"><Info /></button>
              <button onClick={() => setOpen({ i, mode: 'scale' })} aria-label="Tints dan shades"><Layers /></button>
              <button onClick={() => copy(hex)} aria-label="Salin HEX"><Copy /></button>
            </div>
            <button className="hex" onClick={() => setOpen({ i, mode: 'info' })}>{hex.slice(1)}</button>
            <p>{colorName(hex)}<br /><small>RGB {hexToRgb(hex).join(' ')}</small></p>
          </article>))}
      </div>
      {open && <ColorModal hex={s.colors[open.i]} mode={open.mode} onCopy={copy} onClose={() => setOpen(null)}
        onSave={h => s.commit(s.colors.map((c, n) => n === open.i ? h : c))}>{toastEl}</ColorModal>}
      {!open && toastEl}
    </section>
  );
}
