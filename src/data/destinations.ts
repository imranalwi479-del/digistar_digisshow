import type { CountryData, CityData } from '../types/navora';

export const DESTINATION_IMAGES = {
  makassar: '/src/assets/images/journal_makassar_pangkep_1797227600744.jpg',
  kyoto: '/src/assets/images/journal_kyoto_alley_1797227598803.jpg',
  cappadocia: '/src/assets/images/journal_cappadocia_dawn_1797227600066.jpg',
  marrakech: '/src/assets/images/journal_marrakech_riad_1797227604640.jpg',
  lauterbrunnen: '/src/assets/images/journal_swiss_lauterbrunnen_1797227606978.jpg',
} as const;

export const COUNTRIES_DATA: CountryData[] = [
  {
    id: 'indonesia',
    name: 'Indonesia',
    nativeName: 'Nusantara',
    region: 'Asia Tenggara',
    isoCode: 'ID',
    coordinates: { lat: -2.6, lng: 115.2 },
    zoom: 5,
    tagline: 'Kepulauan rempah, bentang karst purba, dan kehangatan tradisi bahari.',
    cities: [
      {
        id: 'makassar-pangkep',
        countryId: 'indonesia',
        countryName: 'Indonesia',
        name: 'Makassar & Pangkep',
        nickname: 'Kota Daeng & Negeri Seribu Karst',
        coordinates: { lat: -4.9781, lng: 119.6156 },
        heroImage: DESTINATION_IMAGES.makassar,
        summary:
          'Perpaduan pelabuhan niaga bersejarah Kerajaan Gowa-Tallo dengan gugusan menara batu kapur Rammang-Rammang yang megah.',
        history:
          'Sejak abad ke-16, Makassar menjadi gerbang maritim timur Nusantara yang melahirkan pelaut ulung perahu Pinisi. Di utaranya, kawasan karst Maros-Pangkep menyimpan lukisan tangan gua prasejarah tertua di dunia berusia lebih dari 45.000 tahun.',
        geographyAndArchitecture:
          'Pesisir Pantai Losari dan Benteng Rotterdam bergaya kolonial-maritim berpadu dengan lanskap pegunungan karst terbesar kedua di dunia di Rammang-Rammang dan kepulauan Spermonde di Pangkep.',
        funFacts: [
          'Kawasan Karst Maros-Pangkep masuk dalam jaringan UNESCO Global Geopark.',
          'Perahu Pinisi karya masyarakat Sulawesi Selatan ditetapkan sebagai Warisan Budaya Takbenda UNESCO.',
          'Menikmati senja di anjungan Pantai Losari paling nikmat ditemani sepiring Pisang Epe hangat.',
        ],
        culinary: [
          { name: 'Coto Makassar', note: 'Sup daging sapi berbumbu kacang sangrai dan rempah khas, disajikan dengan ketupat.' },
          { name: 'Sop Konro & Konro Bakar', note: 'Iga sapi empuk berkuah kluwek gelap atau dibakar dengan saus kacang manis gurih.' },
          { name: 'Pisang Epe', note: 'Pisang kepok bakar pipih dengan siraman gula aren cair khas Pantai Losari.' },
        ],
        etiquette: [
          'Gunakan kata "Tabe\'" sambil sedikit menunduk saat melintas di depan orang yang lebih tua sebagai bentuk sopan santun khas Bugis-Makassar.',
          'Hormati area sakral di sekitar gua prasejarah Leang-Leang dan jangan menyentuh dinding lukisan gua.',
          'Bawa kembali sampah plastik saat menyusuri Sungai Pute dengan perahu tradisional di Rammang-Rammang.',
        ],
        phrases: [
          { id: 'mks-1', meaningId: 'Permisi / Mohon maaf', localText: "Tabe'", phonetic: 'Ta-be', speechLang: 'id-ID', context: 'Sapaan sopan saat lewat atau memulai percakapan' },
          { id: 'mks-2', meaningId: 'Apa kabar?', localText: 'Aga kareba?', phonetic: 'A-ga ka-re-ba', speechLang: 'id-ID', context: 'Sapaan akrab khas Sulawesi Selatan' },
          { id: 'mks-3', meaningId: 'Terima kasih banyak', localText: 'Tarima kasi jai', phonetic: 'Ta-ri-ma ka-si ja-i', speechLang: 'id-ID', context: 'Ungkapan rasa syukur kepada warga lokal' },
          { id: 'mks-4', meaningId: 'Berapa harganya ini?', localText: 'Siapa ballina anne?', phonetic: 'Si-a-pa bal-li-na an-ne', speechLang: 'id-ID', context: 'Saat berbelanja di pasar atau perahu wisata' },
          { id: 'mks-5', meaningId: 'Makanannya sangat enak', localText: 'Nyamang dudu kanrena', phonetic: 'Nya-mang du-du kan-re-na', speechLang: 'id-ID', context: 'Memuji hidangan di warung Coto atau Konro' },
          { id: 'mks-6', meaningId: 'Tolong bantu saya', localText: 'Tolong bantu ka', phonetic: 'To-long ban-tu ka', speechLang: 'id-ID', context: 'Meminta bantuan petunjuk arah' },
        ],
        climate: {
          seasonNote: 'Tropis pesisir hangat dengan angin laut sore yang sejuk.',
          avgTempC: '26°C – 32°C',
          bestTime: 'Mei – Oktober (musim kemarau cerah untuk menyusuri karst)',
          humidityNote: 'Kelembapan 72–82%, disarankan kain katun atau linen.',
        },
        currency: {
          code: 'IDR',
          symbol: 'Rp',
          name: 'Rupiah Indonesia',
          idrEstimate: 'Mata uang lokal (QRIS tersedia luas di Makassar & Pangkep)',
        },
        timeZone: 'Asia/Makassar',
        checkpointMission: {
          title: 'Penjelajah Karst Nusantara',
          landmark: 'Dermaga Rammang-Rammang, Maros-Pangkep',
          radiusMeters: 250,
          stampCode: 'ID-MKS-01',
          badgeTitle: 'Stempel Karst Sulawesi',
          description: 'Jelajahi sungai berkabut menuju Kampung Berua di jantung pegunungan batu kapur Rammang-Rammang.',
        },
      },
      {
        id: 'yogyakarta',
        countryId: 'indonesia',
        countryName: 'Indonesia',
        name: 'Yogyakarta',
        nickname: 'Kota Pelajar & Jantung Budaya Jawa',
        coordinates: { lat: -7.7956, lng: 110.3695 },
        summary:
          'Kota kesultanan yang memelihara sumbu filosofis antara Gunung Merapi, Keraton, dan Laut Selatan dengan ritme hidup yang tenang.',
        history:
          'Didirikan oleh Pangeran Mangkubumi (Sri Sultan Hamengkubuwono I) pada 1755 melalui Perjanjian Giyanti, Yogyakarta tetap menjadi pusat kesenian batik, gamelan, dan sastra Jawa modern.',
        geographyAndArchitecture:
          'Tata kota mengikuti garis imajiner Sumbu Filosofi (diakui UNESCO 2023) yang menghubungkan Tugu Golong-Gilig, Keraton Yogyakarta, hingga Panggung Krapyak.',
        funFacts: [
          'Sumbu Filosofi Yogyakarta resmi tercatat sebagai Warisan Dunia UNESCO pada tahun 2023.',
          'Kotagede menyimpan lorong rumah tradisional Kalang dan pengrajin perak sejak era Mataram Islam.',
          'Kawasan Malioboro kini dilengkapi jalur pedestrian lebar dan becak kayuh yang ramah pejalan kaki.',
        ],
        culinary: [
          { name: 'Gudeg Yu Djum / Manggar', note: 'Nangka muda dimasak santan dan gula merah berjam-jam, berpadu krecek pedas.' },
          { name: 'Sate Klathak', note: 'Sate kambing muda dibakar dengan jeruji besi dan bumbu garam merica murni.' },
          { name: 'Jamu Beras Kencur & Wedang Uwuh', note: 'Minuman rempah hangat berwarna merah alami dari kayu secang.' },
        ],
        etiquette: [
          'Berpakaian sopan (menutup bahu dan lutut) saat mengunjungi Keraton Yogyakarta dan kompleks Candi Prambanan.',
          'Gunakan nada bicara lembut dan senyum hangat; ungkapan "Nuwun sewu" sangat dihargai warga setempat.',
          'Tawar harga secara santun di Pasar Beringharjo tanpa merendahkan nilai karya pengrajin batik.',
        ],
        phrases: [
          { id: 'jog-1', meaningId: 'Permisi', localText: 'Nuwun sewu', phonetic: 'Nu-wun se-wu', speechLang: 'id-ID', context: 'Saat masuk ruangan atau bertanya jalan' },
          { id: 'jog-2', meaningId: 'Terima kasih banyak', localText: 'Matur nuwun sanget', phonetic: 'Ma-tur nu-wun sa-nget', speechLang: 'id-ID', context: 'Ucapan terima kasih halus (Krama)' },
          { id: 'jog-3', meaningId: 'Berapa harganya?', localText: 'Pinten reginipun?', phonetic: 'Pin-ten re-gi-ni-pun', speechLang: 'id-ID', context: 'Menanyakan harga batik atau kuliner' },
          { id: 'jog-4', meaningId: 'Selamat pagi', localText: 'Sugeng enjang', phonetic: 'Su-geng en-jang', speechLang: 'id-ID', context: 'Sapaan hangat di pagi hari' },
          { id: 'jog-5', meaningId: 'Mohon bantuannya', localText: 'Nyuwun tulung', phonetic: 'Nyu-wun tu-lung', speechLang: 'id-ID', context: 'Meminta bantuan dengan sopan' },
          { id: 'jog-6', meaningId: 'Sampai jumpa / Mari', localText: 'Monggo', phonetic: 'Mong-go', speechLang: 'id-ID', context: 'Mempersilakan atau berpamitan singkat' },
        ],
        climate: {
          seasonNote: 'Tropis hangat; pagi hari di sekitar lereng Merapi terasa sejuk.',
          avgTempC: '24°C – 31°C',
          bestTime: 'April – Oktober (cerah untuk jelajah candi dan Kotagede)',
          humidityNote: 'Kelembapan sedang, siapkan payung lipat saat musim hujan.',
        },
        currency: {
          code: 'IDR',
          symbol: 'Rp',
          name: 'Rupiah Indonesia',
          idrEstimate: 'Mata uang lokal (tunai pecahan kecil berguna untuk becak & angkringan)',
        },
        timeZone: 'Asia/Jakarta',
        checkpointMission: {
          title: 'Penjaga Sumbu Filosofi',
          landmark: 'Tugu Pal Putih & Keraton Yogyakarta',
          radiusMeters: 300,
          stampCode: 'ID-JOG-02',
          badgeTitle: 'Stempel Keraton Jogja',
          description: 'Berdiri di garis filosofis Tugu Yogyakarta dan rasakan harmoni sejarah Mataram.',
        },
      },
      {
        id: 'ubud',
        countryId: 'indonesia',
        countryName: 'Indonesia',
        name: 'Ubud',
        nickname: 'Lembah Seni & Ketenangan Bali',
        coordinates: { lat: -8.5069, lng: 115.2625 },
        summary:
          'Dataran tinggi hijau penuh terasering sawah Subak, galeri lukisan klasik, dan aroma dupa bunga kamboja di setiap sudut pagi.',
        history:
          'Nama Ubud berasal dari kata "ubad" (obat), merujuk pada kekayaan tanaman herbal di lembah Sungai Campuhan. Sejak 1930-an, Ubud tumbuh sebagai pusat seniman tari, ukir, dan sastra Bali.',
        geographyAndArchitecture:
          'Berada di perbukitan Gianyar dengan arsitektur pura berukir batu paras, bale bengong, serta sistem irigasi Subak yang diwariskan turun-temurun.',
        funFacts: [
          'Sistem irigasi sawah Subak di Bali diakui sebagai Warisan Budaya Dunia UNESCO.',
          'Campuhan Ridge Walk menawarkan jalur jalan kaki pagi melintasi punggung bukit hijau bebas kendaraan.',
          'Desa Mas dan Celuk di sekitar Ubud terkenal sebagai pusat seni ukir kayu dan perak.',
        ],
        culinary: [
          { name: 'Ayam Betutu', note: 'Ayam kampung berbumbu base genep lengkap yang dikukus lama hingga meresap.' },
          { name: 'Sate Lilit Ikan', note: 'Olahan ikan laut cincang berbumbu kelapa parut dan serai, dipanggang harum.' },
          { name: 'Es Daluman', note: 'Minuman cincau hijau alami dengan santan segar dan sirup gula kelapa.' },
        ],
        etiquette: [
          'Kenakan kain kamen (sarung) dan selendang pinggang saat memasuki area suci pura.',
          'Hindari menginjak canang sari (sesajen bunga kecil) yang diletakkan di trotoar atau depan rumah warga.',
          'Gunakan tangan kanan ketika menerima barang atau memberikan pembayaran.',
        ],
        phrases: [
          { id: 'ubd-1', meaningId: 'Salam sejahtera', localText: 'Om Swastiastu', phonetic: 'Om Swas-ti-as-tu', speechLang: 'id-ID', context: 'Salam hormat tradisional Bali' },
          { id: 'ubd-2', meaningId: 'Terima kasih', localText: 'Suksma', phonetic: 'Suks-ma', speechLang: 'id-ID', context: 'Ucapan terima kasih sehari-hari' },
          { id: 'ubd-3', meaningId: 'Permisi', localText: 'Ampura', phonetic: 'Am-pu-ra', speechLang: 'id-ID', context: 'Meminta izin atau maaf dengan halus' },
          { id: 'ubd-4', meaningId: 'Berapa harganya?', localText: 'Kuda ajine?', phonetic: 'Ku-da a-ji-ne', speechLang: 'id-ID', context: 'Saat melihat kerajinan di Pasar Seni Ubud' },
          { id: 'ubd-5', meaningId: 'Enak sekali', localText: 'Jaen sajan', phonetic: 'Ja-en sa-jan', speechLang: 'id-ID', context: 'Memuji masakan lokal Bali' },
          { id: 'ubd-6', meaningId: 'Tolong bantu saya', localText: 'Tulung bantu tiang', phonetic: 'Tu-lung ban-tu ti-ang', speechLang: 'id-ID', context: 'Meminta pertolongan warga sekitar' },
        ],
        climate: {
          seasonNote: 'Sejuk pegunungan tropis dengan hujan singkat di sore hari.',
          avgTempC: '22°C – 28°C',
          bestTime: 'April – September (pemandangan sawah hijau cerah)',
          humidityNote: 'Udara lembap dan segar, ideal untuk berjalan kaki di pagi hari.',
        },
        currency: {
          code: 'IDR',
          symbol: 'Rp',
          name: 'Rupiah Indonesia',
          idrEstimate: 'Mata uang lokal (kartu & QRIS diterima luas di kafe dan galeri)',
        },
        timeZone: 'Asia/Makassar',
        checkpointMission: {
          title: 'Pejalan Bukit Campuhan',
          landmark: 'Campuhan Ridge Walk, Ubud',
          radiusMeters: 250,
          stampCode: 'ID-UBD-03',
          badgeTitle: 'Stempel Lembah Ubud',
          description: 'Selesaikan jalan pagi melintasi punggungan hijau Campuhan di antara dua lembah sungai.',
        },
      },
    ],
  },
  {
    id: 'japan',
    name: 'Jepang',
    nativeName: 'Nihon / 日本',
    region: 'Asia Timur',
    isoCode: 'JP',
    coordinates: { lat: 35.68, lng: 137.8 },
    zoom: 6,
    tagline: 'Ketelitian tradisi berabad-abad berpadu ketepatan modernitas yang hening.',
    cities: [
      {
        id: 'kyoto',
        countryId: 'japan',
        countryName: 'Jepang',
        name: 'Kyoto',
        nickname: 'Kota Seribu Kuil & Ibukota Kuno',
        coordinates: { lat: 35.0116, lng: 135.7681 },
        heroImage: DESTINATION_IMAGES.kyoto,
        summary:
          'Bekas ibu kota kekaisaran selama lebih dari seribu tahun, tempat rumah kayu machiya, taman lumut, dan upacara teh hidup berdampingan.',
        history:
          'Didirikan pada tahun 794 dengan nama Heian-kyo, Kyoto lolos dari kehancuran besar Perang Dunia II sehingga mempertahankan lebih dari 1.600 kuil Buddha dan 400 kuil Shinto otentik.',
        geographyAndArchitecture:
          'Dikelilingi perbukitan di tiga sisi (Higashiyama, Arashiyama, Kitayama) dengan Sungai Kamo mengalir tenang di tengah kota; arsitektur kayu cedar tanpa paku menjadi ciri utamanya.',
        funFacts: [
          'Kyoto memiliki 17 situs Warisan Dunia UNESCO dalam satu wilayah kota.',
          'Berjalan di gang Ninenzaka pukul 06.00 pagi memberi suasana sunyi seperti era Edo.',
          'Uji di selatan Kyoto adalah tanah kelahiran matcha kualitas upacara terbaik di Jepang.',
        ],
        culinary: [
          { name: 'Matcha Uji & Wagashi', note: 'Teh hijau kocok tradisional berpadu kudapan manis musiman berbentuk bunga.' },
          { name: 'Ramen Ayam Halal Naritaya / Ayam-Ya', note: 'Kaldu ayam kental halal populer di kalangan traveler Muslim di Kyoto.' },
          { name: 'Yudofu (Tahu Rebus Kyoto)', note: 'Tahu sutra lokal yang direbus lembut dalam kaldu rumput laut kombu.' },
        ],
        etiquette: [
          'Dilarang memotret Geiko atau Maiko tanpa izin di distrik Gion; beberapa gang pribadi tertutup untuk fotografi.',
          'Jangan makan atau minum sambil berjalan di jalanan ramai; habiskan di dekat kedai atau area duduk.',
          'Lepas alas kaki saat masuk ke ruang tatami dan pastikan mengenakan kaus kaki yang rapi.',
        ],
        phrases: [
          { id: 'kyo-1', meaningId: 'Permisi / Maaf', localText: 'すみません', phonetic: 'Su-mi-ma-sen', speechLang: 'ja-JP', context: 'Sapaan serbaguna saat bertanya atau memanggil pelayan' },
          { id: 'kyo-2', meaningId: 'Terima kasih banyak', localText: 'ありがとうございます', phonetic: 'A-ri-ga-tou go-za-i-ma-su', speechLang: 'ja-JP', context: 'Ucapan terima kasih sopan' },
          { id: 'kyo-3', meaningId: 'Berapa harganya?', localText: 'これはいくらですか？', phonetic: 'Ko-re wa i-ku-ra de-su ka?', speechLang: 'ja-JP', context: 'Menanyakan harga barang di pasar Nishiki' },
          { id: 'kyo-4', meaningId: 'Apakah ini halal / tanpa babi?', localText: '豚肉とアルコールは入っていますか？', phonetic: 'Bu-ta-ni-ku to a-ru-ko-o-ru wa ha-it-te i-ma-su ka?', speechLang: 'ja-JP', context: 'Memastikan bahan makanan bebas babi dan alkohol' },
          { id: 'kyo-5', meaningId: 'Tolong bantu saya', localText: '助けてください', phonetic: 'Ta-su-ke-te ku-da-sa-i', speechLang: 'ja-JP', context: 'Saat membutuhkan bantuan mendesak' },
          { id: 'kyo-6', meaningId: 'Sangat lezat!', localText: 'とても美味しいです', phonetic: 'To-te-mo o-i-shi-i de-su', speechLang: 'ja-JP', context: 'Memuji sajian koki lokal' },
        ],
        climate: {
          seasonNote: 'Empat musim kontras: sakura semi, gugur merah momiji, dan dingin bersalju ringan.',
          avgTempC: '5°C (musim dingin) – 29°C (musim panas)',
          bestTime: 'Akhir Maret – April & November (daun gugur merah keemasan)',
          humidityNote: 'Musim panas lembap; musim semi dan gugur sejuk nyaman untuk jalan kaki.',
        },
        currency: {
          code: 'JPY',
          symbol: '¥',
          name: 'Yen Jepang',
          idrEstimate: '1 JPY ≈ Rp 106 (siapkan kartu ICOCA/Suica dan uang tunai untuk kuil)',
        },
        timeZone: 'Asia/Tokyo',
        checkpointMission: {
          title: 'Penjaga Lorong Higashiyama',
          landmark: 'Pagoda Yasaka & Gang Ninenzaka, Kyoto',
          radiusMeters: 250,
          stampCode: 'JP-KYO-01',
          badgeTitle: 'Stempel Lentera Kyoto',
          description: 'Abadikan keheningan fajar di jalan batu bersejarah Higashiyama.',
        },
      },
      {
        id: 'tokyo',
        countryId: 'japan',
        countryName: 'Jepang',
        name: 'Tokyo',
        nickname: 'Metropolis Timur & Harmoni Kontras',
        coordinates: { lat: 35.6762, lng: 139.6503 },
        summary:
          'Kota metropolitan paling teratur di dunia di mana taman kuil hening tersembunyi hanya beberapa langkah dari distrik arsitektur kontemporer.',
        history:
          'Dulunya desa nelayan bernama Edo yang menjadi pusat pemerintahan Keshogunan Tokugawa pada 1603, sebelum berganti nama menjadi Tokyo ("Ibukota Timur") pada Restorasi Meiji 1868.',
        geographyAndArchitecture:
          'Membentang di Teluk Tokyo dengan sistem rel kereta presisi tinggi; memadukan distrik tua Asakusa-Yanaka dengan kaca minimalis Aoyama dan Marunouchi.',
        funFacts: [
          'Stasiun Shinjuku merupakan stasiun kereta tersibuk di dunia dengan lebih dari 3,5 juta penumpang per hari.',
          'Masjid Tokyo Camii di Yoyogi-Uehara adalah masjid bergaya Ottoman terbesar di Jepang.',
          'Kereta Shinkansen mencatat rata-rata keterlambatan tahunan kurang dari satu menit.',
        ],
        culinary: [
          { name: 'Tendon & Tempura Asakusa', note: 'Udang dan sayuran musiman digoreng renyah tipis dengan saus dashi ringan.' },
          { name: 'Wagyu Halal Yakiniku', note: 'Irisan daging sapi Jepang bersertifikat halal tersedia luas di Shinjuku dan Asakusa.' },
          { name: 'Onigiri & Kopi Pour-Over Kissaten', note: 'Sarapan praktis sekaligus pengalaman kedai kopi klasik bergaya 1960-an.' },
        ],
        etiquette: [
          'Berdiri di sisi kiri eskalator di Tokyo (sisi kanan khusus untuk yang berjalan cepat).',
          'Atur ponsel ke mode senyap dan hindari menelepon di dalam gerbong kereta.',
          'Bawa kantong sampah kecil pribadi karena tempat sampah umum jarang ditemui di trotoar.',
        ],
        phrases: [
          { id: 'tyo-1', meaningId: 'Halo / Selamat siang', localText: 'こんにちは', phonetic: 'Kon-ni-chi-wa', speechLang: 'ja-JP', context: 'Sapaan standar siang hari' },
          { id: 'tyo-2', meaningId: 'Di mana stasiun kereta?', localText: '駅はどこですか？', phonetic: 'E-ki wa do-ko de-su ka?', speechLang: 'ja-JP', context: 'Mencari akses stasiun JR atau Metro' },
          { id: 'tyo-3', meaningId: 'Satu tiket, tolong', localText: '切符を一枚ください', phonetic: 'Kip-pu o i-chi-mai ku-da-sa-i', speechLang: 'ja-JP', context: 'Saat membeli tiket transportasi' },
          { id: 'tyo-4', meaningId: 'Terima kasih', localText: 'ありがとうございます', phonetic: 'A-ri-ga-tou go-za-i-ma-su', speechLang: 'ja-JP', context: 'Ungkapan terima kasih sopan' },
          { id: 'tyo-5', meaningId: 'Berapa harganya?', localText: 'いくらですか？', phonetic: 'I-ku-ra de-su ka?', speechLang: 'ja-JP', context: 'Saat belanja di distrik perbelanjaan' },
          { id: 'tyo-6', meaningId: 'Boleh bayar pakai kartu?', localText: 'カードで払えますか？', phonetic: 'Kaa-do de ha-ra-e-ma-su ka?', speechLang: 'ja-JP', context: 'Pembayaran di toko dan restoran' },
        ],
        climate: {
          seasonNote: 'Empat musim jelas dengan langit musim dingin yang kerap cerah menampilkan Gunung Fuji.',
          avgTempC: '6°C – 28°C',
          bestTime: 'Maret – Mei & Oktober – November',
          humidityNote: 'Nyaman di musim gugur; sediakan jaket ringan untuk angin malam.',
        },
        currency: {
          code: 'JPY',
          symbol: '¥',
          name: 'Yen Jepang',
          idrEstimate: '1 JPY ≈ Rp 106 (Apple Pay/Suica sangat praktis untuk transportasi)',
        },
        timeZone: 'Asia/Tokyo',
        checkpointMission: {
          title: 'Kompas Gerbang Asakusa',
          landmark: 'Gerbang Kaminarimon & Senso-ji, Tokyo',
          radiusMeters: 300,
          stampCode: 'JP-TYO-02',
          badgeTitle: 'Stempel Gerbang Edo',
          description: 'Kunjungi kuil tertua Tokyo di Asakusa dan susuri jalan Nakamise.',
        },
      },
    ],
  },
  {
    id: 'turkey',
    name: 'Turki',
    nativeName: 'Türkiye',
    region: 'Eurasia',
    isoCode: 'TR',
    coordinates: { lat: 39.2, lng: 32.8 },
    zoom: 6,
    tagline: 'Pertemuan dua benua, kubah bersejarah, dan lembah batu vulkanik keemasan.',
    cities: [
      {
        id: 'cappadocia',
        countryId: 'turkey',
        countryName: 'Turki',
        name: 'Cappadocia',
        nickname: 'Negeri Kuda Indah & Cerobong Peri',
        coordinates: { lat: 38.6431, lng: 34.8289 },
        heroImage: DESTINATION_IMAGES.cappadocia,
        summary:
          'Lanskap surealis lembah batu tufa hasil letusan gunung purba yang dipahat menjadi kota bawah tanah, hotel gua, dan panggung fajar balon udara.',
        history:
          'Sejak zaman bangsa Het hingga era Bizantium, penduduk Cappadocia memahat rumah, biara, dan kota bawah tanah bertingkat seperti Derinkuyu untuk berlindung dan berdagang di Jalur Sutra.',
        geographyAndArchitecture:
          'Berada di dataran tinggi Anatolia Tengah (ketinggian ±1.000 mdpl) dengan formasi "fairy chimneys" (cerobong peri) yang terbentuk dari erosi abu vulkanik jutaan tahun.',
        funFacts: [
          'Kota bawah tanah Derinkuyu memiliki kedalaman hingga 85 meter dan mampu menampung 20.000 orang.',
          'Balon udara terbang setiap fajar hanya jika kecepatan angin berada di bawah batas aman otoritas penerbangan sipil.',
          'Suhu pagi hari sebelum matahari terbit bisa 15°C lebih dingin daripada siang hari.',
        ],
        culinary: [
          { name: 'Testi Kebab', note: 'Semur daging sapi/domba dan sayuran dimasak perlahan dalam kendi tanah liat tertutup.' },
          { name: 'Gözleme', note: 'Roti pipih tipis berisi bayam, keju feta, atau kentang yang dipanggang di atas wajan cembung.' },
          { name: 'Çay Turki & Kopi Pasir', note: 'Teh hitam hangat dalam gelas tulip yang menjadi simbol keramahan Anatolia.' },
        ],
        etiquette: [
          'Menerima tawaran teh hangat (çay) dari pemilik toko adalah simbol persahabatan dan tidak mewajibkan pembelian.',
          'Jangan memanjat formasi batu kapur rapuh di luar jalur resmi Love Valley atau Goreme Open Air Museum.',
          'Kenakan pakaian berlapis untuk sesi foto fajar karena angin lembah cukup dingin.',
        ],
        phrases: [
          { id: 'cap-1', meaningId: 'Halo / Salam', localText: 'Merhaba', phonetic: 'Mer-ha-ba', speechLang: 'tr-TR', context: 'Sapaan hangat kapan saja' },
          { id: 'cap-2', meaningId: 'Terima kasih banyak', localText: 'Çok teşekkür ederim', phonetic: 'Cok te-syek-kur e-de-rim', speechLang: 'tr-TR', context: 'Ucapan terima kasih sopan' },
          { id: 'cap-3', meaningId: 'Berapa harganya?', localText: 'Bu ne kadar?', phonetic: 'Bu ne ka-dar?', speechLang: 'tr-TR', context: 'Saat belanja karpet atau keramik Avanos' },
          { id: 'cap-4', meaningId: 'Permisi / Tolong', localText: 'Affedersiniz', phonetic: 'Af-fe-der-si-niz', speechLang: 'tr-TR', context: 'Meminta perhatian atau bertanya rute' },
          { id: 'cap-5', meaningId: 'Enak sekali', localText: 'Çok lezzetli', phonetic: 'Cok lez-zet-li', speechLang: 'tr-TR', context: 'Memuji Testi Kebab atau sarapan Turki' },
          { id: 'cap-6', meaningId: 'Tolong bantu saya', localText: 'Bana yardım eder misiniz?', phonetic: 'Ba-na yar-dem e-der mi-si-niz?', speechLang: 'tr-TR', context: 'Meminta bantuan di jalan atau hotel' },
        ],
        climate: {
          seasonNote: 'Semi-kering dataran tinggi: siang cerah, fajar dan malam dingin menusuk.',
          avgTempC: '2°C (musim dingin) – 27°C (musim panas)',
          bestTime: 'April – Juni & September – Oktober (cuaca balon udara paling stabil)',
          humidityNote: 'Udara kering; bawa pelembap bibir dan jaket windbreaker.',
        },
        currency: {
          code: 'TRY',
          symbol: '₺',
          name: 'Lira Turki',
          idrEstimate: '1 TRY ≈ Rp 460 (Euro juga diterima untuk paket wisata, namun TRY lebih hemat)',
        },
        timeZone: 'Europe/Istanbul',
        checkpointMission: {
          title: 'Saksi Fajar Lembah Göreme',
          landmark: 'Sunrise Viewpoint Göreme, Cappadocia',
          radiusMeters: 300,
          stampCode: 'TR-CAP-01',
          badgeTitle: 'Stempel Balon Anatolia',
          description: 'Sambut matahari terbit di atas lembah batu tufa Göreme.',
        },
      },
      {
        id: 'istanbul',
        countryId: 'turkey',
        countryName: 'Turki',
        name: 'Istanbul',
        nickname: 'Kota Dua Benua',
        coordinates: { lat: 41.0082, lng: 28.9784 },
        summary:
          'Satu-satunya metropolis besar yang membentang di Eropa dan Asia, dipisahkan Selat Bosphorus yang sibuk oleh kapal feri dan camar.',
        history:
          'Pernah menjadi ibu kota tiga kekaisaran besar—Romawi, Bizantium (Konstantinopel), dan Utsmaniyah (Ottoman)—yang mewariskan Hagia Sophia, Masjid Biru, dan Istana Topkapi.',
        geographyAndArchitecture:
          'Dibelai Selat Bosphorus dan Tanduk Emas (Golden Horn), memadukan siluet kubah masjid Ottoman, bazar beratap lengkung, dan kafe artistik Karaköy.',
        funFacts: [
          'Grand Bazaar memiliki lebih dari 4.000 toko dan telah beroperasi sejak abad ke-15.',
          'Menyeberang dari sisi Eropa (Eminönü) ke Asia (Kadıköy) dengan feri publik hanya memakan waktu 20 menit.',
          'Kucing-kucing jalanan di Istanbul dirawat secara kolektif oleh warga dan menjadi ikon keramahan kota.',
        ],
        culinary: [
          { name: 'Simit & Sarapan Kahvaltı', note: 'Roti cincin wijen renyah disajikan bersama keju, zaitun, madu, dan teh hangat.' },
          { name: 'Baklava Pistachio Gaziantep', note: 'Lapisan tipis pastry filo renyah dengan kacang pistachio hijau dan sirup ringan.' },
          { name: 'Balık Ekmek', note: 'Roti lapis ikan makarel panggang segar di tepi dermaga Eminönü.' },
        ],
        etiquette: [
          'Lepas sepatu, tutup bahu/lutut, dan kenakan selendang kepala bagi wanita saat memasuki masjid bersejarah.',
          'Gunakan Istanbulkart untuk naik trem, metro, dan feri secara hemat dan praktis.',
          'Tawar-menawar di Grand Bazaar dilakukan dengan santai dan penuh senyum.',
        ],
        phrases: [
          { id: 'ist-1', meaningId: 'Selamat pagi', localText: 'Günaydın', phonetic: 'Gu-nay-den', speechLang: 'tr-TR', context: 'Sapaan pagi hari' },
          { id: 'ist-2', meaningId: 'Terima kasih', localText: 'Teşekkürler', phonetic: 'Te-syek-kur-ler', speechLang: 'tr-TR', context: 'Ucapan terima kasih cepat dan ramah' },
          { id: 'ist-3', meaningId: 'Di mana dermaga feri?', localText: 'Vapur iskelesi nerede?', phonetic: 'Va-pur is-ke-le-si ne-re-de?', speechLang: 'tr-TR', context: 'Mencari dermaga penyeberangan Bosphorus' },
          { id: 'ist-4', meaningId: 'Berapa harganya?', localText: 'Ne kadar?', phonetic: 'Ne ka-dar?', speechLang: 'tr-TR', context: 'Bertanya harga di Spice Bazaar' },
          { id: 'ist-5', meaningId: 'Boleh minta bill?', localText: 'Hesap lütfen', phonetic: 'He-sap lut-fen', speechLang: 'tr-TR', context: 'Meminta tagihan di restoran' },
          { id: 'ist-6', meaningId: 'Permisi', localText: 'Pardon', phonetic: 'Par-don', speechLang: 'tr-TR', context: 'Melewati keramaian di trem atau bazar' },
        ],
        climate: {
          seasonNote: 'Transisi Mediterania dengan angin selat Bosphorus yang sejuk sepanjang tahun.',
          avgTempC: '8°C – 28°C',
          bestTime: 'April – Mei (Festival Tulip) & September – Oktober',
          humidityNote: 'Angin laut cukup kencang di atas kapal feri, siapkan syal ringan.',
        },
        currency: {
          code: 'TRY',
          symbol: '₺',
          name: 'Lira Turki',
          idrEstimate: '1 TRY ≈ Rp 460 (kartu debit/kredit nirsentuh diterima di hampir semua tempat)',
        },
        timeZone: 'Europe/Istanbul',
        checkpointMission: {
          title: 'Penyeberang Selat Bosphorus',
          landmark: 'Alun-Alun Sultanahmet & Hagia Sophia, Istanbul',
          radiusMeters: 300,
          stampCode: 'TR-IST-02',
          badgeTitle: 'Stempel Dua Benua',
          description: 'Berdiri di antara kubah agung Hagia Sophia dan Masjid Sultan Ahmed.',
        },
      },
    ],
  },
  {
    id: 'morocco',
    name: 'Maroko',
    nativeName: 'Al-Maghrib / المغرب',
    region: 'Afrika Utara',
    isoCode: 'MA',
    coordinates: { lat: 33.1, lng: -6.4 },
    zoom: 6,
    tagline: 'Mozaik zellige, aroma rempah medina, dan keteduhan halaman riad.',
    cities: [
      {
        id: 'marrakech',
        countryId: 'morocco',
        countryName: 'Maroko',
        name: 'Marrakech',
        nickname: 'Kota Merah Oker & Jantung Riad',
        coordinates: { lat: 31.6295, lng: -7.9811 },
        heroImage: DESTINATION_IMAGES.marrakech,
        summary:
          'Kota kekaisaran berlatar Pegunungan Atlas bersalju, terkenal dengan dinding tanah liat hangat, halaman riad yang hening, dan pasar souk penuh kerajinan tangan.',
        history:
          'Didirikan Dinasti Almoravid pada tahun 1070, Marrakech berkembang sebagai pusat ilmu pengetahuan, taman botani Islam, dan jalur karavan lintas Sahara.',
        geographyAndArchitecture:
          'Rumah tradisional Riad dibangun menghadap ke taman dalam (courtyard) demi menjaga kesejukan alami dan privasi di tengah hiruk-pikuk Medina.',
        funFacts: [
          'Hampir seluruh bangunan tua di Marrakech dibangun dari tanah liat merah lokal yang disebut tabia.',
          'Teh mint Maroko dituang dari ketinggian untuk menciptakan buih lembut yang menjadi tanda kualitas.',
          'Alun-alun Jemaa el-Fnaa diakui UNESCO sebagai Masterpiece of Oral and Intangible Heritage.',
        ],
        culinary: [
          { name: 'Tagine Domba & Aprikot', note: 'Hidangan rempah kunyit-kayu manis dimasak perlahan dalam periuk kerucut tanah liat.' },
          { name: 'Couscous Tujuh Sayuran', note: 'Sajian tradisional hari Jumat berupa semolina kukus lembut berkuah rempah.' },
          { name: 'Atay (Teh Mint Maroko)', note: 'Teh hijau daun mint segar manis yang disajikan hangat di setiap riad.' },
        ],
        etiquette: [
          'Mintalah izin terlebih dahulu sebelum memotret pengrajin, penjaja pasar, atau warga lokal di Medina.',
          'Ucapkan "La shukran" dengan tegas namun sopan jika ingin menolak tawaran pemandu tidak resmi.',
          'Hargai norma berpakaian sopan dan nyaman saat menjelajahi gang tradisional.',
        ],
        phrases: [
          { id: 'mar-1', meaningId: 'Salam sejahtera', localText: 'السلام عليكم', phonetic: 'As-sa-la-mu a-lai-kum', speechLang: 'ar-SA', context: 'Salam pembuka paling dihormati' },
          { id: 'mar-2', meaningId: 'Terima kasih banyak', localText: 'شكرا بزاف', phonetic: 'Syuk-ran bez-zaf', speechLang: 'ar-SA', context: 'Ucapan terima kasih khas Maroko (Darija)' },
          { id: 'mar-3', meaningId: 'Berapa harganya?', localText: 'بشحال هادا؟', phonetic: 'Bes-hal ha-da?', speechLang: 'ar-SA', context: 'Menanyakan harga kerajinan di souk' },
          { id: 'mar-4', meaningId: 'Tidak, terima kasih', localText: 'لا شكرا', phonetic: 'La syuk-ran', speechLang: 'ar-SA', context: 'Menolak tawaran secara sopan' },
          { id: 'mar-5', meaningId: 'Permisi / Maaf', localText: 'اسمح لي', phonetic: 'Smeh-li', speechLang: 'ar-SA', context: 'Melewati lorong medina yang sempit' },
          { id: 'mar-6', meaningId: 'Makanannya lezat', localText: 'بنين بزاف', phonetic: 'Be-nin bez-zaf', speechLang: 'ar-SA', context: 'Memuji sajian tagine di riad' },
        ],
        climate: {
          seasonNote: 'Semi-kering hangat; siang cerah terik dan malam hari sejuk segar.',
          avgTempC: '12°C – 33°C',
          bestTime: 'Maret – Mei & Oktober – November',
          humidityNote: 'Udara kering; bawa botol minum dan tabir surya.',
        },
        currency: {
          code: 'MAD',
          symbol: 'DH',
          name: 'Dirham Maroko',
          idrEstimate: '1 MAD ≈ Rp 1.630 (uang tunai penting untuk belanja di dalam Medina)',
        },
        timeZone: 'Africa/Casablanca',
        checkpointMission: {
          title: 'Penjelajah Medina Marrakech',
          landmark: 'Menara Koutoubia & Medina, Marrakech',
          radiusMeters: 300,
          stampCode: 'MA-RAK-01',
          badgeTitle: 'Stempel Zellige Marrakech',
          description: 'Temukan ketenangan taman riad dan menara bersejarah Koutoubia.',
        },
      },
      {
        id: 'chefchaouen',
        countryId: 'morocco',
        countryName: 'Maroko',
        name: 'Chefchaouen',
        nickname: 'Mutiara Biru Pegunungan Rif',
        coordinates: { lat: 35.1688, lng: -5.2636 },
        summary:
          'Kota lereng gunung yang tenang dengan lorong berundak bercat biru langit dan kapur putih, dikelilingi puncak hijau Pegunungan Rif.',
        history:
          'Didirikan tahun 1471 sebagai benteng kecil di pegunungan, Chefchaouen kemudian menjadi tempat persinggahan pengungsi Andalusia yang membawa gaya arsitektur teras dan gerbang lengkung.',
        geographyAndArchitecture:
          'Terletak di ketinggian 600 mdpl dengan jalan berbatu bebas mobil di dalam medina dan mata air pegunungan Ras El Maa.',
        funFacts: [
          'Warga mengecat ulang dinding rumah dengan pigmen biru alami setiap tahun menjelang musim semi.',
          'Dari Bukit Masjid Spanyol (Bouzaafar), wisatawan dapat melihat seluruh kota biru saat matahari terbenam.',
          'Chefchaouen terkenal dengan kerajinan tenun wol lokal dan sabun minyak zaitun murni.',
        ],
        culinary: [
          { name: 'Keju Kambing Segar Jben', note: 'Keju lembut khas Pegunungan Rif disajikan bersama roti hangat dan madu liar.' },
          { name: 'Bissara', note: 'Sup kacang fava kental hangat disiram minyak zaitun lokal dan jintan.' },
          { name: 'Jus Jeruk Peras Pegunungan', note: 'Perasan jeruk manis segar yang dijual di dekat mata air Ras El Maa.' },
        ],
        etiquette: [
          'Jangan melangkah masuk ke teras rumah pribadi hanya untuk berfoto; hargai privasi penghuni.',
          'Gunakan sepatu bersol kesat karena banyak tangga batu medina yang curam.',
          'Beli kerajinan langsung dari pengrajin tenun untuk mendukung ekonomi keluarga lokal.',
        ],
        phrases: [
          { id: 'chf-1', meaningId: 'Selamat pagi', localText: 'صباح الخير', phonetic: 'Sa-bah al-khair', speechLang: 'ar-SA', context: 'Sapaan pagi yang ramah' },
          { id: 'chf-2', meaningId: 'Terima kasih', localText: 'شكرا', phonetic: 'Syuk-ran', speechLang: 'ar-SA', context: 'Ucapan terima kasih umum' },
          { id: 'chf-3', meaningId: 'Di mana jalan ke alun-alun?', localText: 'فين ساحة وطاء الحمام؟', phonetic: 'Fin sa-ha Ou-ta el-Ham-mam?', speechLang: 'ar-SA', context: 'Mencari alun-alun utama kota' },
          { id: 'chf-4', meaningId: 'Berapa harganya?', localText: 'بشحال؟', phonetic: 'Bes-hal?', speechLang: 'ar-SA', context: 'Bertanya harga di toko tenun' },
          { id: 'chf-5', meaningId: 'Boleh saya foto di sini?', localText: 'ممكن نصور هنا؟', phonetic: 'Mum-kin ne-sau-war he-na?', speechLang: 'ar-SA', context: 'Meminta izin foto dengan sopan' },
          { id: 'chf-6', meaningId: 'Sampai jumpa', localText: 'بسلامة', phonetic: 'Bes-la-ma', speechLang: 'ar-SA', context: 'Berpamitan hangat' },
        ],
        climate: {
          seasonNote: 'Pegunungan Mediterania yang sejuk dengan kabut tipis di pagi hari.',
          avgTempC: '10°C – 26°C',
          bestTime: 'April – Juni & September – Oktober',
          humidityNote: 'Sejuk di malam hari; bawa kardigan atau jaket ringan.',
        },
        currency: {
          code: 'MAD',
          symbol: 'DH',
          name: 'Dirham Maroko',
          idrEstimate: '1 MAD ≈ Rp 1.630 (ATM tersedia di luar gerbang Medina)',
        },
        timeZone: 'Africa/Casablanca',
        checkpointMission: {
          title: 'Penjaga Tangga Pegunungan Rif',
          landmark: 'Plaza Uta el-Hammam, Chefchaouen',
          radiusMeters: 250,
          stampCode: 'MA-CHF-02',
          badgeTitle: 'Stempel Mutiara Rif',
          description: 'Tiba di alun-alun tua yang dinaungi Benteng Kasbah di jantung Chefchaouen.',
        },
      },
    ],
  },
  {
    id: 'switzerland',
    name: 'Swiss',
    nativeName: 'Schweiz / Suisse',
    region: 'Eropa Tengah',
    isoCode: 'CH',
    coordinates: { lat: 46.8182, lng: 8.2275 },
    zoom: 7,
    tagline: 'Lembah air terjun Alpen, ketepatan kereta panorama, dan udara gunung murni.',
    cities: [
      {
        id: 'lauterbrunnen',
        countryId: 'switzerland',
        countryName: 'Swiss',
        name: 'Lauterbrunnen',
        nickname: 'Lembah 72 Air Terjun',
        coordinates: { lat: 46.5935, lng: 7.9091 },
        heroImage: DESTINATION_IMAGES.lauterbrunnen,
        summary:
          'Lembah berbentuk huruf U di jantung Bernese Oberland dengan tebing granit menjulang, padang rumput hijau, dan gemuruh air terjun Staubbach.',
        history:
          'Keindahan lembah ini menginspirasi penyair Goethe hingga J.R.R. Tolkien saat merancang lembah Rivendell dalam karya fiksinya setelah berjalan kaki melintasi Alpen pada 1911.',
        geographyAndArchitecture:
          'Tebing vertikal setinggi ratusan meter membingkai desa chalet kayu larch tradisional yang menjadi gerbang kereta gunung menuju Wengen, Mürren, dan Jungfraujoch.',
        funFacts: [
          'Terdapat 72 air terjun yang jatuh dari tebing lembah Lauterbrunnen, tertinggi mencapai hampir 300 meter.',
          'Air pancuran publik di desa-desa Swiss aman langsung diminum karena bersumber dari mata air pegunungan.',
          'Desa Mürren dan Wengen di atas tebing sepenuhnya bebas kendaraan bermotor pribadi.',
        ],
        culinary: [
          { name: 'Rösti Kentang Alpen', note: 'Kentang parut dipanggang keemasan renyah dengan keju gunung dan telur.' },
          { name: 'Fondue Keju Bebas Alkohol', note: 'Banyak restoran Alpen kini menyediakan versi keju leleh bebas anggur sesuai permintaan.' },
          { name: 'Cokelat Susu Alpen & Roti Zopf', note: 'Roti kepang mentega lembut untuk bekal perjalanan kereta panorama.' },
        ],
        etiquette: [
          'Tutup kembali pagar kayu peternakan setelah melewatinya di jalur hiking agar sapi Alpen tetap aman.',
          'Jaga ketenangan di kereta SBB dan hindari berbicara dengan suara keras di gerbong "Quiet Zone".',
          'Ucapkan "Grüezi" saat berpapasan dengan pejalan kaki lain di jalur gunung.',
        ],
        phrases: [
          { id: 'swi-1', meaningId: 'Halo (Swiss-Jerman)', localText: 'Grüezi', phonetic: 'Gru-et-si', speechLang: 'de-DE', context: 'Sapaan resmi khas wilayah berbahasa Jerman Swiss' },
          { id: 'swi-2', meaningId: 'Terima kasih banyak', localText: 'Merci vielmal', phonetic: 'Mer-si fil-mal', speechLang: 'de-DE', context: 'Ungkapan terima kasih akrab di Swiss' },
          { id: 'swi-3', meaningId: 'Permisi', localText: 'Entschuldigung', phonetic: 'Ent-syul-di-gung', speechLang: 'de-DE', context: 'Meminta izin atau bertanya arah' },
          { id: 'swi-4', meaningId: 'Di mana stasiun kereta?', localText: 'Wo ist der Bahnhof?', phonetic: 'Vo ist der Ban-hof?', speechLang: 'de-DE', context: 'Mencari stasiun kereta gunung' },
          { id: 'swi-5', meaningId: 'Berapa harganya?', localText: 'Wie viel kostet das?', phonetic: 'Vi fil kos-tet das?', speechLang: 'de-DE', context: 'Saat membeli tiket atau roti di toko' },
          { id: 'swi-6', meaningId: 'Sampai jumpa', localText: 'Ade / Uf Wiederluege', phonetic: 'A-de / Uf vi-der-lu-e-ge', speechLang: 'de-DE', context: 'Berpamitan hangat' },
        ],
        climate: {
          seasonNote: 'Alpen segar; suhu berubah cepat antara lembah dan puncak gunung.',
          avgTempC: '-2°C (musim dingin) – 20°C (musim panas)',
          bestTime: 'Juni – September (padang rumput hijau & air terjun deras)',
          humidityNote: 'Udara pegunungan bersih dan sejuk; selalu bawa jaket tahan angin.',
        },
        currency: {
          code: 'CHF',
          symbol: 'CHF',
          name: 'Franc Swiss',
          idrEstimate: '1 CHF ≈ Rp 18.200 (Swiss Travel Pass sangat menghemat biaya kereta & kapal)',
        },
        timeZone: 'Europe/Zurich',
        checkpointMission: {
          title: 'Pengembara Lembah Alpen',
          landmark: 'Air Terjun Staubbach, Lauterbrunnen',
          radiusMeters: 300,
          stampCode: 'CH-LAU-01',
          badgeTitle: 'Stempel Lembah 72 Air Terjun',
          description: 'Saksikan tirai air Staubbach jatuh bebas di tepi desa chalet Lauterbrunnen.',
        },
      },
      {
        id: 'zurich',
        countryId: 'switzerland',
        countryName: 'Swiss',
        name: 'Zurich',
        nickname: 'Kota Danau & Arsitektur Sungai Limmat',
        coordinates: { lat: 47.3769, lng: 8.5417 },
        summary:
          'Pusat desain, literatur, dan kualitas hidup terbaik Eropa yang dibelah Sungai Limmat berair jernih menuju Danau Zurich.',
        history:
          'Berawal dari pos bea cukai Romawi bernama Turicum, Zurich berkembang menjadi kota dagang abad pertengahan dan rumah bagi institusi riset terkemuka dunia ETH Zurich.',
        geographyAndArchitecture:
          'Kota Tua Niederdorf berlorong batu terhubung jembatan pejalan kaki ke Bahnhofstrasse yang rapi dan tepi Danau Zurich dengan panorama Alpen di kejauhan.',
        funFacts: [
          'Zurich memiliki lebih dari 1.200 pancuran air minum publik gratis di seluruh kota.',
          'Pada musim panas, warga lokal rutin berenang langsung di Sungai Limmat dan pemandian kayu Badi.',
          'Trem biru-putih Zurich menjangkau hampir setiap sudut kota dengan ketepatan hitungan detik.',
        ],
        culinary: [
          { name: 'Bircher Müesli Asli', note: 'Sarapan oat, apel parut, kacang, dan yogurt yang diciptakan di Zurich.' },
          { name: 'Luxemburgerli', note: 'Macaron mini lembut ikonik khas toko kue klasik Sprüngli.' },
          { name: 'Sup Labu & Roti Sourdough', note: 'Hidangan hangat favorit kafe tepi Sungai Limmat.' },
        ],
        etiquette: [
          'Sebagian besar toko tutup pada hari Minggu (kecuali di stasiun kereta utama Zurich HB).',
          'Selalu beli atau aktivasi tiket transportasi sebelum naik trem karena pemeriksaan berlangsung acak.',
          'Pilah sampah sesuai tempat daur ulang yang tersedia di stasiun.',
        ],
        phrases: [
          { id: 'zur-1', meaningId: 'Halo', localText: 'Grüezi', phonetic: 'Gru-et-si', speechLang: 'de-DE', context: 'Sapaan sopan di toko dan hotel' },
          { id: 'zur-2', meaningId: 'Terima kasih', localText: 'Danke schön', phonetic: 'Dan-ke syon', speechLang: 'de-DE', context: 'Ucapan terima kasih standar' },
          { id: 'zur-3', meaningId: 'Satu kopi, tolong', localText: 'Einen Kaffee, bitte', phonetic: 'Ai-nen Ka-fe, bit-te', speechLang: 'de-DE', context: 'Memesan di kafe tepi danau' },
          { id: 'zur-4', meaningId: 'Apakah ini menuju bandara?', localText: 'Fährt das zum Flughafen?', phonetic: 'Fert das tsum Fluk-ha-fen?', speechLang: 'de-DE', context: 'Memastikan kereta menuju bandara ZRH' },
          { id: 'zur-5', meaningId: 'Boleh minta air keran?', localText: 'Hahnenwasser, bitte', phonetic: 'Ha-nen-va-ser, bit-te', speechLang: 'de-DE', context: 'Memesan air minum segar lokal' },
          { id: 'zur-6', meaningId: 'Tolong bantu saya', localText: 'Können Sie mir helfen?', phonetic: 'Ko-nen zi mir hel-fen?', speechLang: 'de-DE', context: 'Meminta bantuan petunjuk arah' },
        ],
        climate: {
          seasonNote: 'Empat musim sejuk dengan danau berkilau di musim panas dan pasar natal hangat di Desember.',
          avgTempC: '1°C – 24°C',
          bestTime: 'Mei – September',
          humidityNote: 'Nyaman untuk berjalan kaki; payung lipat berguna untuk gerimis sore.',
        },
        currency: {
          code: 'CHF',
          symbol: 'CHF',
          name: 'Franc Swiss',
          idrEstimate: '1 CHF ≈ Rp 18.200 (pembayaran non-tunai sangat dominan)',
        },
        timeZone: 'Europe/Zurich',
        checkpointMission: {
          title: 'Penjaga Tepi Limmat',
          landmark: 'Lindenhof & Sungai Limmat, Zurich',
          radiusMeters: 300,
          stampCode: 'CH-ZRH-02',
          badgeTitle: 'Stempel Bukit Lindenhof',
          description: 'Nikmati panorama menara kembar Grossmünster dari taman bersejarah Lindenhof.',
        },
      },
    ],
  },
  {
    id: 'south-korea',
    name: 'Korea Selatan',
    nativeName: 'Hanguk / 대한민국',
    region: 'Asia Timur',
    isoCode: 'KR',
    coordinates: { lat: 36.4, lng: 127.8 },
    zoom: 7,
    tagline: 'Atap lengkung hanok Dinasti Joseon berpadu denyut kreativitas modern.',
    cities: [
      {
        id: 'seoul',
        countryId: 'south-korea',
        countryName: 'Korea Selatan',
        name: 'Seoul',
        nickname: 'Kota Lima Istana & Sungai Han',
        coordinates: { lat: 37.5665, lng: 126.978 },
        summary:
          'Ibukota dinamis yang merawat istana kayu berusia 600 tahun, desa tradisional Bukchon Hanok, dan taman tepi Sungai Han yang ramah pejalan kaki.',
        history:
          'Menjadi pusat Dinasti Joseon sejak 1394 dengan nama Hanyang, Seoul memadukan warisan Konfusianisme yang anggun dengan arsitektur publik mutakhir seperti aliran sungai kota Cheonggyecheon.',
        geographyAndArchitecture:
          'Dikelilingi bukit granit Bukhansan dan Namsan serta dibelah Sungai Han yang lebar; kontras atap genteng giwa dengan menara kaca terlihat harmonis.',
        funFacts: [
          'Mengenakan Hanbok saat berkunjung ke Istana Gyeongbokgung memberikan akses masuk gratis.',
          'Kawasan Itaewon memiliki Masjid Pusat Seoul serta deretan restoran Korea bersertifikat halal.',
          'Kartu T-Money dapat dipakai untuk seluruh metro, bus, hingga minimarket.',
        ],
        culinary: [
          { name: 'Bibimbap Sayuran & Telur', note: 'Nasi hangat dengan aneka sayuran musiman, minyak wijen, dan saus gochujang.' },
          { name: 'Dakgalbi Halal / Samgyetang', note: 'Olahan ayam rempah khas Korea yang populer di distrik Itaewon dan Myeongdong.' },
          { name: 'Hotteok Kayu Manis', note: 'Panekuk hangat berisi gula merah, kayu manis, dan biji-bijian panggang.' },
        ],
        etiquette: [
          'Gunakan dua tangan saat menerima atau menyerahkan uang, kartu, maupun barang kepada orang yang lebih tua.',
          'Jangan duduk di kursi prioritas berwarna berbeda di sudut gerbong metro meski kereta kosong.',
          'Jaga volume suara tetap pelan saat menyusuri permukiman Bukchon Hanok karena masih dihuni warga.',
        ],
        phrases: [
          { id: 'sel-1', meaningId: 'Halo', localText: '안녕하세요', phonetic: 'An-nyeong-ha-se-yo', speechLang: 'ko-KR', context: 'Sapaan sopan sepanjang hari' },
          { id: 'sel-2', meaningId: 'Terima kasih banyak', localText: '감사합니다', phonetic: 'Gam-sa-ham-ni-da', speechLang: 'ko-KR', context: 'Ucapan terima kasih formal' },
          { id: 'sel-3', meaningId: 'Berapa harganya ini?', localText: '이거 얼마예요?', phonetic: 'I-geo eol-ma-ye-yo?', speechLang: 'ko-KR', context: 'Bertanya harga di pasar Gwangjang' },
          { id: 'sel-4', meaningId: 'Permisi', localText: '저기요 / 실례합니다', phonetic: 'Jeo-gi-yo / Sil-lye-ham-ni-da', speechLang: 'ko-KR', context: 'Memanggil pelayan atau permisi lewat' },
          { id: 'sel-5', meaningId: 'Tanpa daging babi, tolong', localText: '돼지고기 빼주세요', phonetic: 'Dwae-ji-go-gi ppae-ju-se-yo', speechLang: 'ko-KR', context: 'Memesan makanan bebas babi di restoran' },
          { id: 'sel-6', meaningId: 'Sangat enak!', localText: '정말 맛있어요', phonetic: 'Jeong-mal ma-si-sseo-yo', speechLang: 'ko-KR', context: 'Memuji makanan Korea' },
        ],
        climate: {
          seasonNote: 'Empat musim tegas dengan musim semi sakura dan musim gugur daun ginkgo keemasan.',
          avgTempC: '-2°C (musim dingin) – 29°C (musim panas)',
          bestTime: 'April – Mei & Oktober – awal November',
          humidityNote: 'Musim gugur kering dan sejuk, paling nyaman untuk eksplorasi jalan kaki.',
        },
        currency: {
          code: 'KRW',
          symbol: '₩',
          name: 'Won Korea Selatan',
          idrEstimate: '1.000 KRW ≈ Rp 11.700 (gunakan Naver Map atau KakaoMap untuk rute lokal terbaik)',
        },
        timeZone: 'Asia/Seoul',
        checkpointMission: {
          title: 'Penjelajah Istana Joseon',
          landmark: 'Gerbang Gwanghwamun & Gyeongbokgung, Seoul',
          radiusMeters: 300,
          stampCode: 'KR-SEL-01',
          badgeTitle: 'Stempel Hanok Seoul',
          description: 'Saksikan pergantian penjaga kerajaan di gerbang megah Gyeongbokgung.',
        },
      },
      {
        id: 'busan',
        countryId: 'south-korea',
        countryName: 'Korea Selatan',
        name: 'Busan',
        nickname: 'Kota Pelabuhan & Teras Bukit Warna',
        coordinates: { lat: 35.1796, lng: 129.0756 },
        summary:
          'Kota pesisir selatan Korea yang memadukan kuil di atas tebing karang laut, jalur kereta kapsul tepi pantai, dan pasar ikan legendaris.',
        history:
          'Sebagai pelabuhan utama Semenanjung Korea sejak abad ke-15, Busan dikenal dengan karakter warga yang hangat, lugas, dan lekat dengan budaya maritim.',
        geographyAndArchitecture:
          'Dikelilingi pantai Haeundae dan Gwangalli, Jembatan Gwangan yang anggun, serta desa lereng bukit Gamcheon dengan rumah bertingkat menghadap teluk.',
        funFacts: [
          'Kuil Haedong Yonggungsa adalah salah satu dari sedikit kuil di Korea yang berdiri langsung di tebing karang pantai.',
          'Sky Capsule di Blueline Park melaju pelan di atas rel pesisir dengan pemandangan laut lepas.',
          'Busan menjadi tuan rumah Busan International Film Festival (BIFF) setiap musim gugur.',
        ],
        culinary: [
          { name: 'Eomuk (Kue Ikan Busan)', note: 'Olahan ikan segar lembut dengan kuah kaldu lobak hangat khas pelabuhan.' },
          { name: 'Ssiat Hotteok BIFF Square', note: 'Hotteok goreng renyah diisi campuran biji bunga matahari, labu, dan kacang.' },
          { name: 'Ikan Bakar Jagalchi', note: 'Hidangan laut segar panggang di sekitar kawasan pelabuhan selatan.' },
        ],
        etiquette: [
          'Hargai warga penghuni Desa Budaya Gamcheon dengan tidak memotret ke dalam jendela rumah.',
          'Tanyakan terlebih dahulu jenis minyak atau kaldu sebelum memesan jajanan pasar jika mencari menu halal.',
          'Antre dengan tertib saat naik bus pesisir menuju kuil dan pantai.',
        ],
        phrases: [
          { id: 'bsn-1', meaningId: 'Halo', localText: '안녕하세요', phonetic: 'An-nyeong-ha-se-yo', speechLang: 'ko-KR', context: 'Sapaan ramah di pelabuhan atau kafe' },
          { id: 'bsn-2', meaningId: 'Terima kasih', localText: '고맙습니다', phonetic: 'Go-map-seum-ni-da', speechLang: 'ko-KR', context: 'Ucapan terima kasih hangat' },
          { id: 'bsn-3', meaningId: 'Di mana pantai Haeundae?', localText: '해운대 해수욕장 어디예요?', phonetic: 'Hae-un-dae hae-su-yok-jang eo-di-ye-yo?', speechLang: 'ko-KR', context: 'Menanyakan arah pantai utama' },
          { id: 'bsn-4', meaningId: 'Berapa harganya?', localText: '얼마예요?', phonetic: 'Eol-ma-ye-yo?', speechLang: 'ko-KR', context: 'Belanja kuliner di BIFF Square' },
          { id: 'bsn-5', meaningId: 'Boleh minta air?', localText: '물 좀 주세요', phonetic: 'Mul jom ju-se-yo', speechLang: 'ko-KR', context: 'Meminta air minum di restoran' },
          { id: 'bsn-6', meaningId: 'Tolong bantu saya', localText: '도와주세요', phonetic: 'Do-wa-ju-se-yo', speechLang: 'ko-KR', context: 'Meminta bantuan mendesak' },
        ],
        climate: {
          seasonNote: 'Maritim lebih hangat dibanding Seoul dengan angin laut sejuk sepanjang tahun.',
          avgTempC: '3°C – 28°C',
          bestTime: 'April – Juni & September – November',
          humidityNote: 'Angin pesisir terasa segar; bawa jaket tipis untuk sore di Gwangalli.',
        },
        currency: {
          code: 'KRW',
          symbol: '₩',
          name: 'Won Korea Selatan',
          idrEstimate: '1.000 KRW ≈ Rp 11.700 (kereta cepat KTX dari Seoul ±2,5 jam)',
        },
        timeZone: 'Asia/Seoul',
        checkpointMission: {
          title: 'Penjelajah Pesisir Selatan',
          landmark: 'Desa Budaya Gamcheon, Busan',
          radiusMeters: 300,
          stampCode: 'KR-PUS-02',
          badgeTitle: 'Stempel Pelabuhan Busan',
          description: 'Jelajahi tangga lereng bukit Gamcheon yang menghadap langsung ke Teluk Busan.',
        },
      },
    ],
  },
  {
    id: 'egypt',
    name: 'Mesir',
    nativeName: 'Misr / مصر',
    region: 'Afrika Utara & Timur Tengah',
    isoCode: 'EG',
    coordinates: { lat: 27.6, lng: 31.2 },
    zoom: 6,
    tagline: 'Lembah Sungai Nil abadi, monumen ribuan tahun, dan gema peradaban kuno.',
    cities: [
      {
        id: 'cairo',
        countryId: 'egypt',
        countryName: 'Mesir',
        name: 'Kairo & Giza',
        nickname: 'Kota Seribu Menara & Gerbang Piramida',
        coordinates: { lat: 30.0444, lng: 31.2357 },
        summary:
          'Metropolis bersejarah di tepian Sungai Nil tempat Piramida Agung Giza berdiri megah tak jauh dari lorong bazar Khan el-Khalili dan Masjid Al-Azhar.',
        history:
          'Dari peradaban Firaun 4.500 tahun silam di Giza hingga berdirinya Universitas Al-Azhar pada 970 M, Kairo adalah salah satu pusat keilmuan dan warisan arsitektur tertua di dunia.',
        geographyAndArchitecture:
          'Delta Sungai Nil yang subur berbatasan langsung dengan Dataran Tinggi Giza; memadukan piramida batu kapur kolosal dengan kubah Mamluk dan gerbang batu Kairo Islam.',
        funFacts: [
          'Piramida Agung Giza merupakan satu-satunya dari Tujuh Keajaiban Dunia Kuno yang masih berdiri utuh.',
          'Grand Egyptian Museum (GEM) di dekat Giza menampilkan koleksi artefak Mesir Kuno terbesar di dunia.',
          'Minum teh karkadeh (bunga rosella) dingin di kafe tua El Fishawy adalah tradisi sejak abad ke-18.',
        ],
        culinary: [
          { name: 'Koshary', note: 'Hidangan nasional vegetarian berisi nasi, lentil, makaroni, bawang goreng, dan saus tomat rempah.' },
          { name: 'Taameya & Ful Medames', note: 'Falafel khas Mesir dari kacang fava hijau renyah bersama roti pita hangat.' },
          { name: 'Jus Tebu Segar & Karkadeh', note: 'Minuman penyegar alami favorit warga Kairo di tengah udara gurun.' },
        ],
        etiquette: [
          'Sepakati harga terlebih dahulu sebelum naik taksi lokal atau menyewa perahu felucca di Sungai Nil.',
          'Bawa uang pecahan kecil Pound Mesir untuk tips (baksheesh) yang lazim dalam layanan wisata.',
          'Berpakaian sopan dan adem saat mengunjungi kompleks Masjid Al-Azhar dan Sultan Hassan.',
        ],
        phrases: [
          { id: 'cai-1', meaningId: 'Halo / Salam', localText: 'أهلاً وسهلاً', phonetic: 'Ah-lan wa sah-lan', speechLang: 'ar-EG', context: 'Sapaan ramah khas Mesir' },
          { id: 'cai-2', meaningId: 'Terima kasih banyak', localText: 'شكراً جزيلاً', phonetic: 'Syuk-ran ga-zi-lan', speechLang: 'ar-EG', context: 'Ucapan terima kasih sopan (dialek Mesir)' },
          { id: 'cai-3', meaningId: 'Berapa harganya ini?', localText: 'بكام ده؟', phonetic: 'Be-kam da?', speechLang: 'ar-EG', context: 'Bertanya harga di Khan el-Khalili' },
          { id: 'cai-4', meaningId: 'Permisi / Tolong', localText: 'لو سمحت', phonetic: 'Lau sa-maht', speechLang: 'ar-EG', context: 'Meminta perhatian dengan santun' },
          { id: 'cai-5', meaningId: 'Tidak, terima kasih', localText: 'لا، شكراً', phonetic: 'La, syuk-ran', speechLang: 'ar-EG', context: 'Menolak tawaran dengan ramah' },
          { id: 'cai-6', meaningId: 'Di mana museum?', localText: 'فين المتحف؟', phonetic: 'Fin el-mat-haf?', speechLang: 'ar-EG', context: 'Menanyakan lokasi museum' },
        ],
        climate: {
          seasonNote: 'Gurun kering cerah hampir sepanjang tahun; musim dingin sangat sejuk dan nyaman.',
          avgTempC: '13°C (musim dingin) – 35°C (musim panas)',
          bestTime: 'Oktober – April (suhu ideal menjelajah Piramida & Kairo Islam)',
          humidityNote: 'Kering dan berdebu halus; siapkan kacamata hitam dan topi.',
        },
        currency: {
          code: 'EGP',
          symbol: 'E£',
          name: 'Pound Mesir',
          idrEstimate: '1 EGP ≈ Rp 330 (tiket situs arkeologi utama umumnya menggunakan pembayaran kartu)',
        },
        timeZone: 'Africa/Cairo',
        checkpointMission: {
          title: 'Saksi Keajaiban Sungai Nil',
          landmark: 'Dataran Tinggi Piramida Giza, Kairo',
          radiusMeters: 350,
          stampCode: 'EG-CAI-01',
          badgeTitle: 'Stempel Piramida Giza',
          description: 'Berdiri di hadapan monumen batu kapur tertua di dunia di tepi gurun Giza.',
        },
      },
      {
        id: 'luxor',
        countryId: 'egypt',
        countryName: 'Mesir',
        name: 'Luxor',
        nickname: 'Museum Terbuka Terbesar di Dunia',
        coordinates: { lat: 25.6872, lng: 32.6396 },
        summary:
          'Bekas kota kuno Thebes yang dibelah Sungai Nil menjadi Tepi Timur (Kuil Karnak & Luxor) dan Tepi Barat (Lembah Para Raja).',
        history:
          'Selama masa Kerajaan Baru Mesir (1550–1070 SM), Thebes adalah pusat keagamaan dan ibu kota paling makmur di sepanjang Sungai Nil.',
        geographyAndArchitecture:
          'Deretan 134 pilar raksasa berukir hieroglif di Aula Hypostyle Karnak berdiri kontras dengan perbukitan gurun keemasan di Tepi Barat Sungai Nil.',
        funFacts: [
          'Avenue of Sphinxes sepanjang 2,7 kilometer menghubungkan Kuil Luxor dan Kuil Karnak secara langsung.',
          'Menyeberang Sungai Nil saat senja dengan perahu layar tradisional felucca menawarkan ketenangan luar biasa.',
          'Lembah Para Raja menyimpan lebih dari 60 makam batu kuno termasuk makam Tutankhamun.',
        ],
        culinary: [
          { name: 'Ayam Panggang Rempah & Roti Shamsi', note: 'Roti bundar tebal khas Mesir Hulu yang difermentasi di bawah sinar matahari.' },
          { name: 'Molokhia', note: 'Sup daun hijau aromatik dengan bawang putih dan ketumbar, disantap bersama nasi.' },
          { name: 'Teh Mint & Kurma Aswan', note: 'Kudapan manis penghangat sore di tepi Sungai Nil.' },
        ],
        etiquette: [
          'Jangan menyentuh relief berwarna di dinding makam Lembah Para Raja agar pigmen kuno tetap lestari.',
          'Mulailah kunjungan kuil sejak pukul 06.30 pagi untuk menghindari panas terik siang hari.',
          'Selalu pastikan izin fotografi sebelum memotret di dalam ruang makam tertentu.',
        ],
        phrases: [
          { id: 'lux-1', meaningId: 'Selamat pagi', localText: 'صباح الخير', phonetic: 'Sa-bah el-kheir', speechLang: 'ar-EG', context: 'Sapaan pagi sebelum menjelajah kuil' },
          { id: 'lux-2', meaningId: 'Terima kasih', localText: 'شكراً', phonetic: 'Syuk-ran', speechLang: 'ar-EG', context: 'Ucapan terima kasih' },
          { id: 'lux-3', meaningId: 'Berapa ongkos perahu?', localText: 'بكام الفلوكة؟', phonetic: 'Be-kam el-fe-lu-ka?', speechLang: 'ar-EG', context: 'Menanyakan tarif perahu layar Sungai Nil' },
          { id: 'lux-4', meaningId: 'Air dingin, tolong', localText: 'مية ساقعة، لو سمحت', phonetic: 'May-ya sa-ah, lau sa-maht', speechLang: 'ar-EG', context: 'Membeli air minum dingin' },
          { id: 'lux-5', meaningId: 'Indah sekali', localText: 'جميل جداً', phonetic: 'Ga-mil ged-dan', speechLang: 'ar-EG', context: 'Mengagumi arsitektur kuil atau pemandangan Nil' },
          { id: 'lux-6', meaningId: 'Tolong bantu saya', localText: 'ساعدني لو سمحت', phonetic: 'Sa-id-ni lau sa-maht', speechLang: 'ar-EG', context: 'Meminta bantuan petunjuk arah' },
        ],
        climate: {
          seasonNote: 'Sangat cerah dan kering sepanjang tahun dengan fajar sejuk di atas Sungai Nil.',
          avgTempC: '12°C (musim dingin) – 39°C (musim panas)',
          bestTime: 'November – Maret (paling nyaman untuk eksplorasi Lembah Para Raja)',
          humidityNote: 'Sangat kering; minum air secara berkala dan lindungi kepala dari matahari.',
        },
        currency: {
          code: 'EGP',
          symbol: 'E£',
          name: 'Pound Mesir',
          idrEstimate: '1 EGP ≈ Rp 330 (siapkan kartu untuk loket resmi Karnak & Valley of the Kings)',
        },
        timeZone: 'Africa/Cairo',
        checkpointMission: {
          title: 'Penjaga Pilar Karnak',
          landmark: 'Kompleks Kuil Karnak, Luxor',
          radiusMeters: 350,
          stampCode: 'EG-LXR-02',
          badgeTitle: 'Stempel Thebes Nil',
          description: 'Berjalan di antara pilar batu raksasa Aula Hypostyle di Tepi Timur Sungai Nil.',
        },
      },
    ],
  },
];

export const ALL_CITIES: CityData[] = COUNTRIES_DATA.flatMap((country) => country.cities);

export function findCityById(cityId: string): CityData | undefined {
  return ALL_CITIES.find((c) => c.id === cityId);
}

export function findCountryById(countryId: string): CountryData | undefined {
  return COUNTRIES_DATA.find((c) => c.id === countryId);
}
