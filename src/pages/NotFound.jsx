import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-2xl place-items-center px-4 py-12 text-center">
      <div>
        <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">404 Not Found</p>
        <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Halaman tidak ditemukan.</h1>
        <Link to="/" className="mt-6 inline-flex rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white">Kembali ke Beranda</Link>
      </div>
    </section>
  );
}
