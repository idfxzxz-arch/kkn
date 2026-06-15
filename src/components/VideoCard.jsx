import { PlayCircle } from 'lucide-react';

export default function VideoCard({ video, onPreview }) {
  return (
    <button type="button" onClick={() => onPreview(video)} className="overflow-hidden rounded-lg border border-slate-100 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="relative">
        <img
          src={video.thumbnail || 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1000&q=80'}
          alt={video.title}
          className="h-52 w-full object-cover"
        />
        <span className="absolute inset-0 grid place-items-center bg-slate-950/25">
          <PlayCircle className="h-14 w-14 text-white drop-shadow" />
        </span>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase text-blue-600 dark:text-blue-300">{video.category}</p>
        <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">{video.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{video.description}</p>
      </div>
    </button>
  );
}
