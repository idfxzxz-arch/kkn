export default function StatCard({ label, value, note, icon: Icon }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">{value}</p>
          {note && <p className="mt-1 text-xs uppercase tracking-wide text-village-600 dark:text-village-100">{note}</p>}
        </div>
        {Icon && <Icon className="h-9 w-9 text-village-600" />}
      </div>
    </div>
  );
}
