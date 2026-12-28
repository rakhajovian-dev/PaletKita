import { useEffect, useState } from 'react';
export function useCopy() {
  const [msg, setMsg] = useState('');
  useEffect(() => { if (!msg) return; const id = setTimeout(() => setMsg(''), 2200); return () => clearTimeout(id); }, [msg]);
  const copy = async (t: string) => {
    try { await navigator.clipboard.writeText(t); setMsg('Disalin'); } catch { setMsg('Gagal menyalin. Salin secara manual.'); }
  };
  return { copy, notify: setMsg, toast: <div className="toast glass" role="status" hidden={!msg}>{msg}</div> };
}
