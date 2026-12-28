import { useEffect } from 'react';
import { NavLink, Route, Routes, Navigate } from 'react-router-dom';
import { House, Palette, CircleDot, Blend, Eye, Library, SunMoon } from 'lucide-react';
import { usePalette } from '../store/usePalette';
import Home from '../pages/Home';
import Studio from '../pages/Studio';
import Explorer from '../pages/Explorer';
import Preview from '../pages/Preview';
import Tools from '../pages/Tools';

const NAV = [['/', 'Beranda', House], ['/studio', 'Studio', Palette], ['/explorer', 'Explorer', CircleDot],
  ['/tools', 'Tools', Blend], ['/preview', 'Preview', Eye], ['/collections', 'Koleksi', Library]] as const;
const Soon = ({ title, phase }: { title: string; phase: number }) =>
  <section className="home"><h1>{title}</h1><p>Modul ini dibangun di Phase {phase}.</p></section>;

export default function App() {
  const { theme, setTheme } = usePalette();
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const apply = () => { document.documentElement.dataset.theme = theme === 'system' ? (mq.matches ? 'dark' : 'light') : theme; };
    apply(); mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
  return (
    <div className="shell">
      <nav className="nav glass" aria-label="Navigasi utama">
        <strong>PaletKita</strong>
        {NAV.map(([to, label, Icon]) => <NavLink key={to} to={to} end aria-label={label}><Icon size={20} /><span>{label}</span></NavLink>)}
        <button className="btn" aria-label={`Tema: ${theme}. Ganti tema`}
          onClick={() => setTheme(theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system')}><SunMoon size={18} /><span>{theme}</span></button>
        <small>v0.3</small>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/explorer" element={<Explorer />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/collections" element={<Soon title="Collections" phase={4} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
