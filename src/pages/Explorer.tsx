import { colorName } from '../features/color-engine/color-names';
import { useEffect, useMemo, useState, type PointerEvent } from 'react';
import { usePalette } from '../store/usePalette';
import { hexToOklch, oklchToHex, scale, textOn } from '../features/color-engine/color-convert';
import { character, formats } from '../features/color-engine/color-info';
import { useCopy } from '../hooks/useCopy';

const WHEEL = { Complementary: [0, 180], 'Split Complementary': [0, 150, 210], Triadic: [0, 120, 240],
  Analogous: [0, 30, -30], Tetradic: [0, 90, 180, 270], Monochromatic: [0, 0, 0] };
const ring = `conic-gradient(from 90deg,${Array.from({ length: 25 }, (_, i) => oklchToHex({ l: 0.72, c: 0.15, h: i * 15 })).join()})`;

export default function Explorer() {
  const { colors, locked, commit } = usePalette();
  const [base, setBase] = useState(() => hexToOklch(colors[2]));
  const [mode, setMode] = useState<keyof typeof WHEEL>('Analogous');
  const [drag, setDrag] = useState<number | null>(null);
  const { copy, toast } = useCopy();
  useEffect(() => setBase(hexToOklch(colors[2])), [colors]);
  const points = useMemo(() => WHEEL[mode].map((off, i) => {
    const h = (base.h + off + 360) % 360, mono = mode === 'Monochromatic';
    const c = mono ? base.c * (1 - i * 0.3) : base.c, l = mono ? Math.min(0.95, base.l + i * 0.15) : base.l;
    const r = Math.min(c / 0.3, 1) * 45, rad = h * Math.PI / 180;
    return { off, hex: oklchToHex({ l, c, h }), x: 50 + r * Math.cos(rad), y: 50 + r * Math.sin(rad) };
  }), [base, mode]);
  const hex = points[0].hex;
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (drag === null) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width * 100 - 50, y = (e.clientY - b.top) / b.height * 100 - 50;
    setBase(p => ({ ...p, h: (Math.atan2(y, x) * 180 / Math.PI - WHEEL[mode][drag] + 720) % 360, c: Math.min(Math.hypot(x, y) / 45, 1) * 0.3 }));
  };
  const apply = () => {
    const second = hexToOklch(points[1].hex), third = hexToOklch(points[2]?.hex ?? points[1].hex);
    const next = [oklchToHex({ l: 0.95, c: 0.02, h: base.h }), oklchToHex({ ...second, l: 0.58 }), hex,
      oklchToHex({ ...third, l: 0.82 }), oklchToHex({ l: 0.25, c: 0.04, h: base.h })];
    commit(next.map((c, i) => locked[i] ? colors[i] : c));
  };
  const [mood, use] = character(hex);
  return (
    <section className="page">
      <h1>Color Explorer</h1>
      <div className="split">
        <div className="wheel" style={{ background: `radial-gradient(closest-side,var(--bg),transparent),${ring}` }}>
          <svg viewBox="0 0 100 100" onPointerMove={move} onPointerUp={() => setDrag(null)} onPointerCancel={() => setDrag(null)}>
            {points.map((p, i) => <line key={i} x1="50" y1="50" x2={p.x} y2={p.y} stroke="var(--ink)" strokeWidth=".5" />)}
            {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i ? 3.5 : 5} fill={p.hex} stroke="#fff" strokeWidth="1"
              onPointerDown={e => { e.currentTarget.ownerSVGElement!.setPointerCapture(e.pointerId); setDrag(i); }} />)}
          </svg>
        </div>
        <div className="panel glass">
          <label>Harmoni<select value={mode} onChange={e => setMode(e.target.value as keyof typeof WHEEL)}>
            {Object.keys(WHEEL).map(m => <option key={m}>{m}</option>)}</select></label>
          {([['h', 'Hue', 360, 1], ['c', 'Chroma', 0.3, 0.005], ['l', 'Terang', 1, 0.01]] as const).map(([k, label, max, step]) =>
            <label key={k}>{label}<input type="range" min="0" max={max} step={step} value={base[k]} onChange={e => setBase({ ...base, [k]: +e.target.value })} /></label>)}
          <div className="chips">{points.map((p, i) => <button key={i} style={{ background: p.hex, color: textOn(p.hex) }} onClick={() => copy(p.hex)}>{p.hex}</button>)}</div>
          <button className="btn primary" onClick={apply}>Terapkan ke Studio</button>
        </div>
      </div>
      <h2>Tints & shades</h2>
      <div className="chips">{scale(hex).map(s => <button key={s.step} style={{ background: s.hex, color: textOn(s.hex) }} onClick={() => copy(s.hex)}>{s.step}<br />{s.hex}</button>)}</div>
      <h2>{colorName(hex)}</h2>
      <p>Kesan yang sering dikaitkan: {mood}. Bisa dipertimbangkan untuk {use}. Asosiasi warna bergantung pada budaya dan konteks, jadi bukan aturan baku.</p>
      <dl>{formats(hex).map(([k, v, note]) => <div key={k}><dt>{k}</dt><dd><button className="btn" onClick={() => copy(v)}>{v}</button><p>{note}</p></dd></div>)}</dl>
      {toast}
    </section>
  );
}
