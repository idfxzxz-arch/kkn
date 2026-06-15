import EmptyState from './EmptyState';

export default function DataTable({ columns, rows, onEdit, onDelete, showActions = true }) {
  if (!rows.length) return <EmptyState />;

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
        <thead className="bg-slate-50 dark:bg-slate-950">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-left font-bold text-slate-700 dark:text-slate-200">{column.label}</th>
            ))}
            {showActions && <th className="px-4 py-3 text-right font-bold text-slate-700 dark:text-slate-200">Aksi</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} className="max-w-xs px-4 py-3 text-slate-600 dark:text-slate-300">
                  <span className="line-clamp-2">{row[column.key]}</span>
                </td>
              ))}
              {showActions && (
                <td className="px-4 py-3 text-right">
                  <button type="button" onClick={() => onEdit(row)} className="mr-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700">Edit</button>
                  <button type="button" onClick={() => onDelete(row.id)} className="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700">Hapus</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
