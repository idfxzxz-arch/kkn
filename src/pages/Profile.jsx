import { Building2, MapPin } from 'lucide-react';
import { readCollection } from '../utils/storage';

export default function Profile() {
  const profile = readCollection('profile');

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Profil Desa</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">{profile.name}</h1>
        <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">{profile.history}</p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Visi</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{profile.vision}</p>
          <h2 className="mt-6 text-xl font-black text-slate-950 dark:text-white">Misi</h2>
          <ul className="mt-3 space-y-3 text-slate-600 dark:text-slate-300">
            {profile.missions.map((mission) => <li key={mission}>• {mission}</li>)}
          </ul>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white"><MapPin className="h-5 w-5 text-village-600" /> Letak Geografis</h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{profile.geography}</p>
          <div className="mt-5 grid min-h-56 place-items-center rounded-lg bg-slate-100 text-center text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">Peta lokasi desa dummy</div>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="text-xl font-black text-slate-950 dark:text-white">Fasilitas Desa</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.facilities.map((facility) => <span key={facility} className="rounded-full bg-village-100 px-3 py-1 text-sm font-semibold text-village-700 dark:bg-village-900 dark:text-village-100">{facility}</span>)}
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white"><Building2 className="h-5 w-5 text-village-600" /> Struktur Perangkat Desa</h2>
          <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
            {profile.officials.map((official) => (
              <div key={official.name} className="flex justify-between gap-4 py-3 text-sm">
                <span className="font-bold text-slate-800 dark:text-slate-100">{official.name}</span>
                <span className="text-slate-500 dark:text-slate-400">{official.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
