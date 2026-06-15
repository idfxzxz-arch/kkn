import { CalendarDays } from 'lucide-react';
import BadgeStatus from './BadgeStatus';

export default function ProgramCard({ program }) {
  return (
    <article className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center gap-2">
        <BadgeStatus>{program.status}</BadgeStatus>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300">{program.category}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">{program.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{program.description}</p>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <CalendarDays className="h-4 w-4" />
        <span>{program.date} • {program.timeline}</span>
      </div>
    </article>
  );
}
