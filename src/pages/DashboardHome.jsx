import { Camera, ClipboardList, FileText, Leaf, Video } from 'lucide-react';
import { useState } from 'react';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import StatCard from '../components/StatCard';
import VideoCard from '../components/VideoCard';
import { readCollection } from '../utils/storage';

export default function DashboardHome() {
  const [previewVideo, setPreviewVideo] = useState(null);
  const activities = readCollection('activities');
  const photos = readCollection('photos');
  const videos = readCollection('videos');
  const programs = readCollection('programs');
  const potentials = readCollection('potentials');
  const stats = [
    { label: 'Kegiatan', value: activities.length, note: 'data', icon: FileText },
    { label: 'Foto', value: photos.length, note: 'data', icon: Camera },
    { label: 'Video', value: videos.length, note: 'data', icon: Video },
    { label: 'Program', value: programs.length, note: 'data', icon: ClipboardList },
    { label: 'Potensi', value: potentials.length, note: 'data', icon: Leaf },
  ];

  return (
    <div>
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Dashboard</p>
      <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">Ringkasan Website Desa Sukamaju</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:gap-4 xl:grid-cols-5">
        {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
      </div>
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-black text-slate-950 dark:text-white sm:text-xl">Data Kegiatan Terbaru</h2>
        <DataTable columns={[{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'date', label: 'Tanggal' }]} rows={activities.slice(0, 5)} showActions={false} />
      </div>
      <div className="mt-8">
        <h2 className="mb-4 text-lg font-black text-slate-950 dark:text-white sm:text-xl">Video Dokumentasi Terbaru</h2>
        <div className="grid gap-5 xl:grid-cols-2">
          {videos.slice(0, 2).map((video) => <VideoCard key={video.id} video={video} onPreview={setPreviewVideo} />)}
        </div>
      </div>
      <Modal open={Boolean(previewVideo)} title={previewVideo?.title} onClose={() => setPreviewVideo(null)}>
        <iframe src={previewVideo?.url} title={previewVideo?.title} className="aspect-video w-full rounded-lg" allowFullScreen />
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{previewVideo?.description}</p>
      </Modal>
    </div>
  );
}
