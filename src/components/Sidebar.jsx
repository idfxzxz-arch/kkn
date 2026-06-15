import { BarChart3, BookOpen, Camera, FileText, Leaf, LogOut, Map, Video } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../utils/auth';

const menu = [
  ['/dashboard', 'Ringkasan', BarChart3],
  ['/dashboard/kegiatan', 'Kelola Kegiatan', FileText],
  ['/dashboard/foto', 'Kelola Foto', Camera],
  ['/dashboard/video', 'Kelola Video', Video],
  ['/dashboard/program', 'Program Kerja', BookOpen],
  ['/dashboard/potensi', 'Potensi Desa', Leaf],
  ['/dashboard/profil', 'Profil Desa', Map],
];

export default function Sidebar() {
  const navigate = useNavigate();
  const linkClass = ({ isActive }) =>
    `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition lg:gap-3 ${isActive ? 'bg-village-100 text-village-700 dark:bg-village-900 dark:text-village-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r lg:px-4 lg:py-5">
      <div className="mb-3 flex items-center justify-between gap-3 lg:mb-6 lg:block">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-village-600 font-black text-white">KD</span>
          <div className="min-w-0">
            <p className="truncate font-black text-slate-950 dark:text-white">Admin Desa Sukamaju</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">Pengelola website</p>
          </div>
        </div>
        <button type="button" onClick={handleLogout} className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-200 lg:hidden" aria-label="Logout">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
      <div className="-mx-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
        <nav className="flex min-w-max gap-2 lg:grid lg:min-w-0" aria-label="Navigasi admin">
          {menu.map(([to, label, Icon]) => (
            <NavLink key={to} to={to} end={to === '/dashboard'} className={linkClass}>
              <Icon className="h-4 w-4 shrink-0" /> <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <button type="button" onClick={handleLogout} className="mt-6 hidden w-full items-center gap-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-200 lg:flex">
        <LogOut className="h-4 w-4" /> Logout
      </button>
    </aside>
  );
}
