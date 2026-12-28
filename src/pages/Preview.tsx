import { usePalette } from '../store/usePalette';
import { useCopy } from '../hooks/useCopy';
import { contrast, textOn } from '../features/color-engine/color-convert';
import { designTokens, toCss, BASE_TOKENS } from '../features/design-tokens/tokens';

export default function Preview() {
  const colors = usePalette(s => s.colors);
  const { copy, notify, toast } = useCopy();
  const t = designTokens(colors);
  const save = (name: string, body: string, type: string) => {
    try {
      const url = URL.createObjectURL(new Blob([body], { type }));
      Object.assign(document.createElement('a'), { href: url, download: name }).click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { notify('Gagal mengunduh. Gunakan tombol salin.'); }
  };
  const json = JSON.stringify(t, null, 2), css = toCss(colors);
  return (
    <section className="page">
      <h1>Design token</h1>
      <p>Lima warna palet tidak diubah. Varian "accessible" dipakai saat kontras warna asli kurang.</p>
      <div className="chips">
        <button className="btn" onClick={() => copy(css)}>Salin CSS</button>
        <button className="btn" onClick={() => save('tokens.css', css, 'text/css')}>Unduh CSS</button>
        <button className="btn" onClick={() => copy(json)}>Salin JSON</button>
        <button className="btn" onClick={() => save('tokens.json', json, 'application/json')}>Unduh JSON</button>
      </div>
      <div className="split">
        {(['light', 'dark'] as const).map(mode => (
          <div key={mode} className="panel" style={{ background: t[mode].background, color: t[mode]['text-primary'] }}>
            <h2>Mode {mode === 'light' ? 'terang' : 'gelap'}</h2>
            {Object.entries(t[mode]).map(([name, hex]) => (
              <button key={name} className="shade" style={{ background: hex, color: textOn(hex) }} onClick={() => copy(hex)}>
                <span>{name}</span>
                <span>{hex}{name.startsWith('text') && ` (${contrast(hex, t[mode].background).toFixed(1)}:1)`}</span>
              </button>))}
          </div>))}
      </div>
      <h2>Tipografi dan dimensi</h2>
      <dl>{Object.entries(BASE_TOKENS).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {toast}
    </section>
  );
}
