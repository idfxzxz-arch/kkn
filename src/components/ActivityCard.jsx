import { CalendarDays } from 'lucide-react';

export default function ActivityCard({ activity }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900">
      <img src={activity.image} alt={activity.title} className="h-48 w-full object-cover" />
      <div className="p-5">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700 dark:bg-blue-900/50 dark:text-blue-200">{activity.category}</span>
        <h3 className="mt-4 text-lg font-bold text-slate-950 dark:text-white">{activity.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{activity.description}</p>
        <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <CalendarDays className="h-4 w-4" />
          <span>{activity.date}</span>
        </div>
      </div>
    </article>
  );
}
