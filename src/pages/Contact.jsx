import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import FormInput from '../components/FormInput';
import { villageProfile } from '../data/dummyData';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Kontak</p>
      <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Hubungi desa dan tim KKN.</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <p className="flex gap-3 text-slate-600 dark:text-slate-300"><MapPin className="h-5 w-5 text-village-600" /> {villageProfile.address}</p>
          <p className="flex gap-3 text-slate-600 dark:text-slate-300"><Phone className="h-5 w-5 text-village-600" /> {villageProfile.phone}</p>
          <p className="flex gap-3 text-slate-600 dark:text-slate-300"><Mail className="h-5 w-5 text-village-600" /> {villageProfile.email}</p>
          <div className="grid min-h-64 place-items-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">Peta lokasi dummy</div>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSent(true); event.currentTarget.reset(); }} className="rounded-lg bg-white p-6 shadow-sm dark:bg-slate-900">
          <div className="grid gap-4">
            <FormInput label="Nama" required />
            <FormInput label="Email" type="email" required />
            <FormInput label="Pesan" as="textarea" rows="5" required />
            {sent && <p className="rounded-lg bg-village-100 px-4 py-3 text-sm font-semibold text-village-700 dark:bg-village-900 dark:text-village-100">Pesan dummy berhasil dikirim.</p>}
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white hover:bg-village-700">
              Kirim Pesan <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
