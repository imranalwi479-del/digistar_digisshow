import type { JournalEntry } from '../types/navora';
import { DESTINATION_IMAGES } from './destinations';

export const INITIAL_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'jrn-1',
    title: 'Menyusuri Kabut Pagi Rammang-Rammang Sebelum Perahu Pertama Ramai',
    author: 'Nadia Kartika',
    location: 'Makassar & Pangkep',
    country: 'Indonesia',
    category: 'Hidden Gem',
    costEstimate: 'Rp 250.000 / perahu',
    story:
      'Berangkat dari Makassar pukul 05.30 WITA membuat kami tiba di Dermaga 1 saat kabut tipis masih menggantung di sela menara karst. Di Kampung Berua, sempatkan duduk minum kopi hitam hangat sambil mendengar burung walet terbang rendah di atas sawah.',
    routeTip:
      'Naik kereta api Trans Sulawesi dari Stasiun Mandai menuju Stasiun Rammang-Rammang untuk pengalaman rute paling tenang dan bebas macet.',
    image: DESTINATION_IMAGES.makassar,
    createdAt: '10 Desember 2026',
    likes: 48,
    hashtags: ['#temanterbangmu', '#rammangrammang', '#pangkep'],
  },
  {
    id: 'jrn-2',
    title: 'Keheningan Fajar di Lorong Kayu Higashiyama Pukul 06.00',
    author: 'Raka Pratama',
    location: 'Kyoto',
    country: 'Jepang',
    category: 'Refleksi Budaya',
    costEstimate: '¥ 1.200 (kopi & transportasi)',
    story:
      'Sebagian besar rombongan wisata baru tiba di Ninenzaka setelah jam sembilan. Datang tepat setelah subuh memberi kesempatan mendengar langkah sendiri di batu basah bekas embun dan melihat lentera kayu masih menyala lembut.',
    routeTip:
      'Gunakan bus kota rute 206 turun di halte Kiyomizu-michi, lalu jalan kaki santai menanjak menuju Pagoda Yasaka sebelum kedai buka.',
    image: DESTINATION_IMAGES.kyoto,
    createdAt: '4 Desember 2026',
    likes: 63,
    hashtags: ['#temanterbangmu', '#kyotodawn', '#slowtravel'],
  },
  {
    id: 'jrn-3',
    title: 'Spot Sunyi Melihat Balon Cappadocia dari Teras Batu Red Valley',
    author: 'Aulia Rahman',
    location: 'Cappadocia',
    country: 'Turki',
    category: 'Tips Rute',
    costEstimate: '₺ 350 (teh & transportasi lokal)',
    story:
      'Selain bukit utama Göreme yang padat, jalur kecil menuju tepi Red Valley menyajikan panorama cerobong peri dan balon udara keemasan tanpa kerumunan. Bawa termos teh hangat karena angin pagi bisa turun ke 5°C.',
    routeTip:
      'Konfirmasi status penerbangan balon malam sebelumnya lewat situs otoritas lokal dan siapkan minimal dua pagi cadangan di Göreme.',
    image: DESTINATION_IMAGES.cappadocia,
    createdAt: '28 November 2026',
    likes: 54,
    hashtags: ['#temanterbangmu', '#cappadocia', '#anatolia'],
  },
  {
    id: 'jrn-4',
    title: 'Menemukan Ketenangan Halaman Zellige di Tengah Hiruk Medina Marrakech',
    author: 'Farah Alatas',
    location: 'Marrakech',
    country: 'Maroko',
    category: 'Kuliner Lokal',
    costEstimate: '180 DH / orang',
    story:
      'Begitu melewati pintu kayu rendah di gang kecil dekat Mouassine, suara bazar langsung hilang berganti gemericik air mancur dan aroma daun mint segar. Tagine domba dengan buah aprikot yang dimasak empat jam benar-benar tak terlupakan.',
    routeTip:
      'Simpan titik lokasi riad secara offline sebelum masuk ke lorong Medina karena sinyal seluler sering melemah di balik dinding tanah liat tebal.',
    image: DESTINATION_IMAGES.marrakech,
    createdAt: '19 November 2026',
    likes: 39,
    hashtags: ['#temanterbangmu', '#marrakech', '#riadjournal'],
  },
  {
    id: 'jrn-5',
    title: 'Jalan Kaki Santai 4 Kilometer dari Lauterbrunnen ke Stechelberg',
    author: 'Dimas Wijaya',
    location: 'Lauterbrunnen',
    country: 'Swiss',
    category: 'Hidden Gem',
    costEstimate: 'CHF 0 (jalur publik)',
    story:
      'Jalur datar sepanjang dasar lembah ini cocok untuk semua usia. Di sepanjang jalan, suara lonceng sapi Alpen berpadu gemuruh air terjun yang turun langsung dari tebing granit ratusan meter.',
    routeTip:
      'Isi ulang botol minum lipat di pancuran kayu desa sebelum berjalan, lalu naik bus pos (PostBus) dari Stechelberg kembali ke stasiun Lauterbrunnen.',
    image: DESTINATION_IMAGES.lauterbrunnen,
    createdAt: '11 November 2026',
    likes: 71,
    hashtags: ['#temanterbangmu', '#lauterbrunnen', '#swissalps'],
  },
];
