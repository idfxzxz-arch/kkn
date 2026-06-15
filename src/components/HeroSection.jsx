import { ArrowRight, Images, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection({ profile }) {
  return (
    <section className="relative overflow-hidden bg-village-900 text-white">
      <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80" alt="Lanskap desa" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-village-900 via-village-900/85 to-slate-950/30" />
      <div className="relative mx-auto grid min-h-[560px] max-w-7xl content-center gap-8 px-4 py-16 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Leaf className="h-4 w-4" /> Platform Informasi Desa
          </span>
          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-village-50">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/profil" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-village-700 hover:bg-village-50">
              Profil Desa <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/galeri" className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-5 py-3 text-sm font-bold text-white hover:bg-white/10">
              Galeri Kegiatan <Images className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
