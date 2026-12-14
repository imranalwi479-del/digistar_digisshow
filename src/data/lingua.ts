import type { LinguaCategory, LinguaEntry, LinguaLanguageCode } from '../types/navora';

export interface LinguaLanguageMeta {
  code: LinguaLanguageCode;
  name: string;
  nativeLabel: string;
  speechLang: string;
  scriptNote: string;
}

export const LINGUA_LANGUAGES: LinguaLanguageMeta[] = [
  { code: 'id', name: 'Indonesia', nativeLabel: 'Bahasa Indonesia', speechLang: 'id-ID', scriptNote: 'Latin' },
  { code: 'en', name: 'Inggris', nativeLabel: 'English', speechLang: 'en-US', scriptNote: 'Latin' },
  { code: 'ja', name: 'Jepang', nativeLabel: '日本語', speechLang: 'ja-JP', scriptNote: 'Kana / Kanji' },
  { code: 'ar', name: 'Arab', nativeLabel: 'العربية', speechLang: 'ar-SA', scriptNote: 'Arab' },
  { code: 'tr', name: 'Turki', nativeLabel: 'Türkçe', speechLang: 'tr-TR', scriptNote: 'Latin' },
  { code: 'ko', name: 'Korea', nativeLabel: '한국어', speechLang: 'ko-KR', scriptNote: 'Hangul' },
  { code: 'fr', name: 'Prancis', nativeLabel: 'Français', speechLang: 'fr-FR', scriptNote: 'Latin' },
];

export const LINGUA_CATEGORIES: LinguaCategory[] = [
  'Bandara & Imigrasi',
  'Transportasi',
  'Restoran & Makanan Halal',
  'Belanja & Tawar-menawar',
  'Darurat Medis',
];

export const LINGUA_PHRASES: LinguaEntry[] = [
  // 1. Bandara & Imigrasi
  {
    id: 'air-1',
    category: 'Bandara & Imigrasi',
    translations: {
      id: { text: 'Di mana gerbang keberangkatan saya?', phonetic: 'Di ma-na ger-bang ke-be-rang-ka-tan sa-ya?' },
      en: { text: 'Where is my boarding gate?', phonetic: 'Wer iz mai bor-ding geit?' },
      ja: { text: '搭乗口はどこですか？', phonetic: 'Tou-jou-gu-chi wa do-ko de-su ka?' },
      ar: { text: 'أين بوابة الصعود إلى الطائرة؟', phonetic: 'Ai-na bau-wa-ba-tus su-ud i-lat ta-i-rah?' },
      tr: { text: 'Biniş kapım nerede?', phonetic: 'Bi-nisy ka-pem ne-re-de?' },
      ko: { text: '탑승구가 어디예요?', phonetic: 'Tap-seung-gu-ga eo-di-ye-yo?' },
      fr: { text: "Où est ma porte d'embarquement ?", phonetic: 'U e ma port dam-bar-ke-mang?' },
    },
  },
  {
    id: 'air-2',
    category: 'Bandara & Imigrasi',
    translations: {
      id: { text: 'Ini paspor dan tiket pesawat saya.', phonetic: 'I-ni pas-por dan ti-ket pe-sa-wat sa-ya.' },
      en: { text: 'Here is my passport and boarding pass.', phonetic: 'Hir iz mai pas-port end bor-ding pas.' },
      ja: { text: 'パスポートと搭乗券です。', phonetic: 'Pa-su-poo-to to tou-jou-ken de-su.' },
      ar: { text: 'هذا جواز سفري وبطاقة الصعود.', phonetic: 'Ha-dza ja-wa-zu sa-fa-ri wa bi-ta-qa-tus su-ud.' },
      tr: { text: 'İşte pasaportum ve biniş kartım.', phonetic: 'Isy-te pa-sa-por-tum ve bi-nisy kar-tem.' },
      ko: { text: '여기 제 여권과 탑승권입니다.', phonetic: 'Yeo-gi je yeo-gwon-gwa tap-seung-gwon-im-ni-da.' },
      fr: { text: "Voici mon passeport et ma carte d'embarquement.", phonetic: 'Vwa-si mong pas-por e ma kart dam-bar-ke-mang.' },
    },
  },
  {
    id: 'air-3',
    category: 'Bandara & Imigrasi',
    translations: {
      id: { text: 'Saya datang untuk berwisata selama tujuh hari.', phonetic: 'Sa-ya da-tang un-tuk ber-wi-sa-ta se-la-ma tu-juh ha-ri.' },
      en: { text: 'I am visiting for tourism for seven days.', phonetic: 'Ai em vi-zi-ting for tu-ri-zem for se-ven deiz.' },
      ja: { text: '観光で7日間滞在します。', phonetic: 'Kan-kou de na-no-ka-kan tai-zai shi-ma-su.' },
      ar: { text: 'أنا هنا للسياحة لمدة سبعة أيام.', phonetic: 'A-na hu-na lis-si-ya-hah li-mud-da-ti sab-a-ti ay-yam.' },
      tr: { text: 'Yedi günlüğüne turizm için geldim.', phonetic: 'Ye-di gun-lu-u-ne tu-ri-zim i-cin gel-dim.' },
      ko: { text: '관광 목적으로 7일간 머물 예정입니다.', phonetic: 'Gwan-gwang mok-jeok-eu-ro chil-il-gan meo-mul ye-jeong-im-ni-da.' },
      fr: { text: 'Je viens faire du tourisme pendant sept jours.', phonetic: 'Zye vi-ang fer du tu-rizm pang-dang set zyur.' },
    },
  },
  {
    id: 'air-4',
    category: 'Bandara & Imigrasi',
    translations: {
      id: { text: 'Di mana tempat pengambilan bagasi?', phonetic: 'Di ma-na tem-pat pe-ngam-bi-lan ba-ga-si?' },
      en: { text: 'Where is the baggage claim area?', phonetic: 'Wer iz dhe ba-gij kleim e-ri-a?' },
      ja: { text: '手荷物受取所はどこですか？', phonetic: 'Te-ni-mo-tsu u-ke-to-ri-jo wa do-ko de-su ka?' },
      ar: { text: 'أين منطقة استلام الأمتعة؟', phonetic: 'Ai-na man-ti-qa-tu is-ti-la-mil am-ti-ah?' },
      tr: { text: 'Bagaj teslim alanı nerede?', phonetic: 'Ba-gaj tes-lim a-la-ne ne-re-de?' },
      ko: { text: '수하물 찾는 곳이 어디예요?', phonetic: 'Su-ha-mul chat-neun go-si eo-di-ye-yo?' },
      fr: { text: 'Où se trouve la récupération des bagages ?', phonetic: 'U se truv la re-ku-pe-ra-syong de ba-gaz?' },
    },
  },
  {
    id: 'air-5',
    category: 'Bandara & Imigrasi',
    translations: {
      id: { text: 'Apakah di bandara ini ada ruang salat?', phonetic: 'A-pa-kah di ban-da-ra i-ni a-da ru-ang sa-lat?' },
      en: { text: 'Is there a prayer room in this airport?', phonetic: 'Iz dher e pre-yer rum in dhis er-port?' },
      ja: { text: 'この空港に礼拝室はありますか？', phonetic: 'Ko-no kuu-kou ni rei-hai-shi-tsu wa a-ri-ma-su ka?' },
      ar: { text: 'هل يوجد مصلى في هذا المطار؟', phonetic: 'Hal yu-ja-du mu-sal-la fi ha-dzal ma-tar?' },
      tr: { text: 'Bu havalimanında mescit var mı?', phonetic: 'Bu ha-va-li-ma-nen-da mes-cit var me?' },
      ko: { text: '이 공항에 기도실이 있나요?', phonetic: 'I gong-hang-e gi-do-sil-i in-na-yo?' },
      fr: { text: 'Y a-t-il une salle de prière dans cet aéroport ?', phonetic: 'I a-til un sal de pri-yer dang set a-e-ro-por?' },
    },
  },

  // 2. Transportasi
  {
    id: 'trn-1',
    category: 'Transportasi',
    translations: {
      id: { text: 'Tolong antarkan saya ke alamat ini.', phonetic: 'To-long an-tar-kan sa-ya ke a-la-mat i-ni.' },
      en: { text: 'Please take me to this address.', phonetic: 'Pliz teik mi tu dhis a-dres.' },
      ja: { text: 'この住所までお願いします。', phonetic: 'Ko-no juu-sho ma-de o-ne-gai shi-ma-su.' },
      ar: { text: 'من فضلك، أوصلني إلى هذا العنوان.', phonetic: 'Min fad-lik, au-sil-ni i-la ha-dzal un-wan.' },
      tr: { text: 'Lütfen beni bu adrese götürün.', phonetic: 'Lut-fen be-ni bu ad-re-se go-tu-run.' },
      ko: { text: '이 주소로 가 주세요.', phonetic: 'I ju-so-ro ga ju-se-yo.' },
      fr: { text: "S'il vous plaît, emmenez-moi à cette adresse.", phonetic: 'Sil vu ple, am-ne-mwa a set a-dres.' },
    },
  },
  {
    id: 'trn-2',
    category: 'Transportasi',
    translations: {
      id: { text: 'Apakah kereta ini berhenti di pusat kota?', phonetic: 'A-pa-kah ke-re-ta i-ni ber-hen-ti di pu-sat ko-ta?' },
      en: { text: 'Does this train stop in the city center?', phonetic: 'Daz dhis trein stop in dhe si-ti sen-ter?' },
      ja: { text: 'この電車は市内中心部に停まりますか？', phonetic: 'Ko-no den-sha wa shi-nai chuu-shin-bu ni to-ma-ri-ma-su ka?' },
      ar: { text: 'هل يتوقف هذا القطار في وسط المدينة؟', phonetic: 'Hal ya-ta-waq-qa-fu ha-dzal qi-tar fi wa-sa-til ma-di-nah?' },
      tr: { text: 'Bu tren şehir merkezinde duruyor mu?', phonetic: 'Bu tren sye-hir mer-ke-zin-de du-ru-yor mu?' },
      ko: { text: '이 기차는 시내 중심에 정차하나요?', phonetic: 'I gi-cha-neun si-nae jung-sim-e jeong-cha-ha-na-yo?' },
      fr: { text: "Ce train s'arrête-t-il au centre-ville ?", phonetic: 'Se trang sa-ret-til o sang-tre-vil?' },
    },
  },
  {
    id: 'trn-3',
    category: 'Transportasi',
    translations: {
      id: { text: 'Saya ingin membeli tiket pulang-pergi.', phonetic: 'Sa-ya i-ngin mem-be-li ti-ket pu-lang per-gi.' },
      en: { text: 'I would like to buy a round-trip ticket.', phonetic: 'Ai wud laik tu bai e raund-trip ti-ket.' },
      ja: { text: '往復切符を一枚ください。', phonetic: 'Ou-fu-ku kip-pu o i-chi-mai ku-da-sa-i.' },
      ar: { text: 'أريد شراء تذكرة ذهاب وعودة.', phonetic: 'U-ri-du syi-ra-a tadz-ki-ra-ti dza-hab wa au-dah.' },
      tr: { text: 'Gidiş-dönüş bileti almak istiyorum.', phonetic: 'Gi-disy do-nusy bi-le-ti al-mak is-ti-yo-rum.' },
      ko: { text: '왕복 표 한 장 주세요.', phonetic: 'Wang-bok pyo han jang ju-se-yo.' },
      fr: { text: 'Je voudrais acheter un billet aller-retour.', phonetic: 'Zye vu-dre asy-te ang bi-ye a-le re-tur.' },
    },
  },
  {
    id: 'trn-4',
    category: 'Transportasi',
    translations: {
      id: { text: 'Berapa lama perjalanan ke stasiun utama?', phonetic: 'Be-ra-pa la-ma per-ja-la-nan ke sta-si-un u-ta-ma?' },
      en: { text: 'How long does it take to reach the main station?', phonetic: 'Hau long daz it teik tu rich dhe mein stei-syen?' },
      ja: { text: '中央駅までどのくらいかかりますか？', phonetic: 'Chuu-ou-e-ki ma-de do-no ku-rai ka-ka-ri-ma-su ka?' },
      ar: { text: 'كم يستغرق الوصول إلى المحطة الرئيسية؟', phonetic: 'Kam yas-tagh-ri-qul wu-sul i-lal ma-hat-ta-tir ra-i-siy-yah?' },
      tr: { text: 'Ana istasyona gitmek ne kadar sürer?', phonetic: 'A-na is-tas-yo-na git-mek ne ka-dar su-rer?' },
      ko: { text: '중앙역까지 얼마나 걸리나요?', phonetic: 'Jung-ang-yeok-kka-ji eol-ma-na geol-li-na-yo?' },
      fr: { text: 'Combien de temps faut-il pour aller à la gare centrale ?', phonetic: 'Kong-bi-ang de tang fo-til pur a-le a la gar sang-tral?' },
    },
  },
  {
    id: 'trn-5',
    category: 'Transportasi',
    translations: {
      id: { text: 'Di mana halte bus menuju bandara?', phonetic: 'Di ma-na hal-te bus me-nu-ju ban-da-ra?' },
      en: { text: 'Where is the airport shuttle bus stop?', phonetic: 'Wer iz dhe er-port sya-tel bas stop?' },
      ja: { text: '空港行きバスの乗り場はどこですか？', phonetic: 'Kuu-kou i-ki ba-su no no-ri-ba wa do-ko de-su ka?' },
      ar: { text: 'أين موقف الحافلة المتجهة إلى المطار؟', phonetic: 'Ai-na mau-qi-ful ha-fi-la-til mut-ta-ji-ha-ti i-lal ma-tar?' },
      tr: { text: 'Havalimanı otobüs durağı nerede?', phonetic: 'Ha-va-li-ma-ne o-to-bus du-ra-e ne-re-de?' },
      ko: { text: '공항 버스 정류장이 어디예요?', phonetic: 'Gong-hang beo-seu jeong-nyu-jang-i eo-di-ye-yo?' },
      fr: { text: "Où est l'arrêt de bus pour l'aéroport ?", phonetic: 'U e la-re de bus pur la-e-ro-por?' },
    },
  },

  // 3. Restoran & Makanan Halal
  {
    id: 'fod-1',
    category: 'Restoran & Makanan Halal',
    translations: {
      id: { text: 'Apakah makanan ini halal dan bebas daging babi?', phonetic: 'A-pa-kah ma-ka-nan i-ni ha-lal dan be-bas da-ging ba-bi?' },
      en: { text: 'Is this food halal and pork-free?', phonetic: 'Iz dhis fud ha-lal end pork-fri?' },
      ja: { text: 'この料理はハラルで豚肉不使用ですか？', phonetic: 'Ko-no ryou-ri wa ha-ra-ru de bu-ta-ni-ku fu-shi-you de-su ka?' },
      ar: { text: 'هل هذا الطعام حلال وخالٍ من لحم الخنزير؟', phonetic: 'Hal ha-dzat ta-am ha-lal wa kha-lin min lah-mil khin-zir?' },
      tr: { text: 'Bu yemek helal ve domuz etsiz mi?', phonetic: 'Bu ye-mek he-lal ve do-muz et-siz mi?' },
      ko: { text: '이 음식은 할랄이고 돼지고기가 없나요?', phonetic: 'I eum-sik-eun hal-lal-i-go dwae-ji-go-gi-ga eom-na-yo?' },
      fr: { text: 'Ce plat est-il halal et sans porc ?', phonetic: 'Se pla e-til ha-lal e sang por?' },
    },
  },
  {
    id: 'fod-2',
    category: 'Restoran & Makanan Halal',
    translations: {
      id: { text: 'Saya tidak mengonsumsi alkohol atau mirin dalam masakan.', phonetic: 'Sa-ya ti-dak me-ngon-sum-si al-ko-hol a-tau mi-rin da-lam ma-sa-kan.' },
      en: { text: 'I do not consume alcohol or cooking wine in my food.', phonetic: 'Ai du not kon-syum al-ko-hol or ku-king wain in mai fud.' },
      ja: { text: '料理にアルコールやみりんを使わないでください。', phonetic: 'Ryou-ri ni a-ru-ko-o-ru ya mi-rin o tsu-ka-wa-na-i de ku-da-sa-i.' },
      ar: { text: 'لا أتناول الكحول أو النبيذ في الطبخ.', phonetic: 'La a-ta-na-wa-lul ku-hul au-in na-bidz fit tabkh.' },
      tr: { text: 'Yemeklerde alkol veya şarap tüketmiyorum.', phonetic: 'Ye-mek-ler-de al-kol ve-ya sya-rap tu-ket-mi-yo-rum.' },
      ko: { text: '요리에 술이나 미림이 들어가지 않게 해주세요.', phonetic: 'Yo-ri-e sul-i-na mi-rim-i deu-reo-ga-ji an-ke hae-ju-se-yo.' },
      fr: { text: "Je ne consomme pas d'alcool ni de vin dans les plats.", phonetic: 'Zye ne kong-som pa dal-kol ni de vang dang le pla.' },
    },
  },
  {
    id: 'fod-3',
    category: 'Restoran & Makanan Halal',
    translations: {
      id: { text: 'Apakah tersedia pilihan vegetarian atau makanan laut?', phonetic: 'A-pa-kah ter-se-di-a pi-li-han ve-ge-ta-ri-an a-tau ma-ka-nan la-ut?' },
      en: { text: 'Do you have vegetarian or seafood options?', phonetic: 'Du yu hev ve-je-te-ri-en or si-fud op-syenz?' },
      ja: { text: 'ベジタリアンかシーフードのメニューはありますか？', phonetic: 'Be-ji-ta-ri-an ka shii-fuu-do no me-nyuu wa a-ri-ma-su ka?' },
      ar: { text: 'هل لديكم خيارات نباتية أو مأكولات بحرية؟', phonetic: 'Hal la-dai-kum khi-ya-rat na-ba-tiy-yah au ma-ku-lat bah-riy-yah?' },
      tr: { text: 'Vejetaryen veya deniz ürünleri seçeneğiniz var mı?', phonetic: 'Ve-je-tar-yen ve-ya de-niz u-run-le-ri se-ce-ne-i-niz var me?' },
      ko: { text: '채식이나 해산물 메뉴가 있나요?', phonetic: 'Chae-sik-i-na hae-san-mul me-nyu-ga in-na-yo?' },
      fr: { text: 'Avez-vous des plats végétariens ou aux fruits de mer ?', phonetic: 'A-ve-vu de pla ve-zye-ta-ri-ang u o frui de mer?' },
    },
  },
  {
    id: 'fod-4',
    category: 'Restoran & Makanan Halal',
    translations: {
      id: { text: 'Tolong sajikan air minum hangat dan tagihannya.', phonetic: 'To-long sa-ji-kan a-ir mi-num ha-ngat dan ta-gi-han-nya.' },
      en: { text: 'May I have warm water and the check, please?', phonetic: 'Mei ai hev worm wo-ter end dhe chek, pliz?' },
      ja: { text: '温かいお水とお会計をお願いします。', phonetic: 'A-ta-ta-ka-i o-mi-zu to o-kai-kei o o-ne-gai shi-ma-su.' },
      ar: { text: 'من فضلك، ماء دافئ والحساب.', phonetic: 'Min fad-lik, ma-un da-fi-un wal hi-sab.' },
      tr: { text: 'Ilık su ve hesabı alabilir miyim, lütfen?', phonetic: 'E-lek su ve he-sa-be a-la-bi-lir mi-yim, lut-fen?' },
      ko: { text: '따뜻한 물과 계산서 좀 주세요.', phonetic: 'Tta-tteut-han mul-gwa gye-san-seo jom ju-se-yo.' },
      fr: { text: "De l'eau tiède et l'addition, s'il vous plaît.", phonetic: 'De lo ti-yed e la-di-syong, sil vu ple.' },
    },
  },
  {
    id: 'fod-5',
    category: 'Restoran & Makanan Halal',
    translations: {
      id: { text: 'Saya alergi kacang, mohon jangan ditambahkan.', phonetic: 'Sa-ya a-ler-gi ka-cang, mo-hon ja-ngan di-tam-bah-kan.' },
      en: { text: 'I have a nut allergy, please do not add any.', phonetic: 'Ai hev e nat a-ler-ji, pliz du not ed e-ni.' },
      ja: { text: 'ナッツアレルギーがあるので入れないでください。', phonetic: 'Nat-tsu a-re-ru-gii ga a-ru no de i-re-na-i de ku-da-sa-i.' },
      ar: { text: 'لدي حساسية من المكسرات، لا تضفها من فضلك.', phonetic: 'La-day-ya ha-sa-siy-yah mi-nal mu-kas-sa-rat, la tu-dif-ha min fad-lik.' },
      tr: { text: 'Kuruyemiş alerjim var, lütfen eklemeyin.', phonetic: 'Ku-ru-ye-misy a-ler-jim var, lut-fen ek-le-me-yin.' },
      ko: { text: '견과류 알레르기가 있으니 빼주세요.', phonetic: 'Gyeon-gwa-ryu al-le-reu-gi-ga i-sseu-ni ppae-ju-se-yo.' },
      fr: { text: "Je suis allergique aux noix, n'en ajoutez pas s'il vous plaît.", phonetic: 'Zye swi a-ler-zyik o nwa, nang a-zyu-te pa sil vu ple.' },
    },
  },

  // 4. Belanja & Tawar-menawar
  {
    id: 'shp-1',
    category: 'Belanja & Tawar-menawar',
    translations: {
      id: { text: 'Berapa harga barang ini?', phonetic: 'Be-ra-pa har-ga ba-rang i-ni?' },
      en: { text: 'How much does this item cost?', phonetic: 'Hau mach daz dhis ai-tem kost?' },
      ja: { text: 'これはいくらですか？', phonetic: 'Ko-re wa i-ku-ra de-su ka?' },
      ar: { text: 'بكم هذا الشيء؟', phonetic: 'Bi-kam ha-dzasy syai?' },
      tr: { text: 'Bunun fiyatı ne kadar?', phonetic: 'Bu-nun fi-ya-te ne ka-dar?' },
      ko: { text: '이거 얼마예요?', phonetic: 'I-geo eol-ma-ye-yo?' },
      fr: { text: 'Combien coûte cet article ?', phonetic: 'Kong-bi-ang kut set ar-tikl?' },
    },
  },
  {
    id: 'shp-2',
    category: 'Belanja & Tawar-menawar',
    translations: {
      id: { text: 'Boleh kurang sedikit harganya?', phonetic: 'Bo-leh ku-rang se-di-kit har-ga-nya?' },
      en: { text: 'Could you give me a small discount?', phonetic: 'Kud yu giv mi e smol dis-kaunt?' },
      ja: { text: 'もう少し安くしていただけますか？', phonetic: 'Mou su-ko-shi ya-su-ku shi-te i-ta-da-ke-ma-su ka?' },
      ar: { text: 'هل يمكن تخفيض السعر قليلاً؟', phonetic: 'Hal yum-ki-nu takh-fi-dus si-ri qa-li-lan?' },
      tr: { text: 'Biraz indirim yapabilir misiniz?', phonetic: 'Bi-raz in-di-rim ya-pa-bi-lir mi-si-niz?' },
      ko: { text: '조금만 깎아 주실 수 있나요?', phonetic: 'Jo-geum-man kka-kka ju-sil su in-na-yo?' },
      fr: { text: 'Pouvez-vous faire un petit geste sur le prix ?', phonetic: 'Pu-ve-vu fer ang pe-ti zyest sur le pri?' },
    },
  },
  {
    id: 'shp-3',
    category: 'Belanja & Tawar-menawar',
    translations: {
      id: { text: 'Apakah bisa membayar dengan kartu kredit atau debit?', phonetic: 'A-pa-kah bi-sa mem-ba-yar de-ngan kar-tu kre-dit a-tau de-bit?' },
      en: { text: 'Can I pay by credit or debit card?', phonetic: 'Ken ai pei bai kre-dit or de-bit kard?' },
      ja: { text: 'クレジットカードで支払えますか？', phonetic: 'Ku-re-jit-to kaa-do de shi-ha-ra-e-ma-su ka?' },
      ar: { text: 'هل يمكنني الدفع بالبطاقة البنكية؟', phonetic: 'Hal yum-ki-nu-nid daf-u bil bi-ta-qa-til ban-kiy-yah?' },
      tr: { text: 'Kredi kartı ile ödeyebilir miyim?', phonetic: 'Kre-di kar-te i-le o-de-ye-bi-lir mi-yim?' },
      ko: { text: '카드로 결제할 수 있나요?', phonetic: 'Ka-deu-ro gyeol-je-hal su in-na-yo?' },
      fr: { text: 'Puis-je payer par carte bancaire ?', phonetic: 'Pwi-zye pe-ye par kart bang-ker?' },
    },
  },
  {
    id: 'shp-4',
    category: 'Belanja & Tawar-menawar',
    translations: {
      id: { text: 'Apakah toko ini menyediakan layanan bebas pajak (Tax Free)?', phonetic: 'A-pa-kah to-ko i-ni me-nye-di-a-kan la-ya-nan be-bas pa-jak?' },
      en: { text: 'Do you offer tax-free shopping for tourists?', phonetic: 'Du yu o-fer teks-fri syo-ping for tu-rists?' },
      ja: { text: '免税手続きはできますか？', phonetic: 'Men-zei te-tsu-zu-ki wa de-ki-ma-su ka?' },
      ar: { text: 'هل تتوفر خدمة استرداد الضريبة للسياح؟', phonetic: 'Hal ta-ta-waf-fa-ru khid-ma-tu is-tir-da-did da-ri-bah lis-suy-yah?' },
      tr: { text: 'Turistler için vergi iadesi (Tax Free) var mı?', phonetic: 'Tu-rist-ler i-cin ver-gi i-a-de-si var me?' },
      ko: { text: '면세(택스프리)가 되나요?', phonetic: 'Myeon-se taek-seu-peu-ri-ga doe-na-yo?' },
      fr: { text: 'Proposez-vous la détaxe pour les touristes ?', phonetic: 'Pro-po-ze-vu la de-taks pur le tu-rist?' },
    },
  },
  {
    id: 'shp-5',
    category: 'Belanja & Tawar-menawar',
    translations: {
      id: { text: 'Saya hanya melihat-lihat dulu, terima kasih.', phonetic: 'Sa-ya ha-nya me-li-hat-li-hat du-lu, te-ri-ma ka-sih.' },
      en: { text: 'I am just browsing for now, thank you.', phonetic: 'Ai em jast brau-zing for nau, thengk yu.' },
      ja: { text: '見ているだけです、ありがとうございます。', phonetic: 'Mi-te i-ru da-ke de-su, a-ri-ga-tou go-za-i-ma-su.' },
      ar: { text: 'أنا أتفرج فقط حالياً، شكراً لك.', phonetic: 'A-na a-ta-far-ra-ju fa-qat ha-liy-yan, syuk-ran lak.' },
      tr: { text: 'Sadece bakıyorum, teşekkür ederim.', phonetic: 'Sa-de-ce ba-ke-yo-rum, te-syek-kur e-de-rim.' },
      ko: { text: '그냥 둘러보는 중이에요, 감사합니다.', phonetic: 'Geu-nyang dul-leo-bo-neun jung-i-e-yo, gam-sa-ham-ni-da.' },
      fr: { text: 'Je regarde seulement pour le moment, merci.', phonetic: 'Zye re-gard seul-mang pur le mo-mang, mer-si.' },
    },
  },

  // 5. Darurat Medis
  {
    id: 'med-1',
    category: 'Darurat Medis',
    translations: {
      id: { text: 'Tolong bantu saya, ini darurat medis!', phonetic: 'To-long ban-tu sa-ya, i-ni da-ru-rat me-dis!' },
      en: { text: 'Please help me, this is a medical emergency!', phonetic: 'Pliz help mi, dhis iz e me-di-kal i-mer-jen-si!' },
      ja: { text: '助けてください、急病です！', phonetic: 'Ta-su-ke-te ku-da-sa-i, kyuu-byou de-su!' },
      ar: { text: 'ساعدني من فضلك، هذه حالة طبية طارئة!', phonetic: 'Sa-id-ni min fad-lik, ha-dzi-hi ha-la-tun tib-biy-ya-tun ta-ri-ah!' },
      tr: { text: 'Lütfen yardım edin, acil tıbbi bir durum var!', phonetic: 'Lut-fen yar-dem e-din, a-cil teb-bi bir du-rum var!' },
      ko: { text: '도와주세요, 응급 환자입니다!', phonetic: 'Do-wa-ju-se-yo, eung-geup hwan-ja-im-ni-da!' },
      fr: { text: "Aidez-moi s'il vous plaît, c'est une urgence médicale !", phonetic: 'E-de-mwa sil vu ple, se tun ur-zyangs me-di-kal!' },
    },
  },
  {
    id: 'med-2',
    category: 'Darurat Medis',
    translations: {
      id: { text: 'Di mana apotek atau rumah sakit terdekat?', phonetic: 'Di ma-na a-po-tek a-tau ru-mah sa-kit ter-de-kat?' },
      en: { text: 'Where is the nearest pharmacy or hospital?', phonetic: 'Wer iz dhe ni-rest far-ma-si or hos-pi-tal?' },
      ja: { text: '一番近い薬局か病院はどこですか？', phonetic: 'I-chi-ban chi-ka-i yak-kyo-ku ka byou-in wa do-ko de-su ka?' },
      ar: { text: 'أين أقرب صيدلية أو مستشفى؟', phonetic: 'Ai-na aq-ra-bu sai-da-liy-yah au mus-tasy-fa?' },
      tr: { text: 'En yakın eczane veya hastane nerede?', phonetic: 'En ya-ken ec-za-ne ve-ya has-ta-ne ne-re-de?' },
      ko: { text: '가장 가까운 약국이나 병원이 어디예요?', phonetic: 'Ga-jang ga-kka-un yak-guk-i-na byeong-won-i eo-di-ye-yo?' },
      fr: { text: "Où se trouve la pharmacie ou l'hôpital le plus proche ?", phonetic: 'U se truv la far-ma-si u lo-pi-tal le plu prosy?' },
    },
  },
  {
    id: 'med-3',
    category: 'Darurat Medis',
    translations: {
      id: { text: 'Saya demam dan sakit perut sejak tadi malam.', phonetic: 'Sa-ya de-mam dan sa-kit pe-rut se-jak ta-di ma-lam.' },
      en: { text: 'I have had a fever and stomachache since last night.', phonetic: 'Ai hev hed e fi-ver end sto-mak-eik sins last nait.' },
      ja: { text: '昨夜から熱と腹痛があります。', phonetic: 'Sa-ku-ya ka-ra ne-tsu to fu-ku-tsuu ga a-ri-ma-su.' },
      ar: { text: 'أعاني من الحمى وألم في المعدة منذ الليلة الماضية.', phonetic: 'U-a-ni mi-nal hum-ma wa a-lam fil ma-i-dah mun-dzul lai-la-til ma-di-yah.' },
      tr: { text: 'Dün geceden beri ateşim ve karın ağrım var.', phonetic: 'Dun ge-ce-den be-ri a-te-syim ve ka-ren a-rem var.' },
      ko: { text: '어젯밤부터 열이 나고 배가 아파요.', phonetic: 'Eo-jet-ppam-bu-teo yeol-i na-go bae-ga a-pa-yo.' },
      fr: { text: "J'ai de la fièvre et mal au ventre depuis hier soir.", phonetic: 'Zye de la fi-yevr e mal o vang-tre de-pwi yer swar.' },
    },
  },
  {
    id: 'med-4',
    category: 'Darurat Medis',
    translations: {
      id: { text: 'Tolong hubungi ambulans dan kedutaan Indonesia.', phonetic: 'To-long hu-bu-ngi am-bu-lans dan ke-du-ta-an In-do-ne-si-a.' },
      en: { text: 'Please call an ambulance and the Indonesian Embassy.', phonetic: 'Pliz kol en em-byu-lens end dhe In-do-ni-zyen Em-ba-si.' },
      ja: { text: '救急車とインドネシア大使館に連絡してください。', phonetic: 'Kyuu-kyuu-sha to In-do-ne-shi-a tai-shi-kan ni ren-ra-ku shi-te ku-da-sa-i.' },
      ar: { text: 'يرجى الاتصال بالإسعاف والسفارة الإندونيسية.', phonetic: 'Yur-jal it-ti-sal bil is-af was si-fa-ra-til In-du-ni-siy-yah.' },
      tr: { text: 'Lütfen ambulansı ve Endonezya Büyükelçiliğini arayın.', phonetic: 'Lut-fen am-bu-lan-se ve En-do-nez-ya Bu-yuk-el-ci-li-i-ni a-ra-yen.' },
      ko: { text: '구급차와 인도네시아 대사관에 연락해 주세요.', phonetic: 'Gu-geup-cha-wa In-do-ne-si-a dae-sa-gwan-e yeol-lak-hae ju-se-yo.' },
      fr: { text: "Veuillez appeler une ambulance et l'ambassade d'Indonésie.", phonetic: 'Veu-ye a-ple un am-bu-langs e lam-ba-sad dang-do-ne-zi.' },
    },
  },
  {
    id: 'med-5',
    category: 'Darurat Medis',
    translations: {
      id: { text: 'Saya memiliki asuransi perjalanan internasional.', phonetic: 'Sa-ya me-mi-li-ki a-su-ran-si per-ja-la-nan in-ter-na-si-o-nal.' },
      en: { text: 'I have international travel insurance.', phonetic: 'Ai hev in-ter-ne-syo-nal tre-vel in-syu-rens.' },
      ja: { text: '海外旅行保険に加入しています。', phonetic: 'Kai-gai ryo-kou ho-ken ni ka-nyuu shi-te i-ma-su.' },
      ar: { text: 'لدي تأمين سفر دولي.', phonetic: 'La-day-ya ta-mi-nu sa-far dau-li.' },
      tr: { text: 'Uluslararası seyahat sigortam var.', phonetic: 'U-lus-la-ra-ra-se se-ya-hat si-gor-tam var.' },
      ko: { text: '해외 여행자 보험에 가입되어 있습니다.', phonetic: 'Hae-oe yeo-haeng-ja bo-heom-e ga-ip-doe-eo it-seum-ni-da.' },
      fr: { text: "J'ai une assurance voyage internationale.", phonetic: 'Zye un a-su-rangs vwa-yaz ang-ter-na-syo-nal.' },
    },
  },
];

export function getLanguageMeta(code: LinguaLanguageCode): LinguaLanguageMeta {
  return LINGUA_LANGUAGES.find((l) => l.code === code) ?? LINGUA_LANGUAGES[0];
}
