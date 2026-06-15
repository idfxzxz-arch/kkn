import { useState } from 'react';
import FormInput from '../components/FormInput';
import { readCollection, saveCollection } from '../utils/storage';

export default function DashboardProfile() {
  const [profile, setProfile] = useState(() => readCollection('profile'));
  const [toast, setToast] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    saveCollection('profile', profile);
    setToast('Profil desa berhasil diperbarui.');
  };

  return (
    <div>
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Dashboard</p>
      <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">Kelola Profil Desa</h1>
      {toast && <div className="mt-5 rounded-lg bg-village-100 px-4 py-3 text-sm font-semibold text-village-700 dark:bg-village-900 dark:text-village-100">{toast}</div>}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 rounded-lg bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
        <FormInput label="Nama Desa" value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })} required />
        <FormInput label="Tagline" value={profile.tagline} onChange={(event) => setProfile({ ...profile, tagline: event.target.value })} required />
        <FormInput label="Sejarah Desa" as="textarea" rows="4" value={profile.history} onChange={(event) => setProfile({ ...profile, history: event.target.value })} required />
        <FormInput label="Visi" value={profile.vision} onChange={(event) => setProfile({ ...profile, vision: event.target.value })} required />
        <FormInput label="Letak Geografis" as="textarea" rows="3" value={profile.geography} onChange={(event) => setProfile({ ...profile, geography: event.target.value })} required />
        <FormInput label="Alamat" value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} required />
        <button type="submit" className="rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white hover:bg-village-700">Simpan Profil</button>
      </form>
    </div>
  );
}
