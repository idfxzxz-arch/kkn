import { readCollection } from '../utils/storage';

export default function Potentials() {
  const potentials = readCollection('potentials');

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Potensi Desa</p>
      <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">UMKM, produk lokal, wisata, dan pertanian.</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {potentials.map((item) => (
          <article key={item.id} className="overflow-hidden rounded-lg bg-white shadow-sm dark:bg-slate-900">
            <img src={item.image} alt={item.title} className="h-52 w-full object-cover" />
            <div className="p-5">
              <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-100">{item.category}</span>
              <h2 className="mt-4 text-xl font-black text-slate-950 dark:text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
