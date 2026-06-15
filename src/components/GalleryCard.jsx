import { Eye } from 'lucide-react';

export default function GalleryCard({ item, onPreview }) {
  return (
    <button type="button" onClick={() => onPreview(item)} className="group overflow-hidden rounded-lg border border-slate-100 bg-white text-left shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="relative">
        <img src={item.url} alt={item.title} className="h-52 w-full object-cover transition group-hover:scale-105" />
        <span className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow dark:bg-slate-900/90 dark:text-white">
          <Eye className="h-4 w-4" />
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase text-village-600 dark:text-village-100">{item.category}</p>
        <h3 className="mt-1 font-bold text-slate-950 dark:text-white">{item.title}</h3>
      </div>
    </button>
  );
}
