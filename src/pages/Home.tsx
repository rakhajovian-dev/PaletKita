import { Link } from 'react-router-dom';
import { usePalette } from '../store/usePalette';
export default function Home() {
  const colors = usePalette(s => s.colors);
  return (
    <section className="home">
      <h1>Racik warna, lihat jadi nyata.</h1>
      <p>PaletKita membantu menyusun palet berperan 60-30-10, lengkap dengan turunan tints dan shades.</p>
      <Link className="btn primary" to="/studio">Mulai Sekarang</Link>
      <div className="ribbon">{colors.map((c, i) => <span key={i} style={{ background: c }} />)}</div>
    </section>
  );
}
