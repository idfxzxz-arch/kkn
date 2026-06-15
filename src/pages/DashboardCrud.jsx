import { Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import DataTable from '../components/DataTable';
import FormInput from '../components/FormInput';
import Modal from '../components/Modal';
import { makeId, readCollection, saveCollection } from '../utils/storage';

const config = {
  activities: {
    title: 'Kelola Kegiatan',
    prefix: 'activity',
    columns: [{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'date', label: 'Tanggal' }],
    fields: [
      ['title', 'Judul'],
      ['category', 'Kategori'],
      ['date', 'Tanggal', 'date'],
      ['image', 'URL Gambar'],
      ['description', 'Deskripsi', 'textarea'],
    ],
  },
  photos: {
    title: 'Kelola Galeri Foto',
    prefix: 'photo',
    columns: [{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'url', label: 'URL' }],
    fields: [
      ['title', 'Judul'],
      ['category', 'Kategori'],
      ['url', 'URL Foto'],
      ['description', 'Deskripsi', 'textarea'],
    ],
  },
  videos: {
    title: 'Kelola Video Dokumentasi',
    prefix: 'video',
    columns: [{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'url', label: 'URL Embed' }],
    fields: [
      ['title', 'Judul'],
      ['category', 'Kategori'],
      ['url', 'URL Video Embed'],
      ['thumbnail', 'URL Thumbnail Video'],
      ['description', 'Deskripsi', 'textarea'],
    ],
  },
  programs: {
    title: 'Kelola Program Kerja',
    prefix: 'program',
    columns: [{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'status', label: 'Status' }],
    fields: [
      ['title', 'Judul'],
      ['category', 'Kategori'],
      ['status', 'Status'],
      ['date', 'Tanggal', 'date'],
      ['timeline', 'Timeline'],
      ['description', 'Deskripsi', 'textarea'],
    ],
  },
  potentials: {
    title: 'Kelola Potensi Desa',
    prefix: 'potential',
    columns: [{ key: 'title', label: 'Judul' }, { key: 'category', label: 'Kategori' }, { key: 'description', label: 'Deskripsi' }],
    fields: [
      ['title', 'Judul'],
      ['category', 'Kategori'],
      ['image', 'URL Gambar'],
      ['description', 'Deskripsi', 'textarea'],
    ],
  },
};

export default function DashboardCrud({ type }) {
  const meta = config[type];
  const [rows, setRows] = useState(() => readCollection(type));
  const [editing, setEditing] = useState(undefined);
  const [toast, setToast] = useState('');
  const [error, setError] = useState('');
  const emptyForm = useMemo(() => Object.fromEntries(meta.fields.map(([key]) => [key, ''])), [meta.fields]);
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setForm(emptyForm);
    setEditing(null);
    setError('');
  };

  const openEdit = (row) => {
    setForm({ ...emptyForm, ...row });
    setEditing(row);
    setError('');
  };

  const closeModal = () => {
    setEditing(undefined);
    setError('');
  };

  const handleDelete = (id) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    const next = rows.filter((row) => row.id !== id);
    setRows(next);
    saveCollection(type, next);
    setToast('Data berhasil dihapus.');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const hasEmpty = meta.fields.some(([key]) => !String(form[key] || '').trim());
    if (hasEmpty) {
      setError('Semua input wajib diisi.');
      return;
    }
    const nextItem = { ...form, id: editing?.id || makeId(meta.prefix) };
    const next = editing ? rows.map((row) => row.id === editing.id ? nextItem : row) : [nextItem, ...rows];
    setRows(next);
    saveCollection(type, next);
    setToast(editing ? 'Data berhasil diperbarui.' : 'Data berhasil ditambahkan.');
    closeModal();
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase text-village-600 dark:text-village-100">Dashboard</p>
          <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white sm:text-3xl">{meta.title}</h1>
        </div>
        <button type="button" onClick={openCreate} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-village-600 px-4 py-3 text-sm font-bold text-white hover:bg-village-700 sm:w-auto">
          <Plus className="h-4 w-4" /> Tambah Data
        </button>
      </div>
      {toast && <div className="mt-5 rounded-lg bg-village-100 px-4 py-3 text-sm font-semibold text-village-700 dark:bg-village-900 dark:text-village-100">{toast}</div>}
      <div className="mt-6">
        <DataTable columns={meta.columns} rows={rows} onEdit={openEdit} onDelete={handleDelete} />
      </div>
      <Modal open={editing !== undefined} title={editing ? 'Edit Data' : 'Tambah Data'} onClose={closeModal}>
        <form onSubmit={handleSubmit} className="grid gap-4">
          {meta.fields.map(([key, label, kind]) => (
            <FormInput
              key={key}
              label={label}
              type={kind === 'date' ? 'date' : 'text'}
              as={kind === 'textarea' ? 'textarea' : 'input'}
              rows={kind === 'textarea' ? 4 : undefined}
              value={form[key] || ''}
              onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
            />
          ))}
          {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
          <button type="submit" className="rounded-lg bg-village-600 px-5 py-3 text-sm font-bold text-white hover:bg-village-700">Simpan</button>
        </form>
      </Modal>
    </div>
  );
}
