import { Outlet } from 'react-router-dom';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function MainLayout({ darkMode, onToggleDark }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar darkMode={darkMode} onToggleDark={onToggleDark} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
