import { colorName } from '../features/color-engine/color-names';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { normalizeHex, scale, textOn } from '../features/color-engine/color-convert';
import { formats } from '../features/color-engine/color-info';

export default function ColorModal({ hex, mode, onSave, onCopy, onClose, children }: {
  children?: ReactNode;
  hex: string; mode: 'edit' | 'info' | 'scale'; onSave(h: string): void; onCopy(t: string): void; onClose(): void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState(hex);
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);
  const valid = normalizeHex(value);
  return (
    <dialog ref={ref} className="modal glass" onClose={onClose} aria-label={`${colorName(hex)} ${hex}`}>
      <h2>{colorName(hex)}</h2>
      {mode === 'edit' && <>
        <input type="color" aria-label="Pemilih warna" value={valid ?? hex} onChange={e => setValue(e.target.value)} />
        <input className="field" aria-label="Kode HEX" aria-invalid={!valid} value={value} onChange={e => setValue(e.target.value)} />
        {!valid && <p role="alert">Tulis HEX 3 atau 6 digit, misalnya #7C4DFF.</p>}
        <button className="btn primary" disabled={!valid} onClick={() => { onSave(valid!); ref.current?.close(); }}>Simpan warna</button>
      </>}
      {mode === 'info' && formats(hex).map(([k, v]) =>
        <button key={k} className="btn row" onClick={() => onCopy(v)}>{k}: {v}</button>)}
      {mode === 'scale' && scale(hex).map(s =>
        <button key={s.step} className="shade" style={{ background: s.hex, color: textOn(s.hex) }} onClick={() => onCopy(s.hex)}>
          <span>{s.step}</span><span>{s.hex}</span></button>)}
      <button className="btn" onClick={() => ref.current?.close()}>Tutup</button>
      {children}
    </dialog>
  );
}
