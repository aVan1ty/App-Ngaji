import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const audioDir = path.resolve(process.cwd(), 'public', 'audio');
fs.mkdirSync(audioDir, { recursive: true });

// Daftar lengkap audioId -> teks Arab berharakat akurat untuk diekstrak dari kurikulum
const AUDIO_ITEMS = [
  // 28 huruf Hijaiyah x 3 harakat (fathah, kasrah, dhammah) = 84 klip
  ['h_alif_a', 'أَ'], ['h_alif_i', 'إِ'], ['h_alif_u', 'أُ'],
  ['h_ba_a', 'بَ'], ['h_ba_i', 'بِ'], ['h_ba_u', 'بُ'],
  ['h_ta_a', 'تَ'], ['h_ta_i', 'تِ'], ['h_ta_u', 'تُ'],
  ['h_tsa_a', 'ثَ'], ['h_tsa_i', 'ثِ'], ['h_tsa_u', 'ثُ'],
  ['h_jim_a', 'جَ'], ['h_jim_i', 'جِ'], ['h_jim_u', 'جُ'],
  ['h_ha_a', 'حَ'], ['h_ha_i', 'حِ'], ['h_ha_u', 'حُ'],
  ['h_kha_a', 'خَ'], ['h_kha_i', 'خِ'], ['h_kha_u', 'خُ'],
  ['h_dal_a', 'دَ'], ['h_dal_i', 'دِ'], ['h_dal_u', 'دُ'],
  ['h_dzal_a', 'ذَ'], ['h_dzal_i', 'ذِ'], ['h_dzal_u', 'ذُ'],
  ['h_ra_a', 'رَ'], ['h_ra_i', 'رِ'], ['h_ra_u', 'رُ'],
  ['h_zai_a', 'زَ'], ['h_zai_i', 'زِ'], ['h_zai_u', 'زُ'],
  ['h_sin_a', 'سَ'], ['h_sin_i', 'سِ'], ['h_sin_u', 'سُ'],
  ['h_syin_a', 'شَ'], ['h_syin_i', 'شِ'], ['h_syin_u', 'شُ'],
  ['h_shad_a', 'صَ'], ['h_shad_i', 'صِ'], ['h_shad_u', 'صُ'],
  ['h_dhad_a', 'ضَ'], ['h_dhad_i', 'ضِ'], ['h_dhad_u', 'ضُ'],
  ['h_tha_a', 'طَ'], ['h_tha_i', 'طِ'], ['h_tha_u', 'طُ'],
  ['h_zha_a', 'ظَ'], ['h_zha_i', 'ظِ'], ['h_zha_u', 'ظُ'],
  ['h_ain_a', 'عَ'], ['h_ain_i', 'عِ'], ['h_ain_u', 'عُ'],
  ['h_ghain_a', 'غَ'], ['h_ghain_i', 'غِ'], ['h_ghain_u', 'غُ'],
  ['h_fa_a', 'فَ'], ['h_fa_i', 'فِ'], ['h_fa_u', 'فُ'],
  ['h_qaf_a', 'قَ'], ['h_qaf_i', 'قِ'], ['h_qaf_u', 'قُ'],
  ['h_kaf_a', 'كَ'], ['h_kaf_i', 'كِ'], ['h_kaf_u', 'كُ'],
  ['h_lam_a', 'لَ'], ['h_lam_i', 'لِ'], ['h_lam_u', 'لُ'],
  ['h_mim_a', 'مَ'], ['h_mim_i', 'مِ'], ['h_mim_u', 'مُ'],
  ['h_nun_a', 'نَ'], ['h_nun_i', 'نِ'], ['h_nun_u', 'نُ'],
  ['h_wau_a', 'وَ'], ['h_wau_i', 'وِ'], ['h_wau_u', 'وُ'],
  ['h_habesar_a', 'هَ'], ['h_habesar_i', 'هِ'], ['h_habesar_u', 'هُ'],
  ['h_ya_a', 'يَ'], ['h_ya_i', 'يِ'], ['h_ya_u', 'يُ'],

  // Latihan baris Tahap 1 & Tahap 2
  ['d_ba_a', 'بَ أَ'], ['d_ta_ba', 'تَ بَ'], ['d_tsa_ta', 'ثَ تَ'], ['d_a_tsa', 'أَ ثَ'],
  ['d_a_ba_ta', 'أَ بَ تَ'], ['d_ba_ta_tsa', 'بَ تَ ثَ'], ['d_tsa_ba_a', 'ثَ بَ أَ'],
  ['d_ja_ha', 'جَ حَ'], ['d_ha_kha', 'حَ خَ'], ['d_kha_ja', 'خَ جَ'],
  ['d_ba_ja_ha', 'بَ جَ حَ'], ['d_ta_kha_tsa', 'تَ خَ ثَ'], ['d_a_ha_kha', 'أَ حَ خَ'],
  ['d_da_dza', 'دَ ذَ'], ['d_ra_za', 'رَ زَ'], ['d_dza_ra', 'ذَ رَ'], ['d_za_da', 'زَ دَ'],
  ['d_a_da_ra', 'أَ دَ رَ'], ['d_ba_dza_za', 'بَ ذَ زَ'], ['d_ja_ra_da', 'جَ رَ دَ'],
  ['d_ja_ha_kha', 'جَ حَ خَ'], ['d_da_dza_ra', 'دَ ذَ رَ'],
  ['d_kha_za_ba', 'خَ زَ بَ'], ['d_tsa_ha_da', 'ثَ حَ دَ'], ['d_ja_dza_ta', 'جَ ذَ تَ'],
  ['d_sa_sya', 'سَ شَ'], ['d_sha_dha', 'صَ ضَ'], ['d_sa_sha', 'سَ صَ'], ['d_dha_sya', 'ضَ شَ'],
  ['d_tha_zha', 'طَ ظَ'], ['d_a_gha', 'عَ غَ'], ['d_zha_a', 'ظَ عَ'], ['d_gha_tha', 'غَ طَ'],
  ['d_fa_qa', 'فَ قَ'], ['d_ka_la', 'كَ لَ'], ['d_qa_ka', 'قَ كَ'], ['d_la_fa', 'لَ فَ'],
  ['d_ma_na', 'مَ نَ'], ['d_na_wa', 'نَ وَ'], ['d_wa_ma', 'وَ مَ'],
  ['d_ha_ya', 'هَ يَ'], ['d_ma_ha', 'مَ هَ'], ['d_ya_na', 'يَ نَ'],
  ['d_sa_sha_sya', 'سَ صَ شَ'], ['d_tha_dha_zha', 'طَ ضَ ظَ'], ['d_a_gha_ha', 'عَ غَ حَ'],
  ['d_fa_qa_ka', 'فَ قَ كَ'], ['d_la_ma_na', 'لَ مَ نَ'], ['d_wa_ha_ya', 'وَ هَ يَ'],
  ['d_ba_bi', 'بَ بِ'], ['d_ta_ti', 'تَ تِ'], ['d_sa_si', 'سَ سِ'], ['d_ma_mi', 'مَ مِ'],
  ['d_ba_bi_bu', 'بَ بِ بُ'], ['d_ta_ti_tu', 'تَ تِ تُ'], ['d_sa_si_su', 'سَ سِ سُ'],

  // Kata latihan Tahap 2 - 6
  ['w_kataba', 'كَتَبَ'], ['w_alima', 'عَلِمَ'], ['w_quria', 'قُرِأَ'],
  ['w_hasuna', 'حَسُنَ'], ['w_futiha', 'فُتِحَ'], ['w_ruziqa', 'رُزِقَ'],
  ['w_bata', 'بَتَ'], ['w_tsabata', 'ثَبَتَ'], ['w_nabata', 'نَبَتَ'],
  ['w_jamaa', 'جَمَعَ'], ['w_sahaba', 'سَحَبَ'], ['w_jalasa', 'جَلَسَ'],
  ['w_wajada', 'وَجَدَ'], ['w_darasa', 'دَرَسَ'], ['w_razaqa', 'رَزَقَ'],
  ['w_dzahaba', 'ذَهَبَ'], ['w_akhadza', 'أَخَذَ'], ['w_warada', 'وَرَدَ'],
  ['w_fahima', 'فَهِمَ'], ['w_syakara', 'شَكَرَ'], ['w_amila', 'عَمِلَ'], ['w_salama', 'سَلَامَ'],
  ['w_ahadun', 'أَحَدٌ'], ['w_kitaabun', 'كِتَابٌ'], ['w_baitun', 'بَيْتٌ'],
  ['w_aliiman', 'عَلِيمًا'], ['w_hakiimin', 'حَكِيمٍ'], ['w_rahiimun', 'رَحِيمٌ'],
  ['w_min', 'مِنْ'], ['w_an', 'عَنْ'], ['w_qul', 'قُلْ'], ['w_lam', 'لَمْ'],
  ['w_anamta', 'أَنْعَمْتَ'], ['w_yalamu', 'يَعْلَمُ'], ['w_alhamdu', 'الْحَمْدُ'],
  ['w_rabbi', 'رَبِّ'], ['w_inna', 'إِنَّ'], ['w_tsumma', 'ثُمَّ'],
  ['w_makkata', 'مَكَّةَ'], ['w_jannatun', 'جَنَّةٌ'], ['w_kullu', 'كُلُّ'],
  ['w_qala', 'قَلَ'], ['w_qaala', 'قَالَ'], ['w_maaliki', 'مَالِكِ'],
  ['w_shiraatha', 'صِرَاطَ'], ['w_haadzaa', 'هَذَا'],
  ['w_fii', 'فِي'], ['w_diini', 'دِينِ'], ['w_nuurun', 'نُورٌ'],
  ['w_yaquulu', 'يَقُولُ'], ['w_ghafuurun', 'غَفُورٌ'],
  ['w_alaalamiina', 'الْعَالَمِينَ'], ['w_alqamaru', 'الْقَمَرُ'],
  ['w_arrahmaani', 'الرَّحْمَنِ'], ['w_arrahiimi', 'الرَّحِيمِ'], ['w_annaasi', 'النَّاسِ'],
  ['w_ahad_waqaf', 'أَحَدْ'], ['w_ashshamad', 'الصَّمَدْ'], ['w_alfalaq', 'الْفَلَقْ'],
  ['w_lamyalid', 'لَمْ يَلِدْ'], ['w_minsyarri', 'مِنْ شَرِّ'],

  // Potongan ayat Tahap 6
  ['v_fatihah_1', 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ'],
  ['v_fatihah_2', 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ'],
  ['v_ikhlas_1', 'قُلْ هُوَ اللَّهُ أَحَدٌ'],
  ['v_ikhlas_2', 'اللَّهُ الصَّمَدُ'],
  ['v_falaq_1', 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ'],
  ['v_nas_1', 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ']
];

function isValidMp3(buf) {
  if (!buf || buf.length < 400) return false;
  if (buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) return true; // ID3
  if (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0) return true; // MPEG frame sync
  return buf.length > 800;
}

async function fetchGoogleTts(text) {
  const url = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=ar&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0'
    }
  });
  if (!res.ok) throw new Error(`Google TTS HTTP ${res.status}`);
  const arr = await res.arrayBuffer();
  return Buffer.from(arr);
}

async function generateEdgeTts(text) {
  const tts = new MsEdgeTTS();
  await tts.setMetadata('ar-SA-HamedNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(text);
  const chunks = [];
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Edge TTS timeout')), 12000);
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('end', () => {
      clearTimeout(timer);
      resolve();
    });
    audioStream.on('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
  try {
    tts.close();
  } catch {
    // ignore close error
  }
  return Buffer.concat(chunks);
}

async function generateOne(id, text, useEdgeRef) {
  const outPath = path.join(audioDir, `${id}.mp3`);
  if (fs.existsSync(outPath)) {
    const existing = fs.readFileSync(outPath);
    if (isValidMp3(existing)) {
      return { id, source: 'cached', size: existing.length };
    }
  }

  let buf = null;
  let source = 'edge';

  if (useEdgeRef.enabled) {
    try {
      buf = await generateEdgeTts(text);
      if (!isValidMp3(buf)) throw new Error('Invalid Edge MP3 buffer');
    } catch {
      useEdgeRef.edgeFailures += 1;
      if (useEdgeRef.edgeFailures >= 3) {
        useEdgeRef.enabled = false;
      }
      buf = null;
    }
  }

  if (!buf) {
    source = 'gtts';
    buf = await fetchGoogleTts(text);
    if (!isValidMp3(buf)) {
      throw new Error(`Invalid fallback MP3 for ${id}`);
    }
  }

  fs.writeFileSync(outPath, buf);
  return { id, source, size: buf.length };
}

async function main() {
  console.log(`Generating ${AUDIO_ITEMS.length} offline Arabic MP3 clips...`);
  const useEdgeRef = { enabled: true, edgeFailures: 0 };
  const results = [];
  const failed = [];
  const concurrency = 6;

  let index = 0;
  async function worker() {
    while (index < AUDIO_ITEMS.length) {
      const current = index++;
      const [id, text] = AUDIO_ITEMS[current];
      try {
        const res = await generateOne(id, text, useEdgeRef);
        results.push(res);
      } catch (err) {
        // retry 1x via Google TTS
        try {
          const buf = await fetchGoogleTts(text);
          if (!isValidMp3(buf)) throw new Error('Retry invalid MP3');
          fs.writeFileSync(path.join(audioDir, `${id}.mp3`), buf);
          results.push({ id, source: 'gtts-retry', size: buf.length });
        } catch (err2) {
          failed.push({ id, text, error: String(err2 || err) });
        }
      }
    }
  }

  // Test klip pertama untuk menentukan cepat apakah Edge TTS tersedia
  const first = await generateOne(AUDIO_ITEMS[0][0], AUDIO_ITEMS[0][1], useEdgeRef).catch(() => null);
  if (first) {
    results.push(first);
    index = 1;
    console.log(`First clip (${first.id}) via ${first.source}: ${first.size} bytes`);
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  // Tulis src/data/audioManifest.ts
  const manifestLines = [
    '// Dihasilkan otomatis oleh scripts/generate-audio.mjs',
    'export const AUDIO_MANIFEST: Record<string, string> = {'
  ];
  for (const [id] of AUDIO_ITEMS) {
    manifestLines.push(`  '${id}': './audio/${id}.mp3',`);
  }
  manifestLines.push('};');
  manifestLines.push('');

  fs.mkdirSync(path.resolve(process.cwd(), 'src', 'data'), { recursive: true });
  fs.writeFileSync(path.resolve(process.cwd(), 'src', 'data', 'audioManifest.ts'), manifestLines.join('\n'), 'utf8');

  const sourceCounts = results.reduce((acc, r) => {
    acc[r.source] = (acc[r.source] || 0) + 1;
    return acc;
  }, {});

  console.log(`Done. Success: ${results.length}/${AUDIO_ITEMS.length}`, sourceCounts);
  if (failed.length > 0) {
    console.error('Failed clips:', failed.slice(0, 10));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
