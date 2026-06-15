export const villageProfile = {
  name: 'Desa Sukamaju',
  tagline: 'Desa kolaboratif, mandiri, dan tumbuh bersama inovasi mahasiswa KKN.',
  history:
    'Desa Sukamaju tumbuh sebagai kawasan agraris yang kuat dengan budaya gotong royong. Kehadiran mahasiswa KKN membantu memperkuat dokumentasi, literasi digital, dan promosi potensi lokal desa.',
  vision: 'Menjadi desa hijau, produktif, berdaya saing, dan ramah teknologi.',
  missions: [
    'Meningkatkan kualitas pelayanan dan keterbukaan informasi desa.',
    'Mengembangkan potensi UMKM, pertanian, wisata, dan ekonomi kreatif.',
    'Mendorong pendidikan, kesehatan, dan lingkungan yang berkelanjutan.',
  ],
  geography:
    'Berada di wilayah perbukitan rendah dengan lahan persawahan, kebun produktif, serta akses jalan penghubung antar-kecamatan.',
  facilities: ['Balai desa', 'Posyandu', 'Masjid', 'SD negeri', 'Lapangan olahraga', 'Perpustakaan mini'],
  officials: [
    { name: 'Bapak Surya Pratama', role: 'Kepala Desa' },
    { name: 'Ibu Rini Astuti', role: 'Sekretaris Desa' },
    { name: 'Bapak Damar Wijaya', role: 'Kaur Perencanaan' },
    { name: 'Ibu Melati Sari', role: 'Ketua PKK' },
  ],
  address: 'Jl. Raya Mandiri No. 12, Kecamatan Sejahtera, Kabupaten Harmoni',
  phone: '0812-3456-7890',
  email: 'desasukamaju@mail.com',
};

export const villageStats = [
  { label: 'Penduduk', value: '3.248', note: 'jiwa' },
  { label: 'Kepala Keluarga', value: '914', note: 'KK' },
  { label: 'UMKM Aktif', value: '38', note: 'unit' },
  { label: 'Program KKN', value: '15', note: 'program' },
];

export const programs = [
  {
    id: 'program-1',
    title: 'Kelas Literasi Digital Warga',
    category: 'teknologi',
    status: 'berjalan',
    date: '2026-07-02',
    timeline: 'Minggu 1-4',
    description: 'Pelatihan penggunaan aplikasi produktivitas, pemasaran digital, dan keamanan akun untuk perangkat desa dan pelaku UMKM.',
  },
  {
    id: 'program-2',
    title: 'Bank Sampah dan Kompos Rumah Tangga',
    category: 'lingkungan',
    status: 'selesai',
    date: '2026-07-10',
    timeline: 'Minggu 2',
    description: 'Pendampingan pemilahan sampah, pencatatan bank sampah, dan produksi kompos sederhana untuk warga dusun.',
  },
  {
    id: 'program-3',
    title: 'Bimbingan Belajar Anak Sekolah',
    category: 'pendidikan',
    status: 'berjalan',
    date: '2026-07-15',
    timeline: 'Minggu 2-5',
    description: 'Kelas tambahan matematika, bahasa Indonesia, dan sains dasar dengan metode belajar aktif.',
  },
  {
    id: 'program-4',
    title: 'Cek Kesehatan dan Edukasi Gizi',
    category: 'kesehatan',
    status: 'belum berjalan',
    date: '2026-07-22',
    timeline: 'Minggu 4',
    description: 'Pemeriksaan tekanan darah, edukasi gizi keluarga, dan kampanye pencegahan stunting bersama kader posyandu.',
  },
];

export const activities = [
  {
    id: 'activity-1',
    title: 'Pembukaan KKN dan Musyawarah Program',
    category: 'desa',
    date: '2026-06-28',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    description: 'Tim KKN bertemu perangkat desa dan tokoh masyarakat untuk menyepakati prioritas program kerja.',
  },
  {
    id: 'activity-2',
    title: 'Pelatihan Foto Produk UMKM',
    category: 'ekonomi',
    date: '2026-07-05',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80',
    description: 'Pelaku UMKM belajar membuat foto produk sederhana menggunakan ponsel dan pencahayaan alami.',
  },
  {
    id: 'activity-3',
    title: 'Kerja Bakti Bersih Sungai',
    category: 'lingkungan',
    date: '2026-07-12',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80',
    description: 'Mahasiswa dan warga membersihkan aliran sungai kecil sekaligus memasang papan imbauan kebersihan.',
  },
];

export const photos = [
  {
    id: 'photo-1',
    title: 'Diskusi Bersama Perangkat Desa',
    category: 'kegiatan',
    url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80',
    description: 'Koordinasi awal penyusunan program prioritas desa.',
  },
  {
    id: 'photo-2',
    title: 'Produk Keripik Singkong',
    category: 'umkm',
    url: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=1000&q=80',
    description: 'Dokumentasi produk lokal untuk katalog digital.',
  },
  {
    id: 'photo-3',
    title: 'Kelas Belajar Anak',
    category: 'pendidikan',
    url: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1000&q=80',
    description: 'Suasana bimbingan belajar sore hari.',
  },
];

export const videos = [
  {
    id: 'video-1',
    title: 'Profil Singkat Desa',
    category: 'profil',
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
    description: 'Video dummy untuk simulasi dokumentasi profil desa.',
  },
  {
    id: 'video-2',
    title: 'Dokumentasi Program Lingkungan',
    category: 'lingkungan',
    url: 'https://www.youtube.com/embed/tgbNymZ7vqY',
    thumbnail: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80',
    description: 'Cuplikan kegiatan kebersihan dan edukasi lingkungan.',
  },
  {
    id: 'video-3',
    title: 'Liputan Pelatihan UMKM',
    category: 'ekonomi',
    url: 'https://www.youtube.com/embed/ysz5S6PUM-U',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80',
    description: 'Contoh video dokumentasi pelatihan pemasaran dan foto produk UMKM desa.',
  },
];

export const members = [
  { id: 'member-1', name: 'Aulia Rahman', nim: '220101001', study: 'Sistem Informasi', role: 'Koordinator Desa', social: '@auliarkkn', photo: 'https://i.pravatar.cc/240?img=12' },
  { id: 'member-2', name: 'Nadya Putri', nim: '220202014', study: 'Kesehatan Masyarakat', role: 'Divisi Kesehatan', social: '@nadyakkn', photo: 'https://i.pravatar.cc/240?img=47' },
  { id: 'member-3', name: 'Bagas Wiratama', nim: '220303027', study: 'Teknik Informatika', role: 'Divisi Teknologi', social: '@bagaswira', photo: 'https://i.pravatar.cc/240?img=33' },
  { id: 'member-4', name: 'Salsa Amalia', nim: '220404032', study: 'Manajemen', role: 'Divisi Ekonomi', social: '@salsakkn', photo: 'https://i.pravatar.cc/240?img=44' },
  { id: 'member-5', name: 'Reza Prakoso', nim: '220505041', study: 'Agroteknologi', role: 'Divisi Lingkungan', social: '@rezakkn', photo: 'https://i.pravatar.cc/240?img=15' },
  { id: 'member-6', name: 'Intan Maharani', nim: '220606052', study: 'Pendidikan Bahasa', role: 'Divisi Pendidikan', social: '@intankkn', photo: 'https://i.pravatar.cc/240?img=49' },
];

export const potentials = [
  {
    id: 'potential-1',
    title: 'Keripik Singkong Bu Lestari',
    category: 'UMKM',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=1000&q=80',
    description: 'Produk camilan lokal berbahan singkong pilihan dengan varian rasa pedas, balado, dan original.',
  },
  {
    id: 'potential-2',
    title: 'Kebun Edukasi Sayur Organik',
    category: 'Pertanian',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80',
    description: 'Lahan sayur organik warga yang dikembangkan sebagai tempat belajar pertanian ramah lingkungan.',
  },
  {
    id: 'potential-3',
    title: 'Embung Panorama Hijau',
    category: 'Wisata',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
    description: 'Titik wisata lokal untuk menikmati matahari sore, area memancing, dan kegiatan keluarga.',
  },
];
