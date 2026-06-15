import MemberCard from '../components/MemberCard';
import { members } from '../data/dummyData';

export default function Members() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Anggota KKN</p>
      <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Tim mahasiswa pengembang program desa.</h1>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{members.map((member) => <MemberCard key={member.id} member={member} />)}</div>
    </section>
  );
}
