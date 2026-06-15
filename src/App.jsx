import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import MainLayout from './layouts/MainLayout';
import Activities from './pages/Activities';
import Contact from './pages/Contact';
import DashboardCrud from './pages/DashboardCrud';
import DashboardHome from './pages/DashboardHome';
import DashboardProfile from './pages/DashboardProfile';
import Gallery from './pages/Gallery';
import Home from './pages/Home';
import Login from './pages/Login';
import Members from './pages/Members';
import NotFound from './pages/NotFound';
import Potentials from './pages/Potentials';
import Profile from './pages/Profile';
import Programs from './pages/Programs';

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('kkn-theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('kkn-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout darkMode={darkMode} onToggleDark={() => setDarkMode((value) => !value)} />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Profile />} />
          <Route path="potensi" element={<Potentials />} />
          <Route path="program" element={<Programs />} />
          <Route path="berita" element={<Activities />} />
          <Route path="galeri" element={<Gallery />} />
          <Route path="anggota" element={<Members />} />
          <Route path="kontak" element={<Contact />} />
          <Route path="login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="kegiatan" element={<DashboardCrud type="activities" />} />
            <Route path="foto" element={<DashboardCrud type="photos" />} />
            <Route path="video" element={<DashboardCrud type="videos" />} />
            <Route path="program" element={<DashboardCrud type="programs" />} />
            <Route path="potensi" element={<DashboardCrud type="potentials" />} />
            <Route path="profil" element={<DashboardProfile />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
