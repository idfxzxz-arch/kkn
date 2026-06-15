const toneMap = {
  selesai: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200',
  berjalan: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200',
  'belum berjalan': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200',
};

export default function BadgeStatus({ children, tone }) {
  const key = tone || String(children).toLowerCase();
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneMap[key] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'}`}>
      {children}
    </span>
  );
}
