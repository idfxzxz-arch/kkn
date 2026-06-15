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
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-bold ${isActive ? 'bg-village-100 text-village-700 dark:bg-village-900 dark:text-village-100' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-full border-b border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-village-600 font-black text-white">KD</span>
        <div>
          <p className="font-black text-slate-950 dark:text-white">Admin Desa Sukamaju</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Pengelola website</p>
        </div>
      </div>
      <div className="grid gap-2">
        {menu.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end={to === '/dashboard'} className={linkClass}>
            <Icon className="h-4 w-4" /> {label}
          </NavLink>
        ))}
      </div>
      <button type="button" onClick={handleLogout} className="mt-6 flex w-full items-center gap-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-200">
        <LogOut className="h-4 w-4" /> Logout
      </button>
    </aside>
  );
}
