import { useMemo, useState } from 'react';
import ProgramCard from '../components/ProgramCard';
import { readCollection } from '../utils/storage';

export default function Programs() {
  const [status, setStatus] = useState('semua');
  const programs = readCollection('programs');
  const filtered = useMemo(() => status === 'semua' ? programs : programs.filter((program) => program.status === status), [programs, status]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Program Kerja KKN</p>
          <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Timeline dan status program kerja.</h1>
        </div>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold dark:border-slate-700 dark:bg-slate-900">
          <option value="semua">Semua status</option>
          <option value="belum berjalan">Belum berjalan</option>
          <option value="berjalan">Berjalan</option>
          <option value="selesai">Selesai</option>
        </select>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((program) => <ProgramCard key={program.id} program={program} />)}</div>
    </section>
  );
}
