import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  ['/', 'Beranda'],
  ['/profil', 'Profil'],
  ['/potensi', 'Potensi'],
  ['/program', 'Program'],
  ['/berita', 'Berita'],
  ['/galeri', 'Galeri'],
  ['/anggota', 'Anggota'],
  ['/kontak', 'Kontak'],
];

export default function Navbar({ darkMode, onToggleDark }) {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-village-100 text-village-700 dark:bg-village-900 dark:text-village-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-village-600 font-black text-white">KD</span>
          <span>
            <span className="block text-sm font-black text-slate-950 dark:text-white">Desa Sukamaju</span>
            <span className="block text-xs font-semibold text-village-600 dark:text-village-100">Portal Desa</span>
          </span>
        </NavLink>
        <div className="hidden items-center gap-1 lg:flex">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleDark} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800" aria-label="Toggle dark mode">
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <NavLink to="/login" className="hidden rounded-lg bg-village-600 px-4 py-2 text-sm font-bold text-white hover:bg-village-700 sm:inline-flex">Login</NavLink>
          <button type="button" onClick={() => setOpen(!open)} className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-700 dark:text-slate-200" aria-label="Buka menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-100 px-4 py-3 lg:hidden dark:border-slate-800">
          <div className="grid gap-2">
            {links.map(([to, label]) => <NavLink key={to} to={to} onClick={() => setOpen(false)} className={linkClass}>{label}</NavLink>)}
            <NavLink to="/login" onClick={() => setOpen(false)} className="rounded-lg bg-village-600 px-3 py-2 text-sm font-bold text-white">Login Anggota</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
