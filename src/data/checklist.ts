import type { ChecklistCategoryId, ChecklistItem } from '../types/navora';

export interface ChecklistCategoryMeta {
  id: ChecklistCategoryId;
  title: string;
  subtitle: string;
  keyRule: string;
}

export const CHECKLIST_CATEGORIES: ChecklistCategoryMeta[] = [
  {
    id: 'documents',
    title: '01. Dokumen Penting',
    subtitle: 'Kelengkapan identitas & izin masuk negara tujuan',
    keyRule: 'Masa berlaku paspor wajib minimal 6 bulan dari tanggal kepulangan.',
  },
  {
    id: 'cabin',
    title: '02. Aturan Bagasi Kabin & Cairan',
    subtitle: 'Standar keamanan penerbangan internasional (LAGs & Baterai)',
    keyRule: 'Cairan maks. 100 ml per wadah; powerbank wajib masuk kabin (maks. 20.000 mAh).',
  },
  {
    id: 'health',
    title: '03. Perlengkapan & Kesehatan',
    subtitle: 'Kenyamanan selama penerbangan dan adaptasi cuaca lokal',
    keyRule: 'Simpan obat rutin di tas kabin bersama resep berbahasa Inggris.',
  },
  {
    id: 'airport',
    title: '04. Tata Cara & Etika di Bandara',
    subtitle: 'Alur keberangkatan agar tenang dan bebas terburu-buru',
    keyRule: 'Tiba 2 jam sebelum domestik atau 3 jam sebelum penerbangan internasional.',
  },
];

export const INITIAL_CHECKLIST_ITEMS: ChecklistItem[] = [
  // Dokumen Penting
  {
    id: 'doc-1',
    categoryId: 'documents',
    title: 'Paspor asli (masa berlaku minimal 6 bulan)',
    detail: 'Periksa halaman kosong minimal 2–3 lembar serta simpan salinan digital di perangkat offline.',
    checked: true,
  },
  {
    id: 'doc-2',
    categoryId: 'documents',
    title: 'Visa, Visa Waiver, atau e-Arrival Card negara tujuan',
    detail: 'Pastikan cetak fisik & PDF offline untuk negara seperti Jepang (Visit Japan Web), Korea (K-ETA), atau Schengen.',
    checked: false,
  },
  {
    id: 'doc-3',
    categoryId: 'documents',
    title: 'E-ticket pesawat pulang-pergi & bukti reservasi hotel',
    detail: 'Petugas imigrasi kerap meminta alamat penginapan malam pertama dan tanggal tiket kepulangan.',
    checked: true,
  },
  {
    id: 'doc-4',
    categoryId: 'documents',
    title: 'Polis asuransi perjalanan internasional',
    detail: 'Catat nomor darurat 24 jam penyedia asuransi agar mudah diakses saat kondisi mendesak.',
    checked: false,
  },

  // Aturan Bagasi Kabin & Cairan
  {
    id: 'cab-1',
    categoryId: 'cabin',
    title: 'Cairan, gel & aerosol maks. 100 ml dalam kantong bening 1 liter',
    detail: 'Skincare, parfum, dan pasta gigi di kabin wajib dalam wadah ≤ 100 ml dan disatukan dalam zip-lock transparan.',
    checked: false,
  },
  {
    id: 'cab-2',
    categoryId: 'cabin',
    title: 'Powerbank maks. 20.000 mAh / 100 Wh wajib di bagasi kabin',
    detail: 'Dilarang keras memasukkan powerbank atau baterai lithium cadangan ke dalam koper bagasi tercatat.',
    checked: true,
  },
  {
    id: 'cab-3',
    categoryId: 'cabin',
    title: 'Pastikan tas kabin bebas benda tajam (gunting, pisau lipat, cutter)',
    detail: 'Gunting kuku berbilah tajam atau peralatan logam tajam wajib masuk bagasi tercatat.',
    checked: false,
  },
  {
    id: 'cab-4',
    categoryId: 'cabin',
    title: 'Timbang koper kabin (umumnya maks. 7 kg) & pasang label nama',
    detail: 'Gunakan penanda warna lembut agar koper mudah dikenali di conveyor belt.',
    checked: false,
  },

  // Perlengkapan & Kesehatan
  {
    id: 'hlt-1',
    categoryId: 'health',
    title: 'Adaptor colokan universal (Type C, G, A/B, J)',
    detail: 'Eropa/Turki memakai Type C, Jepang Type A, Swiss Type J, sehingga satu adaptor universal sangat praktis.',
    checked: false,
  },
  {
    id: 'hlt-2',
    categoryId: 'health',
    title: 'Obat-obatan pribadi, vitamin, dan plester luka',
    detail: 'Sertakan obat demam, maag, antialergi, serta balsem atau minyak kayu putih ukuran ≤ 100 ml.',
    checked: false,
  },
  {
    id: 'hlt-3',
    categoryId: 'health',
    title: 'Kartu e-SIM perjalanan atau paket roaming aktif',
    detail: 'Aktifkan profil e-SIM sebelum mendarat dan pastikan Navora sudah tersimpan untuk akses offline.',
    checked: false,
  },
  {
    id: 'hlt-4',
    categoryId: 'health',
    title: 'Botol minum lipat kosong untuk isi ulang setelah X-ray',
    detail: 'Kosongkan botol sebelum pemeriksaan keamanan, lalu isi ulang gratis di dispenser ruang tunggu gate.',
    checked: false,
  },

  // Tata Cara & Etika di Bandara
  {
    id: 'air-1',
    categoryId: 'airport',
    title: 'Tiba di bandara 2–3 jam sebelum jadwal keberangkatan',
    detail: 'Minimal 3 jam untuk penerbangan internasional agar punya waktu lega untuk drop bagasi & imigrasi.',
    checked: false,
  },
  {
    id: 'air-2',
    categoryId: 'airport',
    title: 'Lakukan Online Check-in 24 jam sebelumnya',
    detail: 'Pilih kursi lebih awal dan hemat antrean dengan langsung menuju konter Baggage Drop.',
    checked: false,
  },
  {
    id: 'air-3',
    categoryId: 'airport',
    title: 'Siapkan laptop, tablet, jaket & ikat pinggang sebelum antrean X-ray',
    detail: 'Keluarkan perangkat elektronik besar ke baki terpisah agar pemeriksaan keamanan berjalan cepat dan tertib.',
    checked: false,
  },
  {
    id: 'air-4',
    categoryId: 'airport',
    title: 'Siapkan paspor terbuka tanpa sampul plastik saat di konter imigrasi',
    detail: 'Lepas topi, kacamata hitam, dan nonaktifkan kamera saat melintasi area pemeriksaan imigrasi.',
    checked: false,
  },
];
