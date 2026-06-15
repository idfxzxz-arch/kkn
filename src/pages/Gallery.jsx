import { useState } from 'react';
import GalleryCard from '../components/GalleryCard';
import Modal from '../components/Modal';
import VideoCard from '../components/VideoCard';
import { readCollection } from '../utils/storage';

export default function Gallery() {
  const [filter, setFilter] = useState('semua');
  const [preview, setPreview] = useState(null);
  const photos = readCollection('photos');
  const videos = readCollection('videos');

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Galeri</p>
          <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Foto dan video dokumentasi.</h1>
        </div>
        <div className="flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          {['semua', 'foto', 'video'].map((item) => (
            <button key={item} type="button" onClick={() => setFilter(item)} className={`rounded-lg px-4 py-2 text-sm font-bold capitalize ${filter === item ? 'bg-white text-village-700 shadow dark:bg-slate-950 dark:text-village-100' : 'text-slate-500 dark:text-slate-300'}`}>{item}</button>
          ))}
        </div>
      </div>
      {(filter === 'semua' || filter === 'foto') && <div className="mt-8 grid gap-5 md:grid-cols-3">{photos.map((photo) => <GalleryCard key={photo.id} item={photo} onPreview={(item) => setPreview({ type: 'photo', ...item })} />)}</div>}
      {(filter === 'semua' || filter === 'video') && <div className="mt-8 grid gap-5 md:grid-cols-2">{videos.map((video) => <VideoCard key={video.id} video={video} onPreview={(item) => setPreview({ type: 'video', ...item })} />)}</div>}
      <Modal open={Boolean(preview)} title={preview?.title} onClose={() => setPreview(null)}>
        {preview?.type === 'video' ? <iframe src={preview.url} title={preview.title} className="aspect-video w-full rounded-lg" allowFullScreen /> : <img src={preview?.url} alt={preview?.title} className="max-h-[70vh] w-full rounded-lg object-contain" />}
        <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{preview?.description}</p>
      </Modal>
    </section>
  );
}
