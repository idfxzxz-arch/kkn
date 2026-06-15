import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import { login } from '../utils/auth';

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (login(form.get('email'), form.get('password'))) {
      navigate('/dashboard');
      return;
    }
    setError('Email atau password tidak sesuai.');
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-160px)] max-w-md place-items-center px-4 py-12">
      <form onSubmit={handleSubmit} className="w-full rounded-lg bg-white p-6 shadow-soft dark:bg-slate-900">
        <h1 className="text-2xl font-black text-slate-950 dark:text-white">Login Admin Desa</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Gunakan akun dummy pengelola untuk masuk dashboard.</p>
        <div className="mt-6 grid gap-4">
          <FormInput label="Email" name="email" type="email" placeholder="anggota@kkn.com" required />
          <FormInput label="Password" name="password" type="password" placeholder="kkn123" required />
          {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
          <button type="submit" className="rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white hover:bg-village-700">Masuk Dashboard</button>
        </div>
      </form>
    </section>
  );
}
