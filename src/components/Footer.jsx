import { Mail, MapPin, Phone } from 'lucide-react';
import { villageProfile } from '../data/dummyData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-950 text-white dark:border-slate-800">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-3 lg:px-8">
        <div>
          <h2 className="text-lg font-black">Website Desa Sukamaju</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">Platform informasi desa dan dokumentasi program kerja mahasiswa KKN.</p>
        </div>
        <div>
          <h3 className="font-bold">Kontak Desa</h3>
          <div className="mt-3 space-y-3 text-sm text-slate-300">
            <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0" /> {villageProfile.address}</p>
            <p className="flex gap-2"><Phone className="h-4 w-4" /> {villageProfile.phone}</p>
            <p className="flex gap-2"><Mail className="h-4 w-4" /> {villageProfile.email}</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold">Akun Anggota</h3>
          <p className="mt-3 text-sm text-slate-300">email: anggota@kkn.com</p>
          <p className="text-sm text-slate-300">password: kkn123</p>
        </div>
      </div>
    </footer>
  );
}
