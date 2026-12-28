import type { Lesson, QuizQuestion, Stage, StudyCard } from '../types/learning';
import { HIJAIYAH_BY_ID, HIJAIYAH_LETTERS } from './hijaiyah';

export const STAGES: Stage[] = [
  {
    id: 1,
    title: 'Tahap 1: Kenal 28 Huruf Hijaiyah',
    description: 'Belajar bentuk dan bunyi dasar fathah (a) secara perlahan, 3 sampai 4 huruf tiap sesi.'
  },
  {
    id: 2,
    title: 'Tahap 2: Harakat Dasar (a, i, u)',
    description: 'Mengenali tanda baris atas, bawah, dan depan lalu merangkai 3 huruf terpisah.'
  },
  {
    id: 3,
    title: 'Tahap 3: Bentuk Huruf Sambung',
    description: 'Perubahan bentuk huruf saat bergabung menjadi kata dan aturan 6 huruf pemutus.'
  },
  {
    id: 4,
    title: 'Tahap 4: Tanda Baca Lanjutan',
    description: 'Membaca bunyi tanwin (an/in/un), sukun (huruf mati), dan tasydid (dobel).'
  },
  {
    id: 5,
    title: 'Tahap 5: Bacaan Panjang (Mad)',
    description: 'Membedakan bacaan pendek 1 harakat dan panjang 2 harakat dengan tepat.'
  },
  {
    id: 6,
    title: 'Tahap 6: Tajwid Praktis & Potongan Ayat',
    description: 'Aturan baca sehari-hari dan latihan membaca potongan surat pendek.'
  }
];

function cardFromLetter(id: string): StudyCard {
  const l = HIJAIYAH_BY_ID[id];
  return {
    id: `card-${l.id}`,
    arabic: l.vowels.fathah.arabic,
    latin: l.vowels.fathah.latin,
    title: `${l.name} (${l.vowels.fathah.latin})`,
    tip: l.makhrajTip,
    confusedWith: l.confusedWith,
    forms: l.forms,
    audioId: l.vowels.fathah.audioId,
    reviewRefId: l.vowels.fathah.audioId
  };
}

function makeLetterQuiz(ids: string[], poolIds: string[]): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  ids.forEach((id, idx) => {
    const target = HIJAIYAH_BY_ID[id];
    const distractors = poolIds.filter((pid) => pid !== id).slice(0, 3);
    const allIds = [id, ...distractors];
    // Rotasi urutan opsi secara deterministik agar letak jawaban benar bervariasi
    const rotated = allIds.map((_, i) => allIds[(i + idx) % allIds.length]);
    const isAudio = idx % 2 === 0;

    questions.push({
      id: `q-${id}-${idx}`,
      type: isAudio ? 'audio_to_arabic' : 'arabic_to_latin',
      prompt: isAudio
        ? 'Putar suara ini, lalu pilih huruf yang tepat.'
        : 'Bagaimana cara membaca huruf berikut?',
      arabicDisplay: isAudio ? undefined : target.vowels.fathah.arabic,
      audioId: target.vowels.fathah.audioId,
      options: rotated.map((oid) => {
        const item = HIJAIYAH_BY_ID[oid];
        return isAudio
          ? { id: oid, label: item.name, arabic: item.vowels.fathah.arabic }
          : { id: oid, label: item.vowels.fathah.latin, sublabel: item.name };
      }),
      correctOptionId: id,
      explanation: `${target.vowels.fathah.arabic} adalah huruf ${target.name}, dibaca "${target.vowels.fathah.latin}".`,
      reviewItem: {
        id: target.vowels.fathah.audioId,
        arabic: target.vowels.fathah.arabic,
        latin: target.vowels.fathah.latin,
        audioId: target.vowels.fathah.audioId,
        hint: target.makhrajTip
      }
    });
  });
  return questions;
}

function makeDrill(id: string, arabic: string, latin: string, audioId: string, note?: string) {
  return { id, arabic, latin, audioId, note };
}

export const LESSONS: Lesson[] = [
  {
    id: 't1-1',
    stageId: 1,
    order: 1,
    title: 'Alif, Ba, Ta, Tsa',
    subtitle: 'Empat huruf pertama dan cara membedakan posisi titik.',
    estimatedMinutes: 4,
    conceptNote: 'Garis miring kecil di atas huruf disebut fathah dan menghasilkan bunyi vokal "a". Fokus dulu pada jumlah dan letak titik: bawah (1 = Ba), atas (2 = Ta, 3 = Tsa).',
    studyCards: ['alif', 'ba', 'ta', 'tsa'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-1-r1-1', 'أَ', 'a', 'h_alif_a'),
        makeDrill('t1-1-r1-2', 'بَ', 'ba', 'h_ba_a'),
        makeDrill('t1-1-r1-3', 'تَ', 'ta', 'h_ta_a'),
        makeDrill('t1-1-r1-4', 'ثَ', 'tsa', 'h_tsa_a')
      ],
      [
        makeDrill('t1-1-r2-1', 'بَ أَ', 'ba a', 'd_ba_a'),
        makeDrill('t1-1-r2-2', 'تَ بَ', 'ta ba', 'd_ta_ba'),
        makeDrill('t1-1-r2-3', 'ثَ تَ', 'tsa ta', 'd_tsa_ta'),
        makeDrill('t1-1-r2-4', 'أَ ثَ', 'a tsa', 'd_a_tsa')
      ],
      [
        makeDrill('t1-1-r3-1', 'أَ بَ تَ', 'a ba ta', 'd_a_ba_ta'),
        makeDrill('t1-1-r3-2', 'بَ تَ ثَ', 'ba ta tsa', 'd_ba_ta_tsa'),
        makeDrill('t1-1-r3-3', 'ثَ بَ أَ', 'tsa ba a', 'd_tsa_ba_a')
      ]
    ],
    quizQuestions: makeLetterQuiz(['alif', 'ba', 'ta', 'tsa'], ['alif', 'ba', 'ta', 'tsa']),
    tracingTargets: [
      { label: 'Alif (a)', arabic: 'ا', hint: 'Tarik satu garis lurus dari atas ke bawah.', audioId: 'h_alif_a' },
      { label: 'Ba (ba)', arabic: 'ب', hint: 'Buat lengkungan perahu dari kanan ke kiri, lalu beri 1 titik di bawah.', audioId: 'h_ba_a' },
      { label: 'Ta (ta)', arabic: 'ت', hint: 'Bentuk perahu sama seperti Ba, tambahkan 2 titik di atas.', audioId: 'h_ta_a' },
      { label: 'Tsa (tsa)', arabic: 'ث', hint: 'Bentuk perahu dengan 3 titik membentuk segitiga di atas.', audioId: 'h_tsa_a' }
    ]
  },
  {
    id: 't1-2',
    stageId: 1,
    order: 2,
    title: 'Jim, Ha, Kha',
    subtitle: 'Tiga huruf kembar dengan bunyi tenggorokan berbeda.',
    estimatedMinutes: 4,
    conceptNote: 'Ketiga huruf ini punya badan yang sama persis. Hafalkan dari titiknya: di tengah perut (Jim), polos tanpa titik (Ha), di atas kepala (Kha).',
    studyCards: ['jim', 'ha', 'kha'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-2-r1-1', 'جَ', 'ja', 'h_jim_a'),
        makeDrill('t1-2-r1-2', 'حَ', 'ha', 'h_ha_a'),
        makeDrill('t1-2-r1-3', 'خَ', 'kha', 'h_kha_a')
      ],
      [
        makeDrill('t1-2-r2-1', 'جَ حَ', 'ja ha', 'd_ja_ha'),
        makeDrill('t1-2-r2-2', 'حَ خَ', 'ha kha', 'd_ha_kha'),
        makeDrill('t1-2-r2-3', 'خَ جَ', 'kha ja', 'd_kha_ja')
      ],
      [
        makeDrill('t1-2-r3-1', 'بَ جَ حَ', 'ba ja ha', 'd_ba_ja_ha'),
        makeDrill('t1-2-r3-2', 'تَ خَ ثَ', 'ta kha tsa', 'd_ta_kha_tsa'),
        makeDrill('t1-2-r3-3', 'أَ حَ خَ', 'a ha kha', 'd_a_ha_kha')
      ]
    ],
    quizQuestions: makeLetterQuiz(['jim', 'ha', 'kha', 'ba'], ['jim', 'ha', 'kha', 'ba', 'ta']),
    tracingTargets: [
      { label: 'Jim (ja)', arabic: 'ج', hint: 'Buat kepala miring di kanan lalu lengkungan besar ke bawah, 1 titik di tengah.', audioId: 'h_jim_a' },
      { label: 'Ha (ha)', arabic: 'ح', hint: 'Sama persis dengan Jim, tetapi biarkan polos tanpa titik.', audioId: 'h_ha_a' },
      { label: 'Kha (kha)', arabic: 'خ', hint: 'Sama seperti Ha, lalu beri 1 titik di atas.', audioId: 'h_kha_a' }
    ]
  },
  {
    id: 't1-3',
    stageId: 1,
    order: 3,
    title: 'Dal, Dzal, Ra, Zai',
    subtitle: 'Empat huruf pendek yang tidak mau disambung ke kiri.',
    estimatedMinutes: 4,
    conceptNote: 'Keempat huruf ini selalu memutuskan sambungan ke huruf setelahnya. Dal dan Dzal duduk di atas garis; Ra dan Zai melengkung turun di bawah garis.',
    studyCards: ['dal', 'dzal', 'ra', 'zai'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-3-r1-1', 'دَ', 'da', 'h_dal_a'),
        makeDrill('t1-3-r1-2', 'ذَ', 'dza', 'h_dzal_a'),
        makeDrill('t1-3-r1-3', 'رَ', 'ra', 'h_ra_a'),
        makeDrill('t1-3-r1-4', 'زَ', 'za', 'h_zai_a')
      ],
      [
        makeDrill('t1-3-r2-1', 'دَ ذَ', 'da dza', 'd_da_dza'),
        makeDrill('t1-3-r2-2', 'رَ زَ', 'ra za', 'd_ra_za'),
        makeDrill('t1-3-r2-3', 'ذَ رَ', 'dza ra', 'd_dza_ra'),
        makeDrill('t1-3-r2-4', 'زَ دَ', 'za da', 'd_za_da')
      ],
      [
        makeDrill('t1-3-r3-1', 'أَ دَ رَ', 'a da ra', 'd_a_da_ra'),
        makeDrill('t1-3-r3-2', 'بَ ذَ زَ', 'ba dza za', 'd_ba_dza_za'),
        makeDrill('t1-3-r3-3', 'جَ رَ دَ', 'ja ra da', 'd_ja_ra_da')
      ]
    ],
    quizQuestions: makeLetterQuiz(['dal', 'dzal', 'ra', 'zai'], ['dal', 'dzal', 'ra', 'zai']),
    tracingTargets: [
      { label: 'Dal (da)', arabic: 'د', hint: 'Lengkung kecil menghadap ke kiri di atas garis.', audioId: 'h_dal_a' },
      { label: 'Dzal (dza)', arabic: 'ذ', hint: 'Bentuk sama dengan Dal ditambah 1 titik di atas.', audioId: 'h_dzal_a' },
      { label: 'Ra (ra)', arabic: 'ر', hint: 'Garis melengkung landai seperti bulan sabit turun ke bawah garis.', audioId: 'h_ra_a' },
      { label: 'Zai (za)', arabic: 'ز', hint: 'Sama seperti Ra, tambahkan 1 titik di atas.', audioId: 'h_zai_a' }
    ]
  },
  {
    id: 't1-4',
    stageId: 1,
    order: 4,
    title: 'Review: Alif sampai Zai',
    subtitle: 'Uji cepat 11 huruf pertama agar makin mantap sebelum lanjut.',
    estimatedMinutes: 3,
    conceptNote: 'Sesi jeda untuk memastikan mata dan telinga sudah terbiasa membedakan 11 huruf pertama tanpa ragu.',
    studyCards: ['tsa', 'ha', 'kha', 'dzal', 'zai'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-4-r1-1', 'أَ بَ تَ', 'a ba ta', 'd_a_ba_ta'),
        makeDrill('t1-4-r1-2', 'جَ حَ خَ', 'ja ha kha', 'd_ja_ha_kha'),
        makeDrill('t1-4-r1-3', 'دَ ذَ رَ', 'da dza ra', 'd_da_dza_ra')
      ],
      [
        makeDrill('t1-4-r2-1', 'خَ زَ بَ', 'kha za ba', 'd_kha_za_ba'),
        makeDrill('t1-4-r2-2', 'ثَ حَ دَ', 'tsa ha da', 'd_tsa_ha_da'),
        makeDrill('t1-4-r2-3', 'جَ ذَ تَ', 'ja dza ta', 'd_ja_dza_ta')
      ]
    ],
    quizQuestions: makeLetterQuiz(['tsa', 'ha', 'kha', 'dzal', 'ra', 'zai'], ['alif', 'ba', 'ta', 'tsa', 'jim', 'ha', 'kha', 'dal', 'dzal', 'ra', 'zai']),
    tracingTargets: [
      { label: 'Tsa (tsa)', arabic: 'ث', hint: 'Tiga titik di atas perahu.', audioId: 'h_tsa_a' },
      { label: 'Ha (ha)', arabic: 'ح', hint: 'Polos tanpa titik.', audioId: 'h_ha_a' },
      { label: 'Dzal (dza)', arabic: 'ذ', hint: 'Lengkung kecil dengan 1 titik.', audioId: 'h_dzal_a' }
    ]
  },
  {
    id: 't1-5',
    stageId: 1,
    order: 5,
    title: 'Sin, Syin, Shad, Dhad',
    subtitle: 'Pasangan huruf tipis dan tebal yang sering muncul di awal surat.',
    estimatedMinutes: 4,
    conceptNote: 'Sin dan Syin punya tiga gigi kecil dan berbunyi tipis. Shad dan Dhad berbentuk kepala lonjong dengan bunyi tebal yang bergema di mulut.',
    studyCards: ['sin', 'syin', 'shad', 'dhad'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-5-r1-1', 'سَ', 'sa', 'h_sin_a'),
        makeDrill('t1-5-r1-2', 'شَ', 'sya', 'h_syin_a'),
        makeDrill('t1-5-r1-3', 'صَ', 'sha', 'h_shad_a'),
        makeDrill('t1-5-r1-4', 'ضَ', 'dha', 'h_dhad_a')
      ],
      [
        makeDrill('t1-5-r2-1', 'سَ شَ', 'sa sya', 'd_sa_sya'),
        makeDrill('t1-5-r2-2', 'صَ ضَ', 'sha dha', 'd_sha_dha'),
        makeDrill('t1-5-r2-3', 'سَ صَ', 'sa sha', 'd_sa_sha'),
        makeDrill('t1-5-r2-4', 'ضَ شَ', 'dha sya', 'd_dha_sya')
      ]
    ],
    quizQuestions: makeLetterQuiz(['sin', 'syin', 'shad', 'dhad'], ['sin', 'syin', 'shad', 'dhad']),
    tracingTargets: [
      { label: 'Sin (sa)', arabic: 'س', hint: 'Buat dua lengkungan gigi kecil lalu mangkuk besar tanpa titik.', audioId: 'h_sin_a' },
      { label: 'Syin (sya)', arabic: 'ش', hint: 'Sama seperti Sin dengan 3 titik di atas.', audioId: 'h_syin_a' },
      { label: 'Shad (sha)', arabic: 'ص', hint: 'Kepala lonjong tertutup lalu mangkuk besar tanpa titik.', audioId: 'h_shad_a' },
      { label: 'Dhad (dha)', arabic: 'ض', hint: 'Sama seperti Shad dengan 1 titik di atas kepala.', audioId: 'h_dhad_a' }
    ]
  },
  {
    id: 't1-6',
    stageId: 1,
    order: 6,
    title: "Tha, Zha, 'Ain, Ghain",
    subtitle: 'Dua huruf bertiang tebal dan dua huruf tenggorokan bulat.',
    estimatedMinutes: 4,
    conceptNote: "Tha dan Zha punya tiang tegak di kanan. 'Ain dan Ghain berbentuk dua lengkungan huruf C terbalik bertumpuk.",
    studyCards: ['tha', 'zha', 'ain', 'ghain'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-6-r1-1', 'طَ', 'tha', 'h_tha_a'),
        makeDrill('t1-6-r1-2', 'ظَ', 'zha', 'h_zha_a'),
        makeDrill('t1-6-r1-3', 'عَ', "'a", 'h_ain_a'),
        makeDrill('t1-6-r1-4', 'غَ', 'gha', 'h_ghain_a')
      ],
      [
        makeDrill('t1-6-r2-1', 'طَ ظَ', 'tha zha', 'd_tha_zha'),
        makeDrill('t1-6-r2-2', 'عَ غَ', "'a gha", 'd_a_gha'),
        makeDrill('t1-6-r2-3', 'ظَ عَ', 'zha \'a', 'd_zha_a'),
        makeDrill('t1-6-r2-4', 'غَ طَ', 'gha tha', 'd_gha_tha')
      ]
    ],
    quizQuestions: makeLetterQuiz(['tha', 'zha', 'ain', 'ghain'], ['tha', 'zha', 'ain', 'ghain']),
    tracingTargets: [
      { label: 'Tha (tha)', arabic: 'ط', hint: 'Buat perut lonjong lalu tarik tiang tegak dari atas ke kanan.', audioId: 'h_tha_a' },
      { label: 'Zha (zha)', arabic: 'ظ', hint: 'Sama seperti Tha dengan 1 titik di atas perutnya.', audioId: 'h_zha_a' },
      { label: "'Ain ('a)", arabic: 'ع', hint: 'Kepala setengah lingkaran kecil di atas, lengkungan lebar di bawah.', audioId: 'h_ain_a' },
      { label: 'Ghain (gha)', arabic: 'غ', hint: "Sama seperti 'Ain dengan 1 titik di atas kepala.", audioId: 'h_ghain_a' }
    ]
  },
  {
    id: 't1-7',
    stageId: 1,
    order: 7,
    title: 'Fa, Qaf, Kaf, Lam',
    subtitle: 'Membedakan jumlah titik pada kepala bulat dan huruf tinggi.',
    estimatedMinutes: 4,
    conceptNote: 'Fa bertitik 1 dengan badan datar. Qaf bertitik 2 dengan mangkuk dalam. Kaf dan Lam sama-sama tinggi, tetapi Kaf punya tanda kecil di tengah.',
    studyCards: ['fa', 'qaf', 'kaf', 'lam'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-7-r1-1', 'فَ', 'fa', 'h_fa_a'),
        makeDrill('t1-7-r1-2', 'قَ', 'qa', 'h_qaf_a'),
        makeDrill('t1-7-r1-3', 'كَ', 'ka', 'h_kaf_a'),
        makeDrill('t1-7-r1-4', 'لَ', 'la', 'h_lam_a')
      ],
      [
        makeDrill('t1-7-r2-1', 'فَ قَ', 'fa qa', 'd_fa_qa'),
        makeDrill('t1-7-r2-2', 'كَ لَ', 'ka la', 'd_ka_la'),
        makeDrill('t1-7-r2-3', 'قَ كَ', 'qa ka', 'd_qa_ka'),
        makeDrill('t1-7-r2-4', 'لَ فَ', 'la fa', 'd_la_fa')
      ]
    ],
    quizQuestions: makeLetterQuiz(['fa', 'qaf', 'kaf', 'lam'], ['fa', 'qaf', 'kaf', 'lam']),
    tracingTargets: [
      { label: 'Fa (fa)', arabic: 'ف', hint: 'Kepala bulat kecil, badan datar lebar, 1 titik di atas.', audioId: 'h_fa_a' },
      { label: 'Qaf (qa)', arabic: 'ق', hint: 'Kepala bulat kecil, mangkuk dalam melengkung, 2 titik di atas.', audioId: 'h_qaf_a' },
      { label: 'Kaf (ka)', arabic: 'ك', hint: 'Garis tegak ke bawah lalu datar ke kiri, beri tanda kecil di tengah.', audioId: 'h_kaf_a' },
      { label: 'Lam (la)', arabic: 'ل', hint: 'Garis tegak lurus lalu melengkung lembut di bawah garis.', audioId: 'h_lam_a' }
    ]
  },
  {
    id: 't1-8',
    stageId: 1,
    order: 8,
    title: 'Mim, Nun, Wau',
    subtitle: 'Tiga huruf yang paling sering hadir dalam kata sehari-hari.',
    estimatedMinutes: 3,
    conceptNote: 'Mim punya kepala bulat kecil tanpa titik. Nun berupa mangkuk setengah lingkaran dengan 1 titik di tengah atas. Wau punya ekor melengkung ke bawah.',
    studyCards: ['mim', 'nun', 'wau'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-8-r1-1', 'مَ', 'ma', 'h_mim_a'),
        makeDrill('t1-8-r1-2', 'نَ', 'na', 'h_nun_a'),
        makeDrill('t1-8-r1-3', 'وَ', 'wa', 'h_wau_a')
      ],
      [
        makeDrill('t1-8-r2-1', 'مَ نَ', 'ma na', 'd_ma_na'),
        makeDrill('t1-8-r2-2', 'نَ وَ', 'na wa', 'd_na_wa'),
        makeDrill('t1-8-r2-3', 'وَ مَ', 'wa ma', 'd_wa_ma')
      ]
    ],
    quizQuestions: makeLetterQuiz(['mim', 'nun', 'wau', 'lam'], ['mim', 'nun', 'wau', 'lam', 'fa']),
    tracingTargets: [
      { label: 'Mim (ma)', arabic: 'م', hint: 'Lingkaran kecil lalu tarik ekor lurus ke bawah.', audioId: 'h_mim_a' },
      { label: 'Nun (na)', arabic: 'ن', hint: 'Mangkuk bundar dengan 1 titik di tengah.', audioId: 'h_nun_a' },
      { label: 'Wau (wa)', arabic: 'و', hint: 'Kepala bulat lalu ekor melengkung seperti Ra.', audioId: 'h_wau_a' }
    ]
  },
  {
    id: 't1-9',
    stageId: 1,
    order: 9,
    title: 'Ha Besar & Ya',
    subtitle: 'Dua huruf penutup urutan Hijaiyah.',
    estimatedMinutes: 3,
    conceptNote: 'Ha besar diucapkan ringan seperti huruf h biasa. Ya memiliki dua titik di bawah lengkungannya.',
    studyCards: ['ha_besar', 'ya'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-9-r1-1', 'هَ', 'ha', 'h_habesar_a'),
        makeDrill('t1-9-r1-2', 'يَ', 'ya', 'h_ya_a')
      ],
      [
        makeDrill('t1-9-r2-1', 'هَ يَ', 'ha ya', 'd_ha_ya'),
        makeDrill('t1-9-r2-2', 'مَ هَ', 'ma ha', 'd_ma_ha'),
        makeDrill('t1-9-r2-3', 'يَ نَ', 'ya na', 'd_ya_na')
      ]
    ],
    quizQuestions: makeLetterQuiz(['ha_besar', 'ya', 'ha', 'ta'], ['ha_besar', 'ya', 'ha', 'ta', 'nun']),
    tracingTargets: [
      { label: 'Ha Besar (ha)', arabic: 'ه', hint: 'Lengkung bulat tertutup seperti simpul lembut.', audioId: 'h_habesar_a' },
      { label: 'Ya (ya)', arabic: 'ي', hint: 'Bentuk lengkung S mendatar dengan 2 titik di bawah.', audioId: 'h_ya_a' }
    ]
  },
  {
    id: 't1-10',
    stageId: 1,
    order: 10,
    title: 'Evaluasi 28 Huruf Hijaiyah',
    subtitle: 'Pemantapan menyeluruh dari Alif hingga Ya sebelum masuk harakat baru.',
    estimatedMinutes: 5,
    conceptNote: 'Coba matikan toggle huruf Latin di tab Latihan Baca untuk mengetes seberapa lancar matamu mengenali seluruh 28 huruf Hijaiyah.',
    studyCards: ['shad', 'dhad', 'tha', 'ain', 'qaf', 'ha_besar'].map(cardFromLetter),
    iqroRows: [
      [
        makeDrill('t1-10-r1-1', 'سَ صَ شَ', 'sa sha sya', 'd_sa_sha_sya'),
        makeDrill('t1-10-r1-2', 'طَ ضَ ظَ', 'tha dha zha', 'd_tha_dha_zha'),
        makeDrill('t1-10-r1-3', 'عَ غَ حَ', "'a gha ha", 'd_a_gha_ha')
      ],
      [
        makeDrill('t1-10-r2-1', 'فَ قَ كَ', 'fa qa ka', 'd_fa_qa_ka'),
        makeDrill('t1-10-r2-2', 'لَ مَ نَ', 'la ma na', 'd_la_ma_na'),
        makeDrill('t1-10-r2-3', 'وَ هَ يَ', 'wa ha ya', 'd_wa_ha_ya')
      ]
    ],
    quizQuestions: makeLetterQuiz(
      ['shad', 'dhad', 'ain', 'ghain', 'qaf', 'ha_besar'],
      HIJAIYAH_LETTERS.map((l) => l.id)
    ),
    tracingTargets: [
      { label: 'Shad (sha)', arabic: 'ص', hint: 'Kepala lonjong tanpa titik.', audioId: 'h_shad_a' },
      { label: "'Ain ('a)", arabic: 'ع', hint: 'Dua lengkungan menghadap kanan.', audioId: 'h_ain_a' },
      { label: 'Qaf (qa)', arabic: 'ق', hint: 'Mangkuk dalam dengan 2 titik di atas.', audioId: 'h_qaf_a' }
    ]
  },
  // ================= TAHAP 2 =================
  {
    id: 't2-1',
    stageId: 2,
    order: 1,
    title: 'Kasrah: Bunyi "i"',
    subtitle: 'Garis miring kecil di bawah huruf mengubah bunyi menjadi "i".',
    estimatedMinutes: 4,
    conceptNote: 'Kasrah selalu diletakkan di bawah huruf. Saat melihat garis di bawah, tarik sedikit sudut bibir ke samping seperti mengucapkan "i".',
    studyCards: [
      { id: 'c-kasrah-a', arabic: 'إِ', latin: 'i', title: 'Alif Kasrah (i)', tip: 'Pada Alif berharakat kasrah, hamzah kecil ikut turun ke bawah batang Alif.', audioId: 'h_alif_i', reviewRefId: 'h_alif_i' },
      { id: 'c-kasrah-b', arabic: 'بِ', latin: 'bi', title: 'Ba Kasrah (bi)', tip: 'Harakat kasrah berada di bawah titik Ba.', audioId: 'h_ba_i', reviewRefId: 'h_ba_i' },
      { id: 'c-kasrah-t', arabic: 'تِ', latin: 'ti', title: 'Ta Kasrah (ti)', tip: 'Dua titik tetap di atas, garis kasrah di bawah.', audioId: 'h_ta_i', reviewRefId: 'h_ta_i' },
      { id: 'c-kasrah-s', arabic: 'سِ', latin: 'si', title: 'Sin Kasrah (si)', tip: 'Ucapkan "si" tipis dan jernih.', audioId: 'h_sin_i', reviewRefId: 'h_sin_i' }
    ],
    iqroRows: [
      [
        makeDrill('t2-1-r1-1', 'إِ', 'i', 'h_alif_i'),
        makeDrill('t2-1-r1-2', 'بِ', 'bi', 'h_ba_i'),
        makeDrill('t2-1-r1-3', 'تِ', 'ti', 'h_ta_i'),
        makeDrill('t2-1-r1-4', 'ثِ', 'tsi', 'h_tsa_i')
      ],
      [
        makeDrill('t2-1-r2-1', 'جِ', 'ji', 'h_jim_i'),
        makeDrill('t2-1-r2-2', 'حِ', 'hi', 'h_ha_i'),
        makeDrill('t2-1-r2-3', 'دِ', 'di', 'h_dal_i'),
        makeDrill('t2-1-r2-4', 'رِ', 'ri', 'h_ra_i')
      ],
      [
        makeDrill('t2-1-r3-1', 'بَ بِ', 'ba bi', 'd_ba_bi'),
        makeDrill('t2-1-r3-2', 'تَ تِ', 'ta ti', 'd_ta_ti'),
        makeDrill('t2-1-r3-3', 'سَ سِ', 'sa si', 'd_sa_si'),
        makeDrill('t2-1-r3-4', 'مَ مِ', 'ma mi', 'd_ma_mi')
      ]
    ],
    quizQuestions: [
      {
        id: 't2-1-q1',
        type: 'audio_to_arabic',
        prompt: 'Dengar suara ini, pilih huruf berharakat kasrah yang tepat.',
        audioId: 'h_ba_i',
        options: [
          { id: 'ba_a', label: 'Fathah', arabic: 'بَ' },
          { id: 'ba_i', label: 'Kasrah', arabic: 'بِ' },
          { id: 'ta_i', label: 'Kasrah', arabic: 'تِ' },
          { id: 'nun_i', label: 'Kasrah', arabic: 'نِ' }
        ],
        correctOptionId: 'ba_i',
        explanation: 'Garis di bawah Ba (بِ) dibaca "bi".',
        reviewItem: { id: 'h_ba_i', arabic: 'بِ', latin: 'bi', audioId: 'h_ba_i', hint: 'Kasrah selalu di bawah huruf.' }
      },
      {
        id: 't2-1-q2',
        type: 'arabic_to_latin',
        prompt: 'Apa bunyi huruf berikut?',
        arabicDisplay: 'رِ',
        audioId: 'h_ra_i',
        options: [
          { id: 'ra', label: 'ra' },
          { id: 'ri', label: 'ri' },
          { id: 'zi', label: 'zi' },
          { id: 'di', label: 'di' }
        ],
        correctOptionId: 'ri',
        explanation: 'Huruf Ra dengan garis kasrah di bawah dibaca "ri".',
        reviewItem: { id: 'h_ra_i', arabic: 'رِ', latin: 'ri', audioId: 'h_ra_i', hint: 'Ra polos tanpa titik, kasrah di bawah.' }
      },
      {
        id: 't2-1-q3',
        type: 'audio_to_arabic',
        prompt: 'Pilih tulisan yang sesuai dengan bunyi yang diputar.',
        audioId: 'h_sin_i',
        options: [
          { id: 'si', label: 'Sin', arabic: 'سِ' },
          { id: 'syi', label: 'Syin', arabic: 'شِ' },
          { id: 'sa', label: 'Sin', arabic: 'سَ' },
          { id: 'shi', label: 'Shad', arabic: 'صِ' }
        ],
        correctOptionId: 'si',
        explanation: 'سِ adalah huruf Sin berharakat kasrah, dibaca "si".',
        reviewItem: { id: 'h_sin_i', arabic: 'سِ', latin: 'si', audioId: 'h_sin_i', hint: 'Tiga gigi tanpa titik dengan garis di bawah.' }
      },
      {
        id: 't2-1-q4',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana cara membaca huruf ini?',
        arabicDisplay: 'مِ',
        audioId: 'h_mim_i',
        options: [
          { id: 'mi', label: 'mi' },
          { id: 'ma', label: 'ma' },
          { id: 'ni', label: 'ni' },
          { id: 'li', label: 'li' }
        ],
        correctOptionId: 'mi',
        explanation: 'Mim berharakat kasrah dibaca "mi".',
        reviewItem: { id: 'h_mim_i', arabic: 'مِ', latin: 'mi', audioId: 'h_mim_i', hint: 'Bulatan kecil Mim dengan kasrah di bawah.' }
      }
    ],
    tracingTargets: [
      { label: 'Ba Kasrah (bi)', arabic: 'بِ', hint: 'Tulis Ba, 1 titik di bawah, lalu garis miring kasrah di bawahnya.', audioId: 'h_ba_i' },
      { label: 'Sin Kasrah (si)', arabic: 'سِ', hint: 'Tulis Sin, lalu tambahkan garis kasrah di bawah mangkuknya.', audioId: 'h_sin_i' }
    ]
  },
  {
    id: 't2-2',
    stageId: 2,
    order: 2,
    title: 'Dhammah: Bunyi "u"',
    subtitle: 'Tanda seperti huruf wau kecil di atas menghasilkan bunyi "u".',
    estimatedMinutes: 4,
    conceptNote: 'Dhammah berbentuk seperti koma kecil berkepala bulat di atas huruf. Saat membacanya, bulatkan kedua bibir membentuk bunyi "u".',
    studyCards: [
      { id: 'c-dhammah-a', arabic: 'أُ', latin: 'u', title: 'Alif Dhammah (u)', tip: 'Bulatkan bibir lembut saat mengucapkan "u".', audioId: 'h_alif_u', reviewRefId: 'h_alif_u' },
      { id: 'c-dhammah-b', arabic: 'بُ', latin: 'bu', title: 'Ba Dhammah (bu)', tip: 'Tanda dhammah duduk tepat di atas huruf Ba.', audioId: 'h_ba_u', reviewRefId: 'h_ba_u' },
      { id: 'c-dhammah-n', arabic: 'نُ', latin: 'nu', title: 'Nun Dhammah (nu)', tip: 'Pastikan titik Nun tetap terlihat di bawah tanda dhammah.', audioId: 'h_nun_u', reviewRefId: 'h_nun_u' },
      { id: 'c-dhammah-y', arabic: 'يُ', latin: 'yu', title: 'Ya Dhammah (yu)', tip: 'Dua titik Ya tetap di bawah, dhammah di atas.', audioId: 'h_ya_u', reviewRefId: 'h_ya_u' }
    ],
    iqroRows: [
      [
        makeDrill('t2-2-r1-1', 'أُ', 'u', 'h_alif_u'),
        makeDrill('t2-2-r1-2', 'بُ', 'bu', 'h_ba_u'),
        makeDrill('t2-2-r1-3', 'تُ', 'tu', 'h_ta_u'),
        makeDrill('t2-2-r1-4', 'ثُ', 'tsu', 'h_tsa_u')
      ],
      [
        makeDrill('t2-2-r2-1', 'جُ', 'ju', 'h_jim_u'),
        makeDrill('t2-2-r2-2', 'حُ', 'hu', 'h_ha_u'),
        makeDrill('t2-2-r2-3', 'دُ', 'du', 'h_dal_u'),
        makeDrill('t2-2-r2-4', 'رُ', 'ru', 'h_ra_u')
      ],
      [
        makeDrill('t2-2-r3-1', 'بَ بِ بُ', 'ba bi bu', 'd_ba_bi_bu'),
        makeDrill('t2-2-r3-2', 'تَ تِ تُ', 'ta ti tu', 'd_ta_ti_tu'),
        makeDrill('t2-2-r3-3', 'سَ سِ سُ', 'sa si su', 'd_sa_si_su')
      ]
    ],
    quizQuestions: [
      {
        id: 't2-2-q1',
        type: 'audio_to_arabic',
        prompt: 'Pilih huruf dengan bunyi yang kamu dengar.',
        audioId: 'h_nun_u',
        options: [
          { id: 'nu', label: 'Nun', arabic: 'نُ' },
          { id: 'ni', label: 'Nun', arabic: 'نِ' },
          { id: 'bu', label: 'Ba', arabic: 'بُ' },
          { id: 'na', label: 'Nun', arabic: 'نَ' }
        ],
        correctOptionId: 'nu',
        explanation: 'نُ adalah huruf Nun dengan dhammah, dibaca "nu".',
        reviewItem: { id: 'h_nun_u', arabic: 'نُ', latin: 'nu', audioId: 'h_nun_u', hint: 'Nun punya 1 titik di atas mangkuk.' }
      },
      {
        id: 't2-2-q2',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana cara membaca huruf ini?',
        arabicDisplay: 'دُ',
        audioId: 'h_dal_u',
        options: [
          { id: 'da', label: 'da' },
          { id: 'di', label: 'di' },
          { id: 'du', label: 'du' },
          { id: 'dzu', label: 'dzu' }
        ],
        correctOptionId: 'du',
        explanation: 'Huruf Dal berharakat dhammah dibaca "du".',
        reviewItem: { id: 'h_dal_u', arabic: 'دُ', latin: 'du', audioId: 'h_dal_u', hint: 'Tanda dhammah di atas menghasilkan bunyi u.' }
      },
      {
        id: 't2-2-q3',
        type: 'audio_to_arabic',
        prompt: 'Manakah tulisan yang berbunyi "u"?',
        audioId: 'h_alif_u',
        options: [
          { id: 'a', label: 'Alif', arabic: 'أَ' },
          { id: 'i', label: 'Alif', arabic: 'إِ' },
          { id: 'u', label: 'Alif', arabic: 'أُ' },
          { id: 'wu', label: 'Wau', arabic: 'وُ' }
        ],
        correctOptionId: 'u',
        explanation: 'أُ dibaca "u" karena memakai tanda dhammah.',
        reviewItem: { id: 'h_alif_u', arabic: 'أُ', latin: 'u', audioId: 'h_alif_u', hint: 'Hamzah di atas dengan dhammah.' }
      },
      {
        id: 't2-2-q4',
        type: 'arabic_to_latin',
        prompt: 'Bacaan yang tepat untuk huruf berikut adalah:',
        arabicDisplay: 'يُ',
        audioId: 'h_ya_u',
        options: [
          { id: 'tu', label: 'tu' },
          { id: 'yu', label: 'yu' },
          { id: 'ya', label: 'ya' },
          { id: 'yi', label: 'yi' }
        ],
        correctOptionId: 'yu',
        explanation: 'Dua titik di bawah menandakan Ya, ditambah dhammah menjadi "yu".',
        reviewItem: { id: 'h_ya_u', arabic: 'يُ', latin: 'yu', audioId: 'h_ya_u', hint: 'Titik dua di bawah adalah Ya.' }
      }
    ],
    tracingTargets: [
      { label: 'Ba Dhammah (bu)', arabic: 'بُ', hint: 'Tulis Ba lalu tanda dhammah kecil di atasnya.', audioId: 'h_ba_u' },
      { label: 'Nun Dhammah (nu)', arabic: 'نُ', hint: 'Mangkuk Nun dengan 1 titik dan dhammah di atas.', audioId: 'h_nun_u' }
    ]
  },
  {
    id: 't2-3',
    stageId: 2,
    order: 3,
    title: 'Gabungan 3 Huruf Terpisah',
    subtitle: 'Membaca rangkaian pendek dari kanan ke kiri dengan ketukan rata.',
    estimatedMinutes: 4,
    conceptNote: 'Bahasa Arab selalu dibaca dari kanan ke kiri. Jaga ketukan tiap huruf tetap pendek dan sama panjang (1 ketukan).',
    studyCards: [
      { id: 'c-t23-1', arabic: 'كَ تَ بَ', latin: 'ka ta ba', title: 'ka - ta - ba', tip: 'Mulai dari kanan: Kaf (ka), lalu Ta (ta), lalu Ba (ba).', audioId: 'w_kataba', reviewRefId: 'w_kataba' },
      { id: 'c-t23-2', arabic: 'عَ لِ مَ', latin: "'a li ma", title: "'a - li - ma", tip: "Perhatikan perpindahan dari fathah ke kasrah pada huruf Lam (li).", audioId: 'w_alima', reviewRefId: 'w_alima' },
      { id: 'c-t23-3', arabic: 'قُ رِ أَ', latin: 'qu ri a', title: 'qu - ri - a', tip: 'Tiga harakat sekaligus: dhammah (u), kasrah (i), lalu fathah (a).', audioId: 'w_quria', reviewRefId: 'w_quria' }
    ],
    iqroRows: [
      [
        makeDrill('t2-3-r1-1', 'كَ تَ بَ', 'ka ta ba', 'w_kataba'),
        makeDrill('t2-3-r1-2', 'عَ لِ مَ', "'a li ma", 'w_alima'),
        makeDrill('t2-3-r1-3', 'قُ رِ أَ', 'qu ri a', 'w_quria')
      ],
      [
        makeDrill('t2-3-r2-1', 'حَ سُ نَ', 'ha su na', 'w_hasuna'),
        makeDrill('t2-3-r2-2', 'فُ تِ حَ', 'fu ti ha', 'w_futiha'),
        makeDrill('t2-3-r2-3', 'رُ زِ قَ', 'ru zi qa', 'w_ruziqa')
      ]
    ],
    quizQuestions: [
      {
        id: 't2-3-q1',
        type: 'arabic_to_latin',
        prompt: 'Baca rangkaian ini dari kanan ke kiri.',
        arabicDisplay: 'كَ تَ بَ',
        audioId: 'w_kataba',
        options: [
          { id: 'kataba', label: 'ka ta ba' },
          { id: 'bataka', label: 'ba ta ka' },
          { id: 'kutiba', label: 'ku ti ba' },
          { id: 'katibi', label: 'ka ti bi' }
        ],
        correctOptionId: 'kataba',
        explanation: 'Dari kanan ke kiri: Kaf (ka), Ta (ta), Ba (ba).',
        reviewItem: { id: 'w_kataba', arabic: 'كَتَبَ', latin: 'ka ta ba', audioId: 'w_kataba', hint: 'Selalu baca mulai dari sisi kanan.' }
      },
      {
        id: 't2-3-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih susunan yang terdengar di audio.',
        audioId: 'w_futiha',
        options: [
          { id: 'futiha', label: 'fu ti ha', arabic: 'فُ تِ حَ' },
          { id: 'fataha', label: 'fa ta ha', arabic: 'فَ تَ حَ' },
          { id: 'kataba', label: 'ka ta ba', arabic: 'كَ تَ بَ' },
          { id: 'ruziqa', label: 'ru zi qa', arabic: 'رُ زِ قَ' }
        ],
        correctOptionId: 'futiha',
        explanation: 'فُ تِ حَ dibaca "fu ti ha".',
        reviewItem: { id: 'w_futiha', arabic: 'فُتِحَ', latin: 'fu ti ha', audioId: 'w_futiha', hint: 'Fa dhammah, Ta kasrah, Ha fathah.' }
      },
      {
        id: 't2-3-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bunyi bacaan ini?',
        arabicDisplay: 'قُ رِ أَ',
        audioId: 'w_quria',
        options: [
          { id: 'qaraa', label: 'qa ra a' },
          { id: 'quria', label: 'qu ri a' },
          { id: 'ruziqa', label: 'ru zi qa' },
          { id: 'qirua', label: 'qi ru a' }
        ],
        correctOptionId: 'quria',
        explanation: 'قُ (qu) + رِ (ri) + أَ (a) dibaca "qu ri a".',
        reviewItem: { id: 'w_quria', arabic: 'قُرِأَ', latin: 'qu ri a', audioId: 'w_quria', hint: 'Perhatikan urutan dhammah, kasrah, fathah.' }
      },
      {
        id: 't2-3-q4',
        type: 'audio_to_arabic',
        prompt: 'Dengar dan pilih kata yang tepat.',
        audioId: 'w_hasuna',
        options: [
          { id: 'hasuna', label: 'ha su na', arabic: 'حَ سُ نَ' },
          { id: 'alima', label: "'a li ma", arabic: 'عَ لِ مَ' },
          { id: 'ruziqa', label: 'ru zi qa', arabic: 'رُ زِ قَ' },
          { id: 'quria', label: 'qu ri a', arabic: 'قُ رِ أَ' }
        ],
        correctOptionId: 'hasuna',
        explanation: 'حَ سُ نَ dibaca "ha su na".',
        reviewItem: { id: 'w_hasuna', arabic: 'حَسُنَ', latin: 'ha su na', audioId: 'w_hasuna', hint: 'Ha fathah, Sin dhammah, Nun fathah.' }
      }
    ],
    tracingTargets: [
      { label: 'ka ta ba', arabic: 'كتب', hint: 'Tulis berurutan dari kanan: Kaf, Ta, lalu Ba.', audioId: 'w_kataba' }
    ]
  },
  // ================= TAHAP 3 =================
  {
    id: 't3-1',
    stageId: 3,
    order: 1,
    title: 'Huruf Perahu & Lengkung Saat Disambung',
    subtitle: 'Ekor huruf dipotong agar bisa bergandengan mulus menjadi kata.',
    estimatedMinutes: 4,
    conceptNote: 'Saat huruf hijaiyah disambung, biasanya cukup bagian kepala dan titiknya saja yang tersisa. Huruf terakhir kembali ke bentuk penuhnya.',
    studyCards: [
      { id: 'c-t31-1', arabic: 'ثَبَتَ', latin: 'tsa ba ta', title: 'ثَ + بَ + تَ', tip: 'Ketiga huruf perahu cukup dikenali dari titiknya: 3 di atas, 1 di bawah, 2 di atas.', forms: HIJAIYAH_BY_ID['ba'].forms, audioId: 'w_tsabata', reviewRefId: 'w_tsabata' },
      { id: 'c-t31-2', arabic: 'نَبَتَ', latin: 'na ba ta', title: 'نَ + بَ + تَ', tip: 'Di awal kata, Nun kehilangan mangkuknya dan tinggal 1 titik di atas.', forms: HIJAIYAH_BY_ID['nun'].forms, audioId: 'w_nabata', reviewRefId: 'w_nabata' },
      { id: 'c-t31-3', arabic: 'جَمَعَ', latin: "ja ma 'a", title: 'جَ + مَ + عَ', tip: "Jim menyambung ke kiri; kepala 'Ain di akhir kata berubah tertutup.", forms: HIJAIYAH_BY_ID['jim'].forms, audioId: 'w_jamaa', reviewRefId: 'w_jamaa' }
    ],
    iqroRows: [
      [
        makeDrill('t3-1-r1-1', 'بَتَ', 'ba ta', 'w_bata'),
        makeDrill('t3-1-r1-2', 'ثَبَتَ', 'tsa ba ta', 'w_tsabata'),
        makeDrill('t3-1-r1-3', 'نَبَتَ', 'na ba ta', 'w_nabata')
      ],
      [
        makeDrill('t3-1-r2-1', 'جَمَعَ', "ja ma 'a", 'w_jamaa'),
        makeDrill('t3-1-r2-2', 'سَحَبَ', 'sa ha ba', 'w_sahaba'),
        makeDrill('t3-1-r2-3', 'جَلَسَ', 'ja la sa', 'w_jalasa')
      ]
    ],
    quizQuestions: [
      {
        id: 't3-1-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan titik setiap huruf sambung ini.',
        arabicDisplay: 'ثَبَتَ',
        audioId: 'w_tsabata',
        options: [
          { id: 'tsabata', label: 'tsa ba ta' },
          { id: 'nabata', label: 'na ba ta' },
          { id: 'tabata', label: 'ta ba ta' },
          { id: 'basata', label: 'ba sa ta' }
        ],
        correctOptionId: 'tsabata',
        explanation: '3 titik di atas (Tsa), 1 di bawah (Ba), 2 di atas (Ta): "tsa ba ta".',
        reviewItem: { id: 'w_tsabata', arabic: 'ثَبَتَ', latin: 'tsa ba ta', audioId: 'w_tsabata', hint: 'Hitung titik dari kanan ke kiri.' }
      },
      {
        id: 't3-1-q2',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata sambung berikut?',
        arabicDisplay: 'نَبَتَ',
        audioId: 'w_nabata',
        options: [
          { id: 'tsabata', label: 'tsa ba ta' },
          { id: 'nabata', label: 'na ba ta' },
          { id: 'banata', label: 'ba na ta' },
          { id: 'tabana', label: 'ta ba na' }
        ],
        correctOptionId: 'nabata',
        explanation: '1 titik di atas (Nun), 1 di bawah (Ba), 2 di atas (Ta): "na ba ta".',
        reviewItem: { id: 'w_nabata', arabic: 'نَبَتَ', latin: 'na ba ta', audioId: 'w_nabata', hint: 'Nun di awal kata punya 1 titik di atas.' }
      },
      {
        id: 't3-1-q3',
        type: 'audio_to_arabic',
        prompt: 'Pilih kata yang sesuai dengan bacaan audio.',
        audioId: 'w_sahaba',
        options: [
          { id: 'sahaba', label: 'sa ha ba', arabic: 'سَحَبَ' },
          { id: 'jamaa', label: "ja ma 'a", arabic: 'جَمَعَ' },
          { id: 'jalasa', label: 'ja la sa', arabic: 'جَلَسَ' },
          { id: 'nabata', label: 'na ba ta', arabic: 'نَبَتَ' }
        ],
        correctOptionId: 'sahaba',
        explanation: 'سَحَبَ dibaca "sa ha ba".',
        reviewItem: { id: 'w_sahaba', arabic: 'سَحَبَ', latin: 'sa ha ba', audioId: 'w_sahaba', hint: 'Sin di awal, Ha polos di tengah, Ba di akhir.' }
      },
      {
        id: 't3-1-q4',
        type: 'audio_to_arabic',
        prompt: 'Manakah tulisan yang berbunyi "ja la sa"?',
        audioId: 'w_jalasa',
        options: [
          { id: 'jalasa', label: 'ja la sa', arabic: 'جَلَسَ' },
          { id: 'sahaba', label: 'sa ha ba', arabic: 'سَحَبَ' },
          { id: 'jamaa', label: "ja ma 'a", arabic: 'جَمَعَ' },
          { id: 'tsabata', label: 'tsa ba ta', arabic: 'ثَبَتَ' }
        ],
        correctOptionId: 'jalasa',
        explanation: 'جَلَسَ terdiri dari Jim, Lam tinggi di tengah, dan Sin di akhir.',
        reviewItem: { id: 'w_jalasa', arabic: 'جَلَسَ', latin: 'ja la sa', audioId: 'w_jalasa', hint: 'Huruf tinggi di tengah yang menyambung ke kiri adalah Lam.' }
      }
    ],
    tracingTargets: [
      { label: 'na ba ta', arabic: 'نبت', hint: 'Satu tarikan sambung: 1 titik atas, 1 bawah, 2 atas.', audioId: 'w_nabata' }
    ]
  },
  {
    id: 't3-2',
    stageId: 3,
    order: 2,
    title: 'Enam Huruf Pemutus (ا د ذ ر ز و)',
    subtitle: 'Huruf ini mau disambung dari kanan, tapi menolak sambung ke kiri.',
    estimatedMinutes: 4,
    conceptNote: 'Hafalkan 6 huruf pemutus: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Wau (و). Jadi wajar jika di dalam satu kata ada celah terputus setelah keenam huruf ini.',
    studyCards: [
      { id: 'c-t32-1', arabic: 'وَجَدَ', latin: 'wa ja da', title: 'Wau memutus ke kiri', tip: 'Wau berdiri terpisah dari Jim, tetapi Jim menyambung ke Dal.', forms: HIJAIYAH_BY_ID['wau'].forms, audioId: 'w_wajada', reviewRefId: 'w_wajada' },
      { id: 'c-t32-2', arabic: 'دَرَسَ', latin: 'da ra sa', title: 'Dal dan Ra sama-sama pemutus', tip: 'Karena Dal dan Ra pemutus, ketiga huruf di kata ini berdiri sendiri-sendiri.', forms: HIJAIYAH_BY_ID['dal'].forms, audioId: 'w_darasa', reviewRefId: 'w_darasa' },
      { id: 'c-t32-3', arabic: 'أَخَذَ', latin: 'a kha dza', title: 'Alif memutus ke kiri', tip: 'Alif tidak menyambung ke Kha; Kha menyambung ke Dzal.', forms: HIJAIYAH_BY_ID['alif'].forms, audioId: 'w_akhadza', reviewRefId: 'w_akhadza' }
    ],
    iqroRows: [
      [
        makeDrill('t3-2-r1-1', 'وَجَدَ', 'wa ja da', 'w_wajada'),
        makeDrill('t3-2-r1-2', 'دَرَسَ', 'da ra sa', 'w_darasa'),
        makeDrill('t3-2-r1-3', 'رَزَقَ', 'ra za qa', 'w_razaqa')
      ],
      [
        makeDrill('t3-2-r2-1', 'ذَهَبَ', 'dza ha ba', 'w_dzahaba'),
        makeDrill('t3-2-r2-2', 'أَخَذَ', 'a kha dza', 'w_akhadza'),
        makeDrill('t3-2-r2-3', 'وَرَدَ', 'wa ra da', 'w_warada')
      ]
    ],
    quizQuestions: [
      {
        id: 't3-2-q1',
        type: 'arabic_to_latin',
        prompt: 'Baca kata ini dengan teliti.',
        arabicDisplay: 'وَجَدَ',
        audioId: 'w_wajada',
        options: [
          { id: 'wajada', label: 'wa ja da' },
          { id: 'darasa', label: 'da ra sa' },
          { id: 'warada', label: 'wa ra da' },
          { id: 'razaqa', label: 'ra za qa' }
        ],
        correctOptionId: 'wajada',
        explanation: 'Wau (wa) terputus, lalu Jim-Dal menyambung (ja da): "wa ja da".',
        reviewItem: { id: 'w_wajada', arabic: 'وَجَدَ', latin: 'wa ja da', audioId: 'w_wajada', hint: 'Wau adalah salah satu dari 6 huruf pemutus.' }
      },
      {
        id: 't3-2-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih tulisan yang berbunyi "ra za qa".',
        audioId: 'w_razaqa',
        options: [
          { id: 'razaqa', label: 'ra za qa', arabic: 'رَزَقَ' },
          { id: 'darasa', label: 'da ra sa', arabic: 'دَرَسَ' },
          { id: 'dzahaba', label: 'dza ha ba', arabic: 'ذَهَبَ' },
          { id: 'warada', label: 'wa ra da', arabic: 'وَرَدَ' }
        ],
        correctOptionId: 'razaqa',
        explanation: 'رَزَقَ terdiri dari Ra, Zai, dan Qaf.',
        reviewItem: { id: 'w_razaqa', arabic: 'رَزَقَ', latin: 'ra za qa', audioId: 'w_razaqa', hint: 'Ra dan Zai tidak menyambung ke kiri.' }
      },
      {
        id: 't3-2-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata berikut?',
        arabicDisplay: 'ذَهَبَ',
        audioId: 'w_dzahaba',
        options: [
          { id: 'dzahaba', label: 'dza ha ba' },
          { id: 'akhadza', label: 'a kha dza' },
          { id: 'sahaba', label: 'sa ha ba' },
          { id: 'wajada', label: 'wa ja da' }
        ],
        correctOptionId: 'dzahaba',
        explanation: 'Dzal (dza) memutus, lalu Ha besar (ha) menyambung ke Ba (ba).',
        reviewItem: { id: 'w_dzahaba', arabic: 'ذَهَبَ', latin: 'dza ha ba', audioId: 'w_dzahaba', hint: 'Dzal di awal, simpul Ha besar di tengah.' }
      }
    ],
    tracingTargets: [
      { label: 'wa ja da', arabic: 'وجد', hint: 'Tulis Wau terpisah, lalu sambung Jim dengan Dal.', audioId: 'w_wajada' }
    ]
  },
  {
    id: 't3-3',
    stageId: 3,
    order: 3,
    title: "Bentuk Khusus (Kaf, Ha, 'Ain, Mim, Lam-Alif)",
    subtitle: 'Mengenali huruf yang berubah bentuk paling drastis saat disambung.',
    estimatedMinutes: 4,
    conceptNote: "Kaf (كـ), Ha besar (ـهـ), dan 'Ain (ـعـ) terlihat cukup berbeda saat berada di tengah kata. Kenali sekali saja, kamu akan mudah membacanya di ayat mana pun.",
    studyCards: [
      { id: 'c-t33-1', arabic: 'كَتَبَ', latin: 'ka ta ba', title: 'Kaf di awal kata (كـ)', tip: 'Kaf di awal atau tengah tidak lagi punya tanda kecil di perut, melainkan garis miring di atas.', forms: HIJAIYAH_BY_ID['kaf'].forms, audioId: 'w_kataba', reviewRefId: 'w_kataba' },
      { id: 'c-t33-2', arabic: 'فَهِمَ', latin: 'fa hi ma', title: 'Ha besar di tengah (ـهـ)', tip: 'Ha besar di tengah terlihat seperti dua bulatan bertumpuk atau pita kecil.', forms: HIJAIYAH_BY_ID['ha_besar'].forms, audioId: 'w_fahima', reviewRefId: 'w_fahima' },
      { id: 'c-t33-3', arabic: 'سَلَامَ', latin: 'sa laa ma', title: 'Lam-Alif (لَا)', tip: 'Saat Lam bertemu Alif, keduanya membentuk huruf silang seperti gunting/pita (لا).', audioId: 'w_salama', reviewRefId: 'w_salama' }
    ],
    iqroRows: [
      [
        makeDrill('t3-3-r1-1', 'كَتَبَ', 'ka ta ba', 'w_kataba'),
        makeDrill('t3-3-r1-2', 'عَلِمَ', "'a li ma", 'w_alima'),
        makeDrill('t3-3-r1-3', 'فَهِمَ', 'fa hi ma', 'w_fahima')
      ],
      [
        makeDrill('t3-3-r2-1', 'شَكَرَ', 'sya ka ra', 'w_syakara'),
        makeDrill('t3-3-r2-2', 'عَمِلَ', "'a mi la", 'w_amila'),
        makeDrill('t3-3-r2-3', 'سَلَامَ', 'sa laa ma', 'w_salama')
      ]
    ],
    quizQuestions: [
      {
        id: 't3-3-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan bentuk Ha besar di tengah kata ini.',
        arabicDisplay: 'فَهِمَ',
        audioId: 'w_fahima',
        options: [
          { id: 'fahima', label: 'fa hi ma' },
          { id: 'alima', label: "'a li ma" },
          { id: 'amila', label: "'a mi la" },
          { id: 'kataba', label: 'ka ta ba' }
        ],
        correctOptionId: 'fahima',
        explanation: 'Fa (fa) + Ha besar kasrah (hi) + Mim (ma) = "fa hi ma".',
        reviewItem: { id: 'w_fahima', arabic: 'فَهِمَ', latin: 'fa hi ma', audioId: 'w_fahima', hint: 'Simpul pita di tengah kata adalah Ha besar.' }
      },
      {
        id: 't3-3-q2',
        type: 'audio_to_arabic',
        prompt: 'Dengar dan pilih tulisan yang benar.',
        audioId: 'w_syakara',
        options: [
          { id: 'syakara', label: 'sya ka ra', arabic: 'شَكَرَ' },
          { id: 'kataba', label: 'ka ta ba', arabic: 'كَتَبَ' },
          { id: 'amila', label: "'a mi la", arabic: 'عَمِلَ' },
          { id: 'salama', label: 'sa laa ma', arabic: 'سَلَامَ' }
        ],
        correctOptionId: 'syakara',
        explanation: 'شَكَرَ terdiri dari Syin, Kaf di tengah, dan Ra.',
        reviewItem: { id: 'w_syakara', arabic: 'شَكَرَ', latin: 'sya ka ra', audioId: 'w_syakara', hint: 'Kaf di tengah tetap punya garis miring di atasnya.' }
      },
      {
        id: 't3-3-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata berikut?',
        arabicDisplay: 'عَمِلَ',
        audioId: 'w_amila',
        options: [
          { id: 'alima', label: "'a li ma" },
          { id: 'amila', label: "'a mi la" },
          { id: 'fahima', label: 'fa hi ma' },
          { id: 'jamaa', label: "ja ma 'a" }
        ],
        correctOptionId: 'amila',
        explanation: "عَ ('a) + مِ (mi) + لَ (la) dibaca \"'a mi la\".",
        reviewItem: { id: 'w_amila', arabic: 'عَمِلَ', latin: "'a mi la", audioId: 'w_amila', hint: 'Perhatikan urutan Mim di tengah lalu Lam di akhir.' }
      }
    ],
    tracingTargets: [
      { label: 'Lam-Alif (laa)', arabic: 'لا', hint: 'Gabungan Lam dan Alif yang menyilang manis di bawah.', audioId: 'w_salama' }
    ]
  },
  // ================= TAHAP 4 =================
  {
    id: 't4-1',
    stageId: 4,
    order: 1,
    title: 'Tanwin (an, in, un)',
    subtitle: 'Garis rangkap yang menambahkan bunyi akhiran "n".',
    estimatedMinutes: 4,
    conceptNote: 'Tanwin mudah dikenali karena bentuknya dobel: Fathatain (ـً = an), Kasratain (ـٍ = in), dan Dhammatain (ـٌ = un).',
    studyCards: [
      { id: 'c-t41-1', arabic: 'عَلِيمًا', latin: "'aliiman", title: 'Fathatain (ـً = an)', tip: 'Biasanya ditemani huruf Alif penyangga di akhir kata, tetapi bunyinya tetap "an" pendek.', audioId: 'w_aliiman', reviewRefId: 'w_aliiman' },
      { id: 'c-t41-2', arabic: 'حَكِيمٍ', latin: 'hakiimin', title: 'Kasratain (ـٍ = in)', tip: 'Dua garis sejajar di bawah huruf akhir menambahkan bunyi "in".', audioId: 'w_hakiimin', reviewRefId: 'w_hakiimin' },
      { id: 'c-t41-3', arabic: 'أَحَدٌ', latin: 'ahadun', title: 'Dhammatain (ـٌ = un)', tip: 'Dua tanda dhammah kecil di atas huruf akhir menghasilkan bunyi "un".', audioId: 'w_ahadun', reviewRefId: 'w_ahadun' }
    ],
    iqroRows: [
      [
        makeDrill('t4-1-r1-1', 'أَحَدٌ', 'ahadun', 'w_ahadun'),
        makeDrill('t4-1-r1-2', 'كِتَابٌ', 'kitaabun', 'w_kitaabun'),
        makeDrill('t4-1-r1-3', 'بَيْتٌ', 'baitun', 'w_baitun')
      ],
      [
        makeDrill('t4-1-r2-1', 'عَلِيمًا', "'aliiman", 'w_aliiman'),
        makeDrill('t4-1-r2-2', 'حَكِيمٍ', 'hakiimin', 'w_hakiimin'),
        makeDrill('t4-1-r2-3', 'رَحِيمٌ', 'rahiimun', 'w_rahiimun')
      ]
    ],
    quizQuestions: [
      {
        id: 't4-1-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan tanda tanwin di akhir kata ini.',
        arabicDisplay: 'أَحَدٌ',
        audioId: 'w_ahadun',
        options: [
          { id: 'ahadun', label: 'ahadun' },
          { id: 'ahadan', label: 'ahadan' },
          { id: 'ahadin', label: 'ahadin' },
          { id: 'ahadu', label: 'ahadu' }
        ],
        correctOptionId: 'ahadun',
        explanation: 'Dhammatain (ـٌ) pada Dal menghasilkan akhiran "dun".',
        reviewItem: { id: 'w_ahadun', arabic: 'أَحَدٌ', latin: 'ahadun', audioId: 'w_ahadun', hint: 'Dhammah dobel = un.' }
      },
      {
        id: 't4-1-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih kata dengan bunyi akhiran yang kamu dengar.',
        audioId: 'w_hakiimin',
        options: [
          { id: 'hakiimin', label: 'hakiimin', arabic: 'حَكِيمٍ' },
          { id: 'aliiman', label: "'aliiman", arabic: 'عَلِيمًا' },
          { id: 'kitaabun', label: 'kitaabun', arabic: 'كِتَابٌ' },
          { id: 'baitun', label: 'baitun', arabic: 'بَيْتٌ' }
        ],
        correctOptionId: 'hakiimin',
        explanation: 'Kasratain (ـٍ) di bawah Mim dibaca "min".',
        reviewItem: { id: 'w_hakiimin', arabic: 'حَكِيمٍ', latin: 'hakiimin', audioId: 'w_hakiimin', hint: 'Dua garis di bawah = in.' }
      },
      {
        id: 't4-1-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata berikut?',
        arabicDisplay: 'عَلِيمًا',
        audioId: 'w_aliiman',
        options: [
          { id: 'aliiman', label: "'aliiman" },
          { id: 'aliimin', label: "'aliimin" },
          { id: 'aliimun', label: "'aliimun" },
          { id: 'aliima', label: "'aliima" }
        ],
        correctOptionId: 'aliiman',
        explanation: 'Fathatain (ـً) di atas Mim dibaca "man".',
        reviewItem: { id: 'w_aliiman', arabic: 'عَلِيمًا', latin: "'aliiman", audioId: 'w_aliiman', hint: 'Dua garis di atas = an.' }
      }
    ],
    tracingTargets: [
      { label: 'ahadun', arabic: 'أحد', hint: 'Tiga huruf pendek: Alif, Ha, Dal.', audioId: 'w_ahadun' }
    ]
  },
  {
    id: 't4-2',
    stageId: 4,
    order: 2,
    title: 'Sukun: Huruf Mati (ـْ)',
    subtitle: 'Lingkaran kecil di atas huruf yang mematikan bunyi vokalnya.',
    estimatedMinutes: 4,
    conceptNote: 'Sukun (ـْ) membuat huruf dibaca mati atau bergabung ke suku kata sebelumnya. Misalnya "mi" + "n" sukun = "min".',
    studyCards: [
      { id: 'c-t42-1', arabic: 'مِنْ', latin: 'min', title: 'Mim kasrah + Nun sukun', tip: 'Tutup suara langsung di huruf "n" tanpa menambah vokal.', audioId: 'w_min', reviewRefId: 'w_min' },
      { id: 'c-t42-2', arabic: 'قُلْ', latin: 'qul', title: 'Qaf dhammah + Lam sukun', tip: 'Tempelkan ujung lidah ke langit-langit atas untuk mematikan Lam.', audioId: 'w_qul', reviewRefId: 'w_qul' },
      { id: 'c-t42-3', arabic: 'أَنْعَمْتَ', latin: "an'amta", title: 'Dua sukun dalam satu kata', tip: 'Baca per suku kata: an - am - ta.', audioId: 'w_anamta', reviewRefId: 'w_anamta' }
    ],
    iqroRows: [
      [
        makeDrill('t4-2-r1-1', 'مِنْ', 'min', 'w_min'),
        makeDrill('t4-2-r1-2', 'عَنْ', "'an", 'w_an'),
        makeDrill('t4-2-r1-3', 'قُلْ', 'qul', 'w_qul'),
        makeDrill('t4-2-r1-4', 'لَمْ', 'lam', 'w_lam')
      ],
      [
        makeDrill('t4-2-r2-1', 'أَنْعَمْتَ', "an'amta", 'w_anamta'),
        makeDrill('t4-2-r2-2', 'يَعْلَمُ', "ya'lamu", 'w_yalamu'),
        makeDrill('t4-2-r2-3', 'الْحَمْدُ', 'alhamdu', 'w_alhamdu')
      ]
    ],
    quizQuestions: [
      {
        id: 't4-2-q1',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata bersukun ini?',
        arabicDisplay: 'قُلْ',
        audioId: 'w_qul',
        options: [
          { id: 'qul', label: 'qul' },
          { id: 'qula', label: 'qula' },
          { id: 'qal', label: 'qal' },
          { id: 'qil', label: 'qil' }
        ],
        correctOptionId: 'qul',
        explanation: 'Qaf dhammah (qu) bertemu Lam sukun (l) dibaca "qul".',
        reviewItem: { id: 'w_qul', arabic: 'قُلْ', latin: 'qul', audioId: 'w_qul', hint: 'Bulatan kecil sukun mematikan huruf Lam.' }
      },
      {
        id: 't4-2-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih kata pendek yang sesuai audio.',
        audioId: 'w_lam',
        options: [
          { id: 'lam', label: 'lam', arabic: 'لَمْ' },
          { id: 'min', label: 'min', arabic: 'مِنْ' },
          { id: 'an', label: "'an", arabic: 'عَنْ' },
          { id: 'qul', label: 'qul', arabic: 'قُلْ' }
        ],
        correctOptionId: 'lam',
        explanation: 'لَمْ dibaca "lam".',
        reviewItem: { id: 'w_lam', arabic: 'لَمْ', latin: 'lam', audioId: 'w_lam', hint: 'Lam fathah bertemu Mim sukun.' }
      },
      {
        id: 't4-2-q3',
        type: 'arabic_to_latin',
        prompt: 'Pecah menjadi suku kata lalu pilih bacaan tepat.',
        arabicDisplay: 'يَعْلَمُ',
        audioId: 'w_yalamu',
        options: [
          { id: 'yalamu', label: "ya'lamu" },
          { id: 'anamta', label: "an'amta" },
          { id: 'alhamdu', label: 'alhamdu' },
          { id: 'alima', label: "'alima" }
        ],
        correctOptionId: 'yalamu',
        explanation: "يَعْ (ya') + لَ (la) + مُ (mu) dibaca \"ya'lamu\".",
        reviewItem: { id: 'w_yalamu', arabic: 'يَعْلَمُ', latin: "ya'lamu", audioId: 'w_yalamu', hint: "'Ain sukun menempel ke suku kata ya." }
      }
    ],
    tracingTargets: [
      { label: 'qul', arabic: 'قل', hint: 'Qaf di awal bersambung langsung dengan Lam di akhir.', audioId: 'w_qul' }
    ]
  },
  {
    id: 't4-3',
    stageId: 4,
    order: 3,
    title: 'Tasydid: Huruf Dobel (ـّ)',
    subtitle: 'Tanda seperti huruf w kecil yang menekan bacaan satu huruf dua kali.',
    estimatedMinutes: 4,
    conceptNote: 'Tasydid (ـّ) berarti huruf tersebut dibaca rangkap: pertama mati, lalu hidup sesuai harakatnya. Contohnya رَبِّ dibaca "rab-bi".',
    studyCards: [
      { id: 'c-t43-1', arabic: 'رَبِّ', latin: 'rabbi', title: 'Ba bertasydid kasrah', tip: 'Tekan sebentar pada huruf Ba: "rab-bi".', audioId: 'w_rabbi', reviewRefId: 'w_rabbi' },
      { id: 'c-t43-2', arabic: 'إِنَّ', latin: 'inna', title: 'Nun bertasydid (dengung)', tip: 'Khusus Nun dan Mim bertasydid, tahan dengungnya sekitar 2 ketukan: "inn-na".', audioId: 'w_inna', reviewRefId: 'w_inna' },
      { id: 'c-t43-3', arabic: 'ثُمَّ', latin: 'tsumma', title: 'Mim bertasydid (dengung)', tip: 'Rapatkan bibir dan tahan dengung Mim sekitar 2 ketukan: "tsumm-ma".', audioId: 'w_tsumma', reviewRefId: 'w_tsumma' }
    ],
    iqroRows: [
      [
        makeDrill('t4-3-r1-1', 'رَبِّ', 'rabbi', 'w_rabbi'),
        makeDrill('t4-3-r1-2', 'إِنَّ', 'inna', 'w_inna'),
        makeDrill('t4-3-r1-3', 'ثُمَّ', 'tsumma', 'w_tsumma')
      ],
      [
        makeDrill('t4-3-r2-1', 'مَكَّةَ', 'makkata', 'w_makkata'),
        makeDrill('t4-3-r2-2', 'جَنَّةٌ', 'jannatun', 'w_jannatun'),
        makeDrill('t4-3-r2-3', 'كُلُّ', 'kullu', 'w_kullu')
      ]
    ],
    quizQuestions: [
      {
        id: 't4-3-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan tanda tasydid pada kata ini.',
        arabicDisplay: 'رَبِّ',
        audioId: 'w_rabbi',
        options: [
          { id: 'rabbi', label: 'rabbi' },
          { id: 'rabi', label: 'rabi' },
          { id: 'rabba', label: 'rabba' },
          { id: 'rabbu', label: 'rabbu' }
        ],
        correctOptionId: 'rabbi',
        explanation: 'Tasydid dengan kasrah di bawah Ba dibaca menekan: "rab-bi".',
        reviewItem: { id: 'w_rabbi', arabic: 'رَبِّ', latin: 'rabbi', audioId: 'w_rabbi', hint: 'Tanda seperti w kecil menggandakan huruf.' }
      },
      {
        id: 't4-3-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih kata bertasydid yang kamu dengar.',
        audioId: 'w_tsumma',
        options: [
          { id: 'tsumma', label: 'tsumma', arabic: 'ثُمَّ' },
          { id: 'inna', label: 'inna', arabic: 'إِنَّ' },
          { id: 'kullu', label: 'kullu', arabic: 'كُلُّ' },
          { id: 'rabbi', label: 'rabbi', arabic: 'رَبِّ' }
        ],
        correctOptionId: 'tsumma',
        explanation: 'ثُمَّ dibaca "tsumma" dengan dengung pada Mim bertasydid.',
        reviewItem: { id: 'w_tsumma', arabic: 'ثُمَّ', latin: 'tsumma', audioId: 'w_tsumma', hint: 'Tsa dhammah bertemu Mim bertasydid.' }
      },
      {
        id: 't4-3-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan yang tepat?',
        arabicDisplay: 'كُلُّ',
        audioId: 'w_kullu',
        options: [
          { id: 'kullu', label: 'kullu' },
          { id: 'kulu', label: 'kulu' },
          { id: 'kulla', label: 'kulla' },
          { id: 'kulli', label: 'kulli' }
        ],
        correctOptionId: 'kullu',
        explanation: 'Lam bertasydid dhammah dibaca "kul-lu".',
        reviewItem: { id: 'w_kullu', arabic: 'كُلُّ', latin: 'kullu', audioId: 'w_kullu', hint: 'Huruf Lam ditekan rangkap.' }
      }
    ],
    tracingTargets: [
      { label: 'rabbi', arabic: 'رب', hint: 'Ra terputus, kemudian Ba berdiri sendiri.', audioId: 'w_rabbi' }
    ]
  },
  // ================= TAHAP 5 =================
  {
    id: 't5-1',
    stageId: 5,
    order: 1,
    title: 'Mad Alif & Fathah Tegak (aa)',
    subtitle: 'Membedakan bunyi "a" pendek 1 ketukan vs panjang 2 ketukan.',
    estimatedMinutes: 4,
    conceptNote: 'Ketika fathah bertemu huruf Alif tanpa harakat (atau ada fathah tegak), panjangkan suaranya 2 ketukan. Bandingkan "qala" (pendek) dan "qaala" (panjang).',
    studyCards: [
      { id: 'c-t51-1', arabic: 'قَلَ  |  قَالَ', latin: 'qala | qaala', title: 'Bandingkan pendek & panjang', tip: 'Tambahan Alif setelah Qaf memanjangkan bunyi "qa" menjadi 2 ketukan.', audioId: 'w_qaala', reviewRefId: 'w_qaala' },
      { id: 'c-t51-2', arabic: 'مَالِكِ', latin: 'maaliki', title: 'Mad pada huruf Mim', tip: 'Tarik bunyi "maa" 2 ketukan, lalu "li ki" tetap pendek cepat.', audioId: 'w_maaliki', reviewRefId: 'w_maaliki' },
      { id: 'c-t51-3', arabic: 'هٰذَا', latin: 'haadzaa', title: 'Fathah tegak kecil (ـٰ)', tip: 'Garis kecil tegak di atas Ha artinya sama panjang 2 ketukan seperti ada Alif.', audioId: 'w_haadzaa', reviewRefId: 'w_haadzaa' }
    ],
    iqroRows: [
      [
        makeDrill('t5-1-r1-1', 'قَلَ', 'qala (pendek)', 'w_qala'),
        makeDrill('t5-1-r1-2', 'قَالَ', 'qaala (2 ketukan)', 'w_qaala'),
        makeDrill('t5-1-r1-3', 'كِتَابٌ', 'kitaabun', 'w_kitaabun')
      ],
      [
        makeDrill('t5-1-r2-1', 'مَالِكِ', 'maaliki', 'w_maaliki'),
        makeDrill('t5-1-r2-2', 'صِرَاطَ', 'shiraatha', 'w_shiraatha'),
        makeDrill('t5-1-r2-3', 'هٰذَا', 'haadzaa', 'w_haadzaa')
      ]
    ],
    quizQuestions: [
      {
        id: 't5-1-q1',
        type: 'audio_to_arabic',
        prompt: 'Perhatikan panjang bacaan audio: pendek atau panjang?',
        audioId: 'w_qaala',
        options: [
          { id: 'qaala', label: 'qaala (panjang)', arabic: 'قَالَ' },
          { id: 'qala', label: 'qala (pendek)', arabic: 'قَلَ' },
          { id: 'qul', label: 'qul', arabic: 'قُلْ' },
          { id: 'quria', label: 'qu ri a', arabic: 'قُرِأَ' }
        ],
        correctOptionId: 'qaala',
        explanation: 'Audio memanjangkan suku kata pertama 2 ketukan: قَالَ (qaala).',
        reviewItem: { id: 'w_qaala', arabic: 'قَالَ', latin: 'qaala', audioId: 'w_qaala', hint: 'Alif setelah fathah memanjangkan suara 2 ketukan.' }
      },
      {
        id: 't5-1-q2',
        type: 'arabic_to_latin',
        prompt: 'Bagian mana yang dipanjangkan 2 ketukan?',
        arabicDisplay: 'مَالِكِ',
        audioId: 'w_maaliki',
        options: [
          { id: 'maaliki', label: 'maa-li-ki' },
          { id: 'maliiki', label: 'ma-lii-ki' },
          { id: 'maliki', label: 'ma-li-ki' },
          { id: 'malikii', label: 'ma-li-kii' }
        ],
        correctOptionId: 'maaliki',
        explanation: 'Huruf Mim bertemu Alif sehingga dibaca panjang 2 ketukan: "maa-li-ki".',
        reviewItem: { id: 'w_maaliki', arabic: 'مَالِكِ', latin: 'maaliki', audioId: 'w_maaliki', hint: 'Hanya huruf yang diikuti Alif yang dibaca panjang.' }
      },
      {
        id: 't5-1-q3',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana bacaan kata berikut?',
        arabicDisplay: 'صِرَاطَ',
        audioId: 'w_shiraatha',
        options: [
          { id: 'shiraatha', label: 'shi-raa-tha' },
          { id: 'shiratha', label: 'shi-ra-tha' },
          { id: 'shiraathaa', label: 'shi-raa-thaa' },
          { id: 'sirata', label: 'si-ra-ta' }
        ],
        correctOptionId: 'shiraatha',
        explanation: 'Panjangkan suku kata "raa" 2 ketukan, lainnya pendek.',
        reviewItem: { id: 'w_shiraatha', arabic: 'صِرَاطَ', latin: 'shiraatha', audioId: 'w_shiraatha', hint: 'Alif berdiri setelah Ra.' }
      }
    ],
    tracingTargets: [
      { label: 'qaala', arabic: 'قال', hint: 'Qaf menyambung ke Alif (putus), lalu Lam.', audioId: 'w_qaala' }
    ]
  },
  {
    id: 't5-2',
    stageId: 5,
    order: 2,
    title: 'Mad Ya Sukun (ii) & Wau Sukun (uu)',
    subtitle: 'Pasangan kasrah-ya untuk "ii" dan dhammah-wau untuk "uu".',
    estimatedMinutes: 4,
    conceptNote: 'Kasrah diikuti Ya tanpa harakat/sukun memanjangkan bunyi "ii" 2 ketukan. Dhammah diikuti Wau memanjangkan bunyi "uu" 2 ketukan.',
    studyCards: [
      { id: 'c-t52-1', arabic: 'فِي', latin: 'fii', title: 'Kasrah + Ya = "ii"', tip: 'Tahan bunyi "fii" dua ketukan dengan tenang.', audioId: 'w_fii', reviewRefId: 'w_fii' },
      { id: 'c-t52-2', arabic: 'دِينِ', latin: 'diini', title: 'Dal kasrah + Ya', tip: 'Baca "dii" 2 ketukan, lalu "ni" 1 ketukan.', audioId: 'w_diini', reviewRefId: 'w_diini' },
      { id: 'c-t52-3', arabic: 'نُورٌ', latin: 'nuurun', title: 'Dhammah + Wau = "uu"', tip: 'Bulatkan bibir 2 ketukan pada "nuu", lalu "run".', audioId: 'w_nuurun', reviewRefId: 'w_nuurun' }
    ],
    iqroRows: [
      [
        makeDrill('t5-2-r1-1', 'فِي', 'fii', 'w_fii'),
        makeDrill('t5-2-r1-2', 'دِينِ', 'diini', 'w_diini'),
        makeDrill('t5-2-r1-3', 'رَحِيمٌ', 'rahiimun', 'w_rahiimun')
      ],
      [
        makeDrill('t5-2-r2-1', 'نُورٌ', 'nuurun', 'w_nuurun'),
        makeDrill('t5-2-r2-2', 'يَقُولُ', 'yaquulu', 'w_yaquulu'),
        makeDrill('t5-2-r2-3', 'غَفُورٌ', 'ghafuurun', 'w_ghafuurun')
      ]
    ],
    quizQuestions: [
      {
        id: 't5-2-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan tanda panjang pada kata ini.',
        arabicDisplay: 'يَقُولُ',
        audioId: 'w_yaquulu',
        options: [
          { id: 'yaquulu', label: 'ya-quu-lu' },
          { id: 'yaqulu', label: 'ya-qu-lu' },
          { id: 'yaaqlu', label: 'yaa-qa-lu' },
          { id: 'yaquloo', label: 'ya-qu-luu' }
        ],
        correctOptionId: 'yaquulu',
        explanation: 'Qaf dhammah diikuti Wau dibaca panjang 2 ketukan: "ya-quu-lu".',
        reviewItem: { id: 'w_yaquulu', arabic: 'يَقُولُ', latin: 'yaquulu', audioId: 'w_yaquulu', hint: 'Dhammah + Wau = bunyi uu panjang.' }
      },
      {
        id: 't5-2-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih kata yang sesuai dengan suara.',
        audioId: 'w_ghafuurun',
        options: [
          { id: 'ghafuurun', label: 'ghafuurun', arabic: 'غَفُورٌ' },
          { id: 'rahiimun', label: 'rahiimun', arabic: 'رَحِيمٌ' },
          { id: 'nuurun', label: 'nuurun', arabic: 'نُورٌ' },
          { id: 'diini', label: 'diini', arabic: 'دِينِ' }
        ],
        correctOptionId: 'ghafuurun',
        explanation: 'غَفُورٌ dibaca "gha-fuu-run".',
        reviewItem: { id: 'w_ghafuurun', arabic: 'غَفُورٌ', latin: 'ghafuurun', audioId: 'w_ghafuurun', hint: 'Fa dhammah + Wau = fuu.' }
      },
      {
        id: 't5-2-q3',
        type: 'arabic_to_latin',
        prompt: 'Bacaan yang tepat adalah:',
        arabicDisplay: 'دِينِ',
        audioId: 'w_diini',
        options: [
          { id: 'diini', label: 'dii-ni' },
          { id: 'dini', label: 'di-ni' },
          { id: 'diinii', label: 'dii-nii' },
          { id: 'daani', label: 'daa-ni' }
        ],
        correctOptionId: 'diini',
        explanation: 'Dal kasrah diikuti Ya dibaca panjang: "dii-ni".',
        reviewItem: { id: 'w_diini', arabic: 'دِينِ', latin: 'diini', audioId: 'w_diini', hint: 'Kasrah + Ya = bunyi ii panjang.' }
      }
    ],
    tracingTargets: [
      { label: 'fii', arabic: 'في', hint: 'Fa bersambung dengan Ya tanpa titik di atas.', audioId: 'w_fii' }
    ]
  },
  // ================= TAHAP 6 =================
  {
    id: 't6-1',
    stageId: 6,
    order: 1,
    title: 'Alif Lam Qamariyah & Syamsiyah',
    subtitle: 'Kapan huruf Lam dibaca jelas "al" dan kapan melebur ke tasydid.',
    estimatedMinutes: 4,
    conceptNote: 'Triks cepat pemula: lihat tanda di atas Lam. Jika ada sukun (الْ), baca "al" jelas (Qamariyah). Jika Lam polos dan huruf berikutnya bertasydid (الرَّ), lewati Lam lalu masuk ke tasydid (Syamsiyah).',
    studyCards: [
      { id: 'c-t61-1', arabic: 'الْحَمْدُ', latin: 'alhamdu', title: 'Qamariyah: Lam dibaca jelas', tip: 'Ada tanda sukun di atas Lam, jadi dibaca "al-hamdu".', audioId: 'w_alhamdu', reviewRefId: 'w_alhamdu' },
      { id: 'c-t61-2', arabic: 'الرَّحِيمِ', latin: 'ar-rahiimi', title: 'Syamsiyah: Lam melebur', tip: 'Lam tidak dibaca; langsung masuk ke Ra bertasydid: "ar-rahiimi".', audioId: 'w_arrahiimi', reviewRefId: 'w_arrahiimi' },
      { id: 'c-t61-3', arabic: 'النَّاسِ', latin: 'an-naasi', title: 'Syamsiyah + dengung Nun', tip: 'Langsung masuk ke Nun bertasydid dengan dengung 2 ketukan: "an-naasi".', audioId: 'w_annaasi', reviewRefId: 'w_annaasi' }
    ],
    iqroRows: [
      [
        makeDrill('t6-1-r1-1', 'الْحَمْدُ', 'al-hamdu', 'w_alhamdu', 'Qamariyah'),
        makeDrill('t6-1-r1-2', 'الْعَالَمِينَ', "al-'aalamiina", 'w_alaalamiina', 'Qamariyah'),
        makeDrill('t6-1-r1-3', 'الْقَمَرُ', 'al-qamaru', 'w_alqamaru', 'Qamariyah')
      ],
      [
        makeDrill('t6-1-r2-1', 'الرَّحْمٰنِ', 'ar-rahmaani', 'w_arrahmaani', 'Syamsiyah'),
        makeDrill('t6-1-r2-2', 'الرَّحِيمِ', 'ar-rahiimi', 'w_arrahiimi', 'Syamsiyah'),
        makeDrill('t6-1-r2-3', 'النَّاسِ', 'an-naasi', 'w_annaasi', 'Syamsiyah')
      ]
    ],
    quizQuestions: [
      {
        id: 't6-1-q1',
        type: 'arabic_to_latin',
        prompt: 'Perhatikan tanda sukun pada Lam.',
        arabicDisplay: 'الْقَمَرُ',
        audioId: 'w_alqamaru',
        options: [
          { id: 'alqamaru', label: 'al-qamaru (Qamariyah)' },
          { id: 'aqqamaru', label: 'aq-qamaru (Syamsiyah)' },
          { id: 'qamaru', label: 'qamaru' },
          { id: 'ilqamaru', label: 'il-qamaru' }
        ],
        correctOptionId: 'alqamaru',
        explanation: 'Lam bertanda sukun dibaca jelas: "al-qamaru".',
        reviewItem: { id: 'w_alqamaru', arabic: 'الْقَمَرُ', latin: 'al-qamaru', audioId: 'w_alqamaru', hint: 'Lam bersukun = Alif Lam Qamariyah.' }
      },
      {
        id: 't6-1-q2',
        type: 'arabic_to_latin',
        prompt: 'Bagaimana cara membaca kata ini?',
        arabicDisplay: 'النَّاسِ',
        audioId: 'w_annaasi',
        options: [
          { id: 'annaasi', label: 'an-naasi (Syamsiyah)' },
          { id: 'alnaasi', label: 'al-naasi (Qamariyah)' },
          { id: 'anaasi', label: 'anaasi' },
          { id: 'innaasi', label: 'in-naasi' }
        ],
        correctOptionId: 'annaasi',
        explanation: 'Lam dilewati karena Nun bertasydid, dibaca "an-naasi".',
        reviewItem: { id: 'w_annaasi', arabic: 'النَّاسِ', latin: 'an-naasi', audioId: 'w_annaasi', hint: 'Lam polos + tasydid = Alif Lam Syamsiyah.' }
      },
      {
        id: 't6-1-q3',
        type: 'audio_to_arabic',
        prompt: 'Pilih bacaan yang sesuai audio.',
        audioId: 'w_arrahmaani',
        options: [
          { id: 'arrahmaani', label: 'ar-rahmaani', arabic: 'الرَّحْمٰنِ' },
          { id: 'alhamdu', label: 'al-hamdu', arabic: 'الْحَمْدُ' },
          { id: 'alqamaru', label: 'al-qamaru', arabic: 'الْقَمَرُ' },
          { id: 'annaasi', label: 'an-naasi', arabic: 'النَّاسِ' }
        ],
        correctOptionId: 'arrahmaani',
        explanation: 'الرَّحْمٰنِ dibaca "ar-rahmaani" (Syamsiyah).',
        reviewItem: { id: 'w_arrahmaani', arabic: 'الرَّحْمٰنِ', latin: 'ar-rahmaani', audioId: 'w_arrahmaani', hint: 'Langsung masuk ke Ra bertasydid.' }
      }
    ],
    tracingTargets: [
      { label: 'al-hamdu', arabic: 'الحمد', hint: 'Alif berdiri sendiri, lalu Lam-Ha-Mim-Dal menyambung.', audioId: 'w_alhamdu' }
    ]
  },
  {
    id: 't6-2',
    stageId: 6,
    order: 2,
    title: 'Pantulan Qalqalah & Dengung Dasar',
    subtitle: 'Lima huruf memantul saat mati (ب ج د ط ق) dan dengung ringan.',
    estimatedMinutes: 4,
    conceptNote: 'Jika huruf ب ج د ط ق mati (karena sukun atau berhenti di akhir ayat), bunyinya memantul ringan seperti "d(e)". Selain itu, tahan dengung saat bertemu tasydid Nun/Mim atau Nun sukun bertemu Syin.',
    studyCards: [
      { id: 'c-t62-1', arabic: 'أَحَدْ', latin: 'ahad(e)', title: 'Qalqalah pada Dal di akhir ayat', tip: 'Pantulkan Dal secara lembut dan pendek saat waqaf (berhenti).', audioId: 'w_ahad_waqaf', reviewRefId: 'w_ahad_waqaf' },
      { id: 'c-t62-2', arabic: 'لَمْ يَلِدْ', latin: 'lam yalid(e)', title: 'Qalqalah pada Dal sukun', tip: 'Mim mati dibaca jelas "lam", lalu ujung "yalid" memantul ringan.', audioId: 'w_lamyalid', reviewRefId: 'w_lamyalid' },
      { id: 'c-t62-3', arabic: 'مِنْ شَرِّ', latin: 'minn syarri', title: 'Dengung ringan (Ikhfa)', tip: 'Nun sukun bertemu Syin tidak dibaca jelas "min", melainkan disamarkan mendengung ke arah "sy".', audioId: 'w_minsyarri', reviewRefId: 'w_minsyarri' }
    ],
    iqroRows: [
      [
        makeDrill('t6-2-r1-1', 'أَحَدْ', 'ahad(e)', 'w_ahad_waqaf', 'Qalqalah'),
        makeDrill('t6-2-r1-2', 'الصَّمَدْ', 'ash-shamad(e)', 'w_ashshamad', 'Qalqalah'),
        makeDrill('t6-2-r1-3', 'الْفَلَقْ', 'al-falaq(e)', 'w_alfalaq', 'Qalqalah')
      ],
      [
        makeDrill('t6-2-r2-1', 'لَمْ يَلِدْ', 'lam yalid(e)', 'w_lamyalid', 'Qalqalah'),
        makeDrill('t6-2-r2-2', 'مِنْ شَرِّ', 'minn syarri', 'w_minsyarri', 'Dengung')
      ]
    ],
    quizQuestions: [
      {
        id: 't6-2-q1',
        type: 'arabic_to_latin',
        prompt: 'Huruf akhir di kata ini memantul ringan (Qalqalah).',
        arabicDisplay: 'الْفَلَقْ',
        audioId: 'w_alfalaq',
        options: [
          { id: 'alfalaq', label: 'al-falaq(e)' },
          { id: 'alhamdu', label: 'al-hamdu' },
          { id: 'annaasi', label: 'an-naasi' },
          { id: 'ashshamad', label: 'ash-shamad(e)' }
        ],
        correctOptionId: 'alfalaq',
        explanation: 'Huruf Qaf (ق) termasuk 5 huruf Qalqalah yang memantul saat mati.',
        reviewItem: { id: 'w_alfalaq', arabic: 'الْفَلَقْ', latin: 'al-falaq', audioId: 'w_alfalaq', hint: 'Lima huruf Qalqalah: ba, jim, dal, tha, qaf.' }
      },
      {
        id: 't6-2-q2',
        type: 'audio_to_arabic',
        prompt: 'Pilih potongan kata yang terdengar di audio.',
        audioId: 'w_minsyarri',
        options: [
          { id: 'minsyarri', label: 'minn syarri', arabic: 'مِنْ شَرِّ' },
          { id: 'lamyalid', label: 'lam yalid', arabic: 'لَمْ يَلِدْ' },
          { id: 'ashshamad', label: 'ash-shamad', arabic: 'الصَّمَدْ' },
          { id: 'ahad', label: 'ahad', arabic: 'أَحَدْ' }
        ],
        correctOptionId: 'minsyarri',
        explanation: 'مِنْ شَرِّ dibaca samar mendengung sekitar 2 ketukan.',
        reviewItem: { id: 'w_minsyarri', arabic: 'مِنْ شَرِّ', latin: 'min syarri', audioId: 'w_minsyarri', hint: 'Nun sukun bertemu Syin dibaca mendengung.' }
      }
    ],
    tracingTargets: [
      { label: 'al-falaq', arabic: 'الفلق', hint: 'Alif terpisah, lalu Lam-Fa-Lam-Qaf menyambung.', audioId: 'w_alfalaq' }
    ]
  },
  {
    id: 't6-3',
    stageId: 6,
    order: 3,
    title: 'Praktik Potongan Ayat Surat Pendek',
    subtitle: 'Membaca langsung ayat pembuka dari Al-Fatihah, Al-Ikhlas, Al-Falaq, dan An-Nas.',
    estimatedMinutes: 5,
    conceptNote: 'Semua yang kamu pelajari dari Tahap 1 sampai 5 berkumpul di sini. Baca perlahan, putar audio jika ragu, dan matikan teks Latin saat merasa siap.',
    studyCards: [
      { id: 'c-t63-1', arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', latin: 'bismillaahir-rahmaanir-rahiim', title: 'Al-Fatihah ayat 1', tip: 'Perhatikan Syamsiyah pada "ar-rahmaani" dan "ar-rahiimi".', audioId: 'v_fatihah_1', reviewRefId: 'v_fatihah_1' },
      { id: 'c-t63-2', arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ', latin: 'qul huwallaahu ahad', title: 'Al-Ikhlas ayat 1', tip: 'Mulai dengan Lam sukun jelas "qul", tutup dengan pantulan ringan pada Dal.', audioId: 'v_ikhlas_1', reviewRefId: 'v_ikhlas_1' },
      { id: 'c-t63-3', arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', latin: "qul a'uudzu birabbil-falaq", title: 'Al-Falaq ayat 1', tip: 'Panjangkan "uu" pada Wau sukun, tekan "rab-bi", lalu pantulkan Qaf di akhir.', audioId: 'v_falaq_1', reviewRefId: 'v_falaq_1' }
    ],
    iqroRows: [
      [
        makeDrill('t6-3-r1-1', 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ', 'bismillaahir-rahmaanir-rahiim', 'v_fatihah_1', 'Al-Fatihah: 1'),
        makeDrill('t6-3-r1-2', 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ', "alhamdulillaahi rabbil-'aalamiin", 'v_fatihah_2', 'Al-Fatihah: 2')
      ],
      [
        makeDrill('t6-3-r2-1', 'قُلْ هُوَ اللّٰهُ أَحَدٌ', 'qul huwallaahu ahad', 'v_ikhlas_1', 'Al-Ikhlas: 1'),
        makeDrill('t6-3-r2-2', 'اللّٰهُ الصَّمَدُ', 'allaahush-shamad', 'v_ikhlas_2', 'Al-Ikhlas: 2')
      ],
      [
        makeDrill('t6-3-r3-1', 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', "qul a'uudzu birabbil-falaq", 'v_falaq_1', 'Al-Falaq: 1'),
        makeDrill('t6-3-r3-2', 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', "qul a'uudzu birabbin-naas", 'v_nas_1', 'An-Nas: 1')
      ]
    ],
    quizQuestions: [
      {
        id: 't6-3-q1',
        type: 'audio_to_arabic',
        prompt: 'Dengar ayat ini lalu pilih potongan yang tepat.',
        audioId: 'v_ikhlas_1',
        options: [
          { id: 'ikhlas1', label: 'Al-Ikhlas: 1', arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ' },
          { id: 'ikhlas2', label: 'Al-Ikhlas: 2', arabic: 'اللّٰهُ الصَّمَدُ' },
          { id: 'falaq1', label: 'Al-Falaq: 1', arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
          { id: 'nas1', label: 'An-Nas: 1', arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' }
        ],
        correctOptionId: 'ikhlas1',
        explanation: 'Potongan yang diputar adalah Al-Ikhlas ayat 1: "qul huwallaahu ahad".',
        reviewItem: { id: 'v_ikhlas_1', arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ', latin: 'qul huwallaahu ahad', audioId: 'v_ikhlas_1', hint: 'Ayat pertama surat Al-Ikhlas.' }
      },
      {
        id: 't6-3-q2',
        type: 'audio_to_arabic',
        prompt: 'Dengar dan pilih ayat yang sesuai.',
        audioId: 'v_nas_1',
        options: [
          { id: 'nas1', label: 'An-Nas: 1', arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
          { id: 'falaq1', label: 'Al-Falaq: 1', arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
          { id: 'fatihah2', label: 'Al-Fatihah: 2', arabic: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ' },
          { id: 'fatihah1', label: 'Al-Fatihah: 1', arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ' }
        ],
        correctOptionId: 'nas1',
        explanation: 'Ayat tersebut adalah An-Nas ayat 1, ditutup dengan Syamsiyah "an-naas".',
        reviewItem: { id: 'v_nas_1', arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', latin: "qul a'uudzu birabbin-naas", audioId: 'v_nas_1', hint: 'Diakhiri kata النَّاسِ.' }
      },
      {
        id: 't6-3-q3',
        type: 'arabic_to_latin',
        prompt: 'Pilih bacaan yang tepat untuk ayat berikut.',
        arabicDisplay: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
        audioId: 'v_fatihah_2',
        options: [
          { id: 'f2', label: "alhamdulillaahi rabbil-'aalamiin" },
          { id: 'f1', label: 'bismillaahir-rahmaanir-rahiim' },
          { id: 'i2', label: 'allaahush-shamad' },
          { id: 'fl1', label: "qul a'uudzu birabbil-falaq" }
        ],
        correctOptionId: 'f2',
        explanation: 'Ini adalah Al-Fatihah ayat 2.',
        reviewItem: { id: 'v_fatihah_2', arabic: 'الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ', latin: "alhamdulillaahi rabbil-'aalamiin", audioId: 'v_fatihah_2', hint: 'Dimulai dengan الْحَمْدُ (al-hamdu).' }
      }
    ],
    tracingTargets: [
      { label: 'Bismillah', arabic: 'بسم الله', hint: 'Tulis kata pembuka "bismi" lalu lafal "Allah".', audioId: 'v_fatihah_1' }
    ]
  }
];

export const LESSON_BY_ID: Record<string, Lesson> = Object.fromEntries(
  LESSONS.map((lesson) => [lesson.id, lesson])
);
