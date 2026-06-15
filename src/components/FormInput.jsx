export default function FormInput({ label, as = 'input', ...props }) {
  const Component = as;
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      <Component
        className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-village-500 focus:ring-4 focus:ring-village-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:ring-village-900/40"
        {...props}
      />
    </label>
  );
}
