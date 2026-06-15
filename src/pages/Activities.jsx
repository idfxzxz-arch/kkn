import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import ActivityCard from '../components/ActivityCard';
import { readCollection } from '../utils/storage';

export default function Activities() {
  const activities = readCollection('activities');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('semua');
  const categories = ['semua', ...new Set(activities.map((item) => item.category))];
  const filtered = useMemo(() => activities.filter((item) => {
    const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase()) || item.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === 'semua' || item.category === category;
    return matchesQuery && matchesCategory;
  }), [activities, query, category]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Berita/Kegiatan</p>
      <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Catatan kegiatan KKN di desa.</h1>
      <div className="mt-8 grid gap-3 md:grid-cols-[1fr_220px]">
        <label className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari kegiatan..." className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm dark:border-slate-700 dark:bg-slate-900" />
        </label>
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold capitalize dark:border-slate-700 dark:bg-slate-900">
          {categories.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{filtered.map((activity) => <ActivityCard key={activity.id} activity={activity} />)}</div>
    </section>
  );
}
