import type { HijaiyahLetter } from '../types/learning';

export const HIJAIYAH_LETTERS: HijaiyahLetter[] = [
  {
    id: 'alif',
    order: 1,
    name: 'Alif',
    isolated: 'ا',
    vowels: {
      fathah: { arabic: 'أَ', latin: 'a', audioId: 'h_alif_a' },
      kasrah: { arabic: 'إِ', latin: 'i', audioId: 'h_alif_i' },
      dhammah: { arabic: 'أُ', latin: 'u', audioId: 'h_alif_u' }
    },
    forms: { isolated: 'ا', initial: 'ا', medial: 'ـا', final: 'ـا', nonConnector: true },
    makhrajTip: 'Keluar dari tenggorokan paling bawah saat berharakat hamzah (a, i, u). Ucapkan ringan seperti vokal bahasa Indonesia.',
    confusedWith: 'Lam (ل) sama-sama tegak tinggi, tapi Lam punya lengkungan kaki di bawah dan bisa disambung ke kiri.'
  },
  {
    id: 'ba',
    order: 2,
    name: 'Ba',
    isolated: 'ب',
    vowels: {
      fathah: { arabic: 'بَ', latin: 'ba', audioId: 'h_ba_a' },
      kasrah: { arabic: 'بِ', latin: 'bi', audioId: 'h_ba_i' },
      dhammah: { arabic: 'بُ', latin: 'bu', audioId: 'h_ba_u' }
    },
    forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' },
    makhrajTip: 'Katupkan kedua bibir bagian dalam lalu lepaskan dengan jelas seperti huruf b biasa.',
    confusedWith: 'Satu titik di bawah adalah Ba (ب). Jangan tertukar dengan Nun (ن) yang punya satu titik di atas.'
  },
  {
    id: 'ta',
    order: 3,
    name: 'Ta',
    isolated: 'ت',
    vowels: {
      fathah: { arabic: 'تَ', latin: 'ta', audioId: 'h_ta_a' },
      kasrah: { arabic: 'تِ', latin: 'ti', audioId: 'h_ta_i' },
      dhammah: { arabic: 'تُ', latin: 'tu', audioId: 'h_ta_u' }
    },
    forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' },
    makhrajTip: 'Ujung lidah menyentuh pangkal gigi seri atas bagian dalam. Keluarkan sedikit desis lembut.',
    confusedWith: 'Dua titik di atas adalah Ta (ت). Mirip Ya (ي) saat disambung, tetapi titik Ya ada di bawah.'
  },
  {
    id: 'tsa',
    order: 4,
    name: 'Tsa',
    isolated: 'ث',
    vowels: {
      fathah: { arabic: 'ثَ', latin: 'tsa', audioId: 'h_tsa_a' },
      kasrah: { arabic: 'ثِ', latin: 'tsi', audioId: 'h_tsa_i' },
      dhammah: { arabic: 'ثُ', latin: 'tsu', audioId: 'h_tsa_u' }
    },
    forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' },
    makhrajTip: 'Ujung lidah sedikit terjepit lembut di ujung gigi seri atas, mirip bunyi "th" tipis dalam bahasa Inggris "think".',
    confusedWith: 'Tiga titik di atas adalah Tsa (ث). Jangan disamakan bunyinya dengan Sin (س) atau Syin (ش).'
  },
  {
    id: 'jim',
    order: 5,
    name: 'Jim',
    isolated: 'ج',
    vowels: {
      fathah: { arabic: 'جَ', latin: 'ja', audioId: 'h_jim_a' },
      kasrah: { arabic: 'جِ', latin: 'ji', audioId: 'h_jim_i' },
      dhammah: { arabic: 'جُ', latin: 'ju', audioId: 'h_jim_u' }
    },
    forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' },
    makhrajTip: 'Tengah lidah menempel mantap ke langit-langit atas seperti mengucapkan huruf j.',
    confusedWith: 'Satu titik di tengah perut adalah Jim (ج). Ha (ح) polos tanpa titik, Kha (خ) satu titik di atas.'
  },
  {
    id: 'ha',
    order: 6,
    name: 'Ha',
    isolated: 'ح',
    vowels: {
      fathah: { arabic: 'حَ', latin: 'ha', audioId: 'h_ha_a' },
      kasrah: { arabic: 'حِ', latin: 'hi', audioId: 'h_ha_i' },
      dhammah: { arabic: 'حُ', latin: 'hu', audioId: 'h_ha_u' }
    },
    forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' },
    makhrajTip: 'Dari tengah tenggorokan. Hembuskan napas bersih agak kering, seperti saat meniup kacamata atau kepedasan.',
    confusedWith: 'Berbeda dengan Ha besar (ه) yang keluar dari dada/tenggorokan bawah dan terasa lebih ringan.'
  },
  {
    id: 'kha',
    order: 7,
    name: 'Kha',
    isolated: 'خ',
    vowels: {
      fathah: { arabic: 'خَ', latin: 'kha', audioId: 'h_kha_a' },
      kasrah: { arabic: 'خِ', latin: 'khi', audioId: 'h_kha_i' },
      dhammah: { arabic: 'خُ', latin: 'khu', audioId: 'h_kha_u' }
    },
    forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' },
    makhrajTip: 'Dari tenggorokan paling atas. Bunyinya tebal dan agak serak lembut, seperti membersihkan tenggorokan ringan.',
    confusedWith: 'Bentuknya sama dengan Jim dan Ha, tetapi Kha punya satu titik di atas kepala.'
  },
  {
    id: 'dal',
    order: 8,
    name: 'Dal',
    isolated: 'د',
    vowels: {
      fathah: { arabic: 'دَ', latin: 'da', audioId: 'h_dal_a' },
      kasrah: { arabic: 'دِ', latin: 'di', audioId: 'h_dal_i' },
      dhammah: { arabic: 'دُ', latin: 'du', audioId: 'h_dal_u' }
    },
    forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد', nonConnector: true },
    makhrajTip: 'Ujung lidah menyentuh pangkal gigi seri atas, ucapkan jelas seperti d biasa.',
    confusedWith: 'Termasuk 6 huruf pemutus (tidak bisa disambung ke kiri). Polos tanpa titik, berbeda dengan Dzal (ذ).'
  },
  {
    id: 'dzal',
    order: 9,
    name: 'Dzal',
    isolated: 'ذ',
    vowels: {
      fathah: { arabic: 'ذَ', latin: 'dza', audioId: 'h_dzal_a' },
      kasrah: { arabic: 'ذِ', latin: 'dzi', audioId: 'h_dzal_i' },
      dhammah: { arabic: 'ذُ', latin: 'dzu', audioId: 'h_dzal_u' }
    },
    forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ', nonConnector: true },
    makhrajTip: 'Ujung lidah keluar sedikit di ujung gigi seri atas, bergetar lembut seperti "th" dalam kata Inggris "this".',
    confusedWith: 'Punya satu titik di atas seperti Zai (ز), namun bentuk Dal/Dzal duduk rata di atas garis.'
  },
  {
    id: 'ra',
    order: 10,
    name: 'Ra',
    isolated: 'ر',
    vowels: {
      fathah: { arabic: 'رَ', latin: 'ra', audioId: 'h_ra_a' },
      kasrah: { arabic: 'رِ', latin: 'ri', audioId: 'h_ra_i' },
      dhammah: { arabic: 'رُ', latin: 'ru', audioId: 'h_ra_u' }
    },
    forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر', nonConnector: true },
    makhrajTip: 'Ujung lidah menyentuh langit-langit depan dengan getaran singkat sekali saja, tidak bergetar panjang.',
    confusedWith: 'Badan Ra melengkung turun ke bawah garis. Tidak bisa disambung ke huruf sebelah kiri.'
  },
  {
    id: 'zai',
    order: 11,
    name: 'Zai',
    isolated: 'ز',
    vowels: {
      fathah: { arabic: 'زَ', latin: 'za', audioId: 'h_zai_a' },
      kasrah: { arabic: 'زِ', latin: 'zi', audioId: 'h_zai_i' },
      dhammah: { arabic: 'زُ', latin: 'zu', audioId: 'h_zai_u' }
    },
    forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز', nonConnector: true },
    makhrajTip: 'Ujung lidah dekat gigi seri bawah bagian dalam. Bunyinya mendesing seperti huruf z pada "zaman".',
    confusedWith: 'Berbeda dari Dzal (ذ): Zai mendesing rapat dengan gigi, sementara Dzal lembut di ujung lidah.'
  },
  {
    id: 'sin',
    order: 12,
    name: 'Sin',
    isolated: 'س',
    vowels: {
      fathah: { arabic: 'سَ', latin: 'sa', audioId: 'h_sin_a' },
      kasrah: { arabic: 'سِ', latin: 'si', audioId: 'h_sin_i' },
      dhammah: { arabic: 'سُ', latin: 'su', audioId: 'h_sin_u' }
    },
    forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' },
    makhrajTip: 'Seperti huruf s biasa yang jernih dan tipis. Ujung lidah di dekat pangkal gigi seri bawah.',
    confusedWith: 'Punya tiga gigi kecil tanpa titik. Jangan tertukar dengan Syin (ش) yang bertitik tiga.'
  },
  {
    id: 'syin',
    order: 13,
    name: 'Syin',
    isolated: 'ش',
    vowels: {
      fathah: { arabic: 'شَ', latin: 'sya', audioId: 'h_syin_a' },
      kasrah: { arabic: 'شِ', latin: 'syi', audioId: 'h_syin_i' },
      dhammah: { arabic: 'شُ', latin: 'syu', audioId: 'h_syin_u' }
    },
    forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' },
    makhrajTip: 'Angkat tengah lidah sedikit ke langit-langit, lalu sebarkan udara seperti bunyi "sy" pada "syukur".',
    confusedWith: 'Tiga titik di atas membedakan Syin dari Sin (س).'
  },
  {
    id: 'shad',
    order: 14,
    name: 'Shad',
    isolated: 'ص',
    vowels: {
      fathah: { arabic: 'صَ', latin: 'sha', audioId: 'h_shad_a' },
      kasrah: { arabic: 'صِ', latin: 'shi', audioId: 'h_shad_i' },
      dhammah: { arabic: 'صُ', latin: 'shu', audioId: 'h_shad_u' }
    },
    forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' },
    makhrajTip: 'Seperti Sin tetapi pangkal lidah diangkat sehingga bunyi "s" terdengar tebal, bulat, dan bergema di dalam mulut.',
    confusedWith: 'Bentuknya mirip Dhad (ض), tetapi Shad polos tanpa titik.'
  },
  {
    id: 'dhad',
    order: 15,
    name: 'Dhad',
    isolated: 'ض',
    vowels: {
      fathah: { arabic: 'ضَ', latin: 'dha', audioId: 'h_dhad_a' },
      kasrah: { arabic: 'ضِ', latin: 'dhi', audioId: 'h_dhad_i' },
      dhammah: { arabic: 'ضُ', latin: 'dhu', audioId: 'h_dhad_u' }
    },
    forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' },
    makhrajTip: 'Tempelkan sisi lidah ke gigi geraham atas, lalu bunyikan huruf "d" yang tebal dan berat.',
    confusedWith: 'Punya satu titik di atas kepala lonjongnya. Bedakan bunyi tebalnya dari Dal (د) yang tipis.'
  },
  {
    id: 'tha',
    order: 16,
    name: 'Tha',
    isolated: 'ط',
    vowels: {
      fathah: { arabic: 'طَ', latin: 'tha', audioId: 'h_tha_a' },
      kasrah: { arabic: 'طِ', latin: 'thi', audioId: 'h_tha_i' },
      dhammah: { arabic: 'طُ', latin: 'thu', audioId: 'h_tha_u' }
    },
    forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' },
    makhrajTip: 'Posisi lidah seperti Ta, namun pangkal lidah terangkat sehingga menghasilkan bunyi "t" tebal dan mantap.',
    confusedWith: 'Punya tiang tegak di sisi kanan tanpa titik. Bedakan dari Zha (ظ) yang memiliki satu titik.'
  },
  {
    id: 'zha',
    order: 17,
    name: 'Zha',
    isolated: 'ظ',
    vowels: {
      fathah: { arabic: 'ظَ', latin: 'zha', audioId: 'h_zha_a' },
      kasrah: { arabic: 'ظِ', latin: 'zhi', audioId: 'h_zha_i' },
      dhammah: { arabic: 'ظُ', latin: 'zhu', audioId: 'h_zha_u' }
    },
    forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' },
    makhrajTip: 'Seperti Dzal (ujung lidah di ujung gigi seri atas), namun dengan pangkal lidah terangkat sehingga bunyinya tebal.',
    confusedWith: 'Bentuknya sama dengan Tha (ط) ditambah satu titik di atas.'
  },
  {
    id: 'ain',
    order: 18,
    name: "'Ain",
    isolated: 'ع',
    vowels: {
      fathah: { arabic: 'عَ', latin: "'a", audioId: 'h_ain_a' },
      kasrah: { arabic: 'عِ', latin: "'i", audioId: 'h_ain_i' },
      dhammah: { arabic: 'عُ', latin: "'u", audioId: 'h_ain_u' }
    },
    forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' },
    makhrajTip: 'Keluar dari tengah tenggorokan dengan sedikit menekan otot tenggorokan sehingga terdengar lebih bulat dari Alif.',
    confusedWith: 'Saat di tengah atau akhir kata, kepala lengkungnya tertutup dan rata. Polos tanpa titik.'
  },
  {
    id: 'ghain',
    order: 19,
    name: 'Ghain',
    isolated: 'غ',
    vowels: {
      fathah: { arabic: 'غَ', latin: 'gha', audioId: 'h_ghain_a' },
      kasrah: { arabic: 'غِ', latin: 'ghi', audioId: 'h_ghain_i' },
      dhammah: { arabic: 'غُ', latin: 'ghu', audioId: 'h_ghain_u' }
    },
    forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' },
    makhrajTip: 'Dari tenggorokan bagian atas, seperti suara lembut orang berkumur dengan air sedikit.',
    confusedWith: "Sama persis dengan 'Ain (ع), tetapi Ghain punya satu titik di atas kepala."
  },
  {
    id: 'fa',
    order: 20,
    name: 'Fa',
    isolated: 'ف',
    vowels: {
      fathah: { arabic: 'فَ', latin: 'fa', audioId: 'h_fa_a' },
      kasrah: { arabic: 'فِ', latin: 'fi', audioId: 'h_fa_i' },
      dhammah: { arabic: 'فُ', latin: 'fu', audioId: 'h_fa_u' }
    },
    forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' },
    makhrajTip: 'Ujung gigi seri atas menyentuh lembut bagian dalam bibir bawah, lalu alirkan udara seperti huruf f.',
    confusedWith: 'Fa punya satu titik di atas dan mangkuk lebih lebar datar, sedangkan Qaf (ق) dua titik dan lebih bulat dalam.'
  },
  {
    id: 'qaf',
    order: 21,
    name: 'Qaf',
    isolated: 'ق',
    vowels: {
      fathah: { arabic: 'قَ', latin: 'qa', audioId: 'h_qaf_a' },
      kasrah: { arabic: 'قِ', latin: 'qi', audioId: 'h_qaf_i' },
      dhammah: { arabic: 'قُ', latin: 'qu', audioId: 'h_qaf_u' }
    },
    forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' },
    makhrajTip: 'Pangkal lidah paling belakang menekan langit-langit lunak. Bunyinya "q" tebal dari dalam mulut.',
    confusedWith: 'Dua titik di atas adalah Qaf (ق). Jangan tertukar dengan Kaf (ك) yang lebih depan dan tipis.'
  },
  {
    id: 'kaf',
    order: 22,
    name: 'Kaf',
    isolated: 'ك',
    vowels: {
      fathah: { arabic: 'كَ', latin: 'ka', audioId: 'h_kaf_a' },
      kasrah: { arabic: 'كِ', latin: 'ki', audioId: 'h_kaf_i' },
      dhammah: { arabic: 'كُ', latin: 'ku', audioId: 'h_kaf_u' }
    },
    forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' },
    makhrajTip: 'Pangkal lidah sedikit di depan posisi Qaf, bunyinya ringan seperti huruf k bahasa Indonesia.',
    confusedWith: 'Saat berdiri sendiri ada tanda kecil di tengah perutnya; saat di awal atau tengah kata bentuknya berubah miring seperti كـ.'
  },
  {
    id: 'lam',
    order: 23,
    name: 'Lam',
    isolated: 'ل',
    vowels: {
      fathah: { arabic: 'لَ', latin: 'la', audioId: 'h_lam_a' },
      kasrah: { arabic: 'لِ', latin: 'li', audioId: 'h_lam_i' },
      dhammah: { arabic: 'لُ', latin: 'lu', audioId: 'h_lam_u' }
    },
    forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' },
    makhrajTip: 'Ujung tepi lidah menyentuh gusi atas depan, ucapkan jernih seperti huruf l biasa.',
    confusedWith: 'Saat disambung di tengah, Lam bisa menyambung ke kiri dan kanan; Alif (ا) tidak pernah menyambung ke kiri.'
  },
  {
    id: 'mim',
    order: 24,
    name: 'Mim',
    isolated: 'م',
    vowels: {
      fathah: { arabic: 'مَ', latin: 'ma', audioId: 'h_mim_a' },
      kasrah: { arabic: 'مِ', latin: 'mi', audioId: 'h_mim_i' },
      dhammah: { arabic: 'مُ', latin: 'mu', audioId: 'h_mim_u' }
    },
    forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' },
    makhrajTip: 'Rapatkan kedua bibir dengan santai sehingga suara berdengung halus di hidung seperti huruf m.',
    confusedWith: 'Punya bulatan kecil tanpa titik. Ketika disambung, bulatan kecilnya tetap terlihat jelas.'
  },
  {
    id: 'nun',
    order: 25,
    name: 'Nun',
    isolated: 'ن',
    vowels: {
      fathah: { arabic: 'نَ', latin: 'na', audioId: 'h_nun_a' },
      kasrah: { arabic: 'نِ', latin: 'ni', audioId: 'h_nun_i' },
      dhammah: { arabic: 'نُ', latin: 'nu', audioId: 'h_nun_u' }
    },
    forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' },
    makhrajTip: 'Ujung lidah menyentuh gusi atas depan seperti huruf n dengan sedikit dengung di hidung.',
    confusedWith: 'Saat di awal atau tengah kata, Nun berbentuk gigi dengan satu titik di atas, berbeda dari Ba (بـ) yang titiknya di bawah.'
  },
  {
    id: 'wau',
    order: 26,
    name: 'Wau',
    isolated: 'و',
    vowels: {
      fathah: { arabic: 'وَ', latin: 'wa', audioId: 'h_wau_a' },
      kasrah: { arabic: 'وِ', latin: 'wi', audioId: 'h_wau_i' },
      dhammah: { arabic: 'وُ', latin: 'wu', audioId: 'h_wau_u' }
    },
    forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو', nonConnector: true },
    makhrajTip: 'Moncongkan kedua bibir membentuk bulatan kecil, lalu buka sesuai harakat seperti huruf w.',
    confusedWith: 'Termasuk 6 huruf pemutus (tidak menyambung ke kiri). Tidak punya titik, berbeda dengan Fa (ف).'
  },
  {
    id: 'ha_besar',
    order: 27,
    name: 'Ha Besar',
    isolated: 'ه',
    vowels: {
      fathah: { arabic: 'هَ', latin: 'ha', audioId: 'h_habesar_a' },
      kasrah: { arabic: 'هِ', latin: 'hi', audioId: 'h_habesar_i' },
      dhammah: { arabic: 'هُ', latin: 'hu', audioId: 'h_habesar_u' }
    },
    forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' },
    makhrajTip: 'Dari pangkal tenggorokan paling bawah (dekat dada). Ringan dan lepas seperti huruf h pada "hari".',
    confusedWith: 'Bentuknya berubah di awal (هـ), tengah (ـهـ), dan akhir (ـه). Berbeda dari Ha kecil (ح) yang lebih tajam.'
  },
  {
    id: 'ya',
    order: 28,
    name: 'Ya',
    isolated: 'ي',
    vowels: {
      fathah: { arabic: 'يَ', latin: 'ya', audioId: 'h_ya_a' },
      kasrah: { arabic: 'يِ', latin: 'yi', audioId: 'h_ya_i' },
      dhammah: { arabic: 'يُ', latin: 'yu', audioId: 'h_ya_u' }
    },
    forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' },
    makhrajTip: 'Tengah lidah mendekati langit-langit atas dengan santai seperti huruf y pada "yakni".',
    confusedWith: 'Dua titik di bawah menandai Ya. Saat disambung di awal atau tengah (يـ / ـيـ), jangan tertukar dengan Ta (تـ) yang titiknya di atas.'
  }
];

export const NON_CONNECTOR_IDS = new Set(['alif', 'dal', 'dzal', 'ra', 'zai', 'wau']);

export const HIJAIYAH_BY_ID: Record<string, HijaiyahLetter> = Object.fromEntries(
  HIJAIYAH_LETTERS.map((letter) => [letter.id, letter])
);
