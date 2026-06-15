import { Link } from 'react-router-dom';
import { Camera, ClipboardList, Store, Users } from 'lucide-react';
import { useState } from 'react';
import ActivityCard from '../components/ActivityCard';
import HeroSection from '../components/HeroSection';
import Modal from '../components/Modal';
import ProgramCard from '../components/ProgramCard';
import StatCard from '../components/StatCard';
import VideoCard from '../components/VideoCard';
import { readCollection } from '../utils/storage';
import { villageProfile, villageStats } from '../data/dummyData';

export default function Home() {
  const [previewVideo, setPreviewVideo] = useState(null);
  const programs = readCollection('programs').slice(0, 3);
  const activities = readCollection('activities').slice(0, 3);
  const videos = readCollection('videos').slice(0, 2);
  const icons = [Users, Store, Camera, ClipboardList];

  return (
    <>
      <HeroSection profile={villageProfile} />
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {villageStats.map((stat, index) => <StatCard key={stat.label} {...stat} icon={icons[index]} />)}
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Ringkasan Profil</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Desa aktif dengan potensi lokal yang terus dikembangkan.</h2>
            <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{villageProfile.history}</p>
            <Link to="/profil" className="mt-6 inline-flex rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white hover:bg-village-700">Lihat Profil Desa</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-blue-50 p-5 dark:bg-blue-950/40">
              <h3 className="font-bold text-blue-900 dark:text-blue-100">Informasi Terbuka</h3>
              <p className="mt-2 text-sm leading-6 text-blue-800 dark:text-blue-200">Profil, kegiatan, dan dokumentasi desa tersaji rapi untuk warga dan pengunjung.</p>
            </div>
            <div className="rounded-lg bg-yellow-50 p-5 dark:bg-yellow-950/40">
              <h3 className="font-bold text-yellow-900 dark:text-yellow-100">Catatan KKN</h3>
              <p className="mt-2 text-sm leading-6 text-yellow-800 dark:text-yellow-200">Setiap program kerja dicatat dengan status, timeline, dan dokumentasi pendukung.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-12 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Program Kerja</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Preview Program KKN</h2>
            </div>
            <Link to="/program" className="text-sm font-bold text-village-600 dark:text-village-100">Lihat semua</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">{programs.map((program) => <ProgramCard key={program.id} program={program} />)}</div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Dokumentasi</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Preview Galeri Kegiatan</h2>
          </div>
          <Link to="/galeri" className="text-sm font-bold text-village-600 dark:text-village-100">Buka galeri</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">{activities.map((activity) => <ActivityCard key={activity.id} activity={activity} />)}</div>
      </section>
      <section className="bg-white py-12 dark:bg-slate-900">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Video Dokumentasi</p>
              <h2 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">Contoh video kegiatan desa dan KKN</h2>
            </div>
            <Link to="/galeri" className="text-sm font-bold text-village-600 dark:text-village-100">Lihat semua video</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {videos.map((video) => <VideoCard key={video.id} video={video} onPreview={setPreviewVideo} />)}
          </div>
        </div>
      </section>
      <Modal open={Boolean(previewVideo)} title={previewVideo?.title} onClose={() => setPreviewVideo(null)}>
        <iframe src={previewVideo?.url} title={previewVideo?.title} className="aspect-video w-full rounded-lg" allowFullScreen />
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{previewVideo?.description}</p>
      </Modal>
    </>
  );
}
