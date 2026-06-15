import { AtSign } from 'lucide-react';

export default function MemberCard({ member }) {
  return (
    <article className="rounded-lg border border-slate-100 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <img src={member.photo} alt={member.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
      <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">{member.name}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">{member.nim}</p>
      <p className="mt-2 text-sm font-semibold text-village-700 dark:text-village-100">{member.role}</p>
      <p className="text-sm text-slate-600 dark:text-slate-300">{member.study}</p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <AtSign className="h-4 w-4" />
        {member.social}
      </div>
    </article>
  );
}
