// Language: English (default) or Bahasa Melayu.
//  - The choice is kept in localStorage ('bnmt-lang'); ?lang=ms or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the BM version of a UI string in BM mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/ms/catalog.json (English → BM), applied once at startup.
//  - Topic content: js/i18n/ms/topics/<topic id>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, BM]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'bnmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'ms' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'ms' ? 'ms' : 'en';
}
export const LANG = detect();
export const isMs = LANG === 'ms';
if (browser) document.documentElement.lang = isMs ? 'ms' : 'en-BN';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isMs && MS[s] !== undefined ? MS[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Katan the proboscis monkey'];
export function artLabel(html) {
  if (!isMs) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${MS[s]}"`).split(`<title>${s}</title>`).join(`<title>${MS[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isMs) return;
  let d;
  try { const r = await fetch('i18n/ms/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadWords = id => (files[id] ||= fetch(`js/i18n/ms/topics/${id}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isMs || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// ---------- words inside diagrams ----------
// i18n/ms/art.json maps each English label (or picture description) to BM. A key "<topicId>|label" wins on that page only.
let artMap;
const loadArt = () => (artMap ||= fetch('i18n/ms/art.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const plain = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const safe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// One drawing (SVG or table) → the same drawing with BM labels. A label that is not in the list keeps its words; only units change.
export function artToMs(html, map, id = '') {
  const one = s => {
    const key = plain(s).replace(/\s+/g, ' ').trim();
    if (!key) return s;
    const to = map[id + '|' + key] ?? map[key];
    if (typeof to === 'string') return s.match(/^\s*/)[0] + safe(to) + s.match(/\s*$/)[0];
    return s.replace(/km\/h\b/g, 'km/j').replace(/(\d) h\b/g, '$1 jam');
  };
  return String(html).replace(/<[^>]*>|[^<]+/g, m => (m[0] !== '<' ? one(m) : m.replace(/(\s(?:aria-label|alt|title)=")([^"]*)"/g, (_, a, v) => a + one(v) + '"')));
}
const svgsToMs = (s, map, id) => s.replace(/<svg[\s\S]*?<\/svg>/g, x => artToMs(x, map, id));
// Wrap every drawing in a topic: functions (art), ready-made strings, and drawings that sit inside a sentence.
function translateArt(o, map, id) {
  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'function') { if (k === 'art') o[k] = (...a) => { const s = v.apply(o, a); return typeof s === 'string' ? artToMs(s, map, id) : s; }; }
    else if (typeof v === 'string') { if (k === 'art') o[k] = artToMs(v, map, id); else if (v.includes('<svg')) o[k] = svgsToMs(v, map, id); }
    else if (v && typeof v === 'object') translateArt(v, map, id);
  }
}

// Swap the BM into one topic object (once). Resolves quietly to English if the file is missing.
// `loading` is the promise of the topic, so that the topic and its words download at the same time.
export async function translateTopic(id, loading) {
  if (!isMs || done.has(id)) return;
  const [topic, map, art] = await Promise.all([loading, loadWords(id), loadArt()]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  translateArt(topic, art, id);
  done.add(id);
}

// ---------- the BM dictionary for the site shell ----------
export const MS = {
  // top bar, footer, levels
  'Skip to content': 'Langkau ke kandungan',
  'BN Maths Thinkers home': 'Laman utama BN Maths Thinkers',
  'Home': 'Laman Utama',
  'My Stars': 'Bintang Saya',
  'For Adults': 'Untuk Dewasa',
  'Language': 'Bahasa',
  'Year 1 to 6': 'Tahun 1 hingga 6',
  'Year 1': 'Tahun 1', 'Year 2': 'Tahun 2', 'Year 3': 'Tahun 3', 'Year 4': 'Tahun 4', 'Year 5': 'Tahun 5', 'Year 6': 'Tahun 6',
  'Year 1 to Year 6': 'Tahun 1 hingga Tahun 6',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'Diadaptasi daripada {0} oleh ComputingSG · Kemajuan disimpan pada peranti ini sahaja.',
  'Choose a year': 'Pilih tahun',
  'All years': 'Semua tahun',
  'Loading…': 'Sedang dimuatkan…',
  'Other countries: {0}': 'Negara lain: {0}',
  'This page did not load. Check the internet connection, then try again.': 'Halaman ini tidak dapat dimuatkan. Semak sambungan internet, kemudian cuba lagi.',
  'Try again': 'Cuba lagi',
  // lists
  'Coming soon': 'Akan datang',
  '{0} of 3 stars': '{0} daripada 3 bintang',
  'Unit {0}': 'Unit {0}',
  'Part {0}': 'Bahagian {0}',
  'Topic {0}': 'Topik {0}',
  'Topic {0}: {1}': 'Topik {0}: {1}',
  'Maths in Life': 'Matematik dalam Kehidupan',
  'Maths Story': 'Kisah Matematik',
  'Method': 'Kaedah',
  'Investigation': 'Penyiasatan',
  'Challenge': 'Cabaran',
  // all-levels index
  'Year': 'Tahun',
  'Topic': 'Topik',
  'Start here →': 'Mula di sini →',
  'For parents & teachers': 'Untuk ibu bapa & guru',
  '{0} pages': '{0} halaman',
  'Open': 'Buka',
  // level homes
  'Start with Topic {0} →': 'Mula dengan Topik {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Semak jawapan kamu serta-merta, dapatkan petunjuk dan lihat penyelesaian langkah demi langkah.',
  // Brunei shell
  'Free maths-thinking practice for Brunei pupils from Year 1 to Year 6. Questions and stories are set in Brunei. Watercolor scenes are AI-generated; Katan and all maths diagrams are hand-drawn SVG.':
    'Latihan pemikiran matematik percuma untuk murid Brunei dari Tahun 1 hingga Tahun 6. Soalan dan cerita berlatarkan Brunei. Lukisan cat air dijana oleh AI; Katan dan semua rajah matematik dilukis dengan kod SVG.',
  'BN Maths Thinkers · Year 1 to Year 6': 'BN Maths Thinkers · Tahun 1 hingga Tahun 6',
  'Which house shall we ': 'Rumah mana yang ',
  'visit first?': 'kita lawat dahulu?',
  'Maths-thinking practice from <b>Year 1</b> to <b>Year 6</b>, set around Brunei: the water village, the tamu, the rainforest and the long bridge to Temburong. Step into any house, or jump straight to any page.':
    'Latihan pemikiran matematik dari <b>Tahun 1</b> hingga <b>Tahun 6</b>, berlatarkan Brunei: kampung air, tamu, hutan hujan dan jambatan panjang ke Temburong. Masuk ke mana-mana rumah, atau terus ke mana-mana halaman.',
  'Jump to a page': 'Terus ke satu halaman',
  'Counting, tens and ones, shapes and balances': 'Membilang, puluh dan sa, bentuk dan neraca',
  'Odd and even, magic squares, packets of nasi katok': 'Ganjil dan genap, segi empat ajaib, bungkusan nasi katok',
  'Clever sums, races, woven patterns and the tamu': 'Kira-kira bijak, perlumbaan, corak tenunan dan tamu',
  'Fractions, money, charts and the bridge to Temburong': 'Pecahan, wang, carta dan jambatan ke Temburong',
  'Factors, areas, journeys, tides and rain': 'Faktor, luas, perjalanan, pasang surut dan hujan',
  'Below zero, circles, percentages and two dollars at par': 'Bawah sifar, bulatan, peratus dan dua dolar yang sama nilai',
  'Katan the proboscis monkey': 'Katan si bekantan',
  "Hello, I'm ": 'Hai, saya ',
  'Katan!': 'Katan!',
  "Let's think with ": 'Jom berfikir bersama ',
  'Puzzle time with ': 'Masa teka-teki bersama ',
  'Think like a ': 'Berfikir seperti ',
  'maths detective!': 'detektif matematik!',
  'Level up your ': 'Tingkatkan ',
  'maths thinking!': 'pemikiran matematik kamu!',
  'Ready for the ': 'Sedia untuk ',
  'big questions?': 'soalan besar?',
  'Katan the proboscis monkey lives in the mangroves by the Brunei River. Join Katan for tens and ones, balances and races, shapes, patterns, money, the clock and more.':
    'Katan si bekantan tinggal di hutan bakau di tepi Sungai Brunei. Sertai Katan untuk puluh dan sa, neraca dan perlumbaan, bentuk, pola, wang, jam dan banyak lagi.',
  'Odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, from the water village to the night market.':
    'Nombor ganjil dan genap, segi empat ajaib, teka-teki kubus, masalah menanam pokok, model bar dan banyak lagi, dari kampung air hingga ke pasar malam.',
  'Clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and woven patterns, from Muara beach to the tamu.':
    'Cara bijak untuk menambah dan mendarab, bentuk nombor ajaib, perlumbaan kejar-mengejar, helah membilang dan corak tenunan, dari pantai Muara hingga ke tamu.',
  'Decimals, codes, bridges, charts, chance and everyday money, from the river to the long bridge to Temburong.':
    'Perpuluhan, kod, jambatan, carta, kebarangkalian dan wang harian, dari sungai hingga ke jambatan panjang ke Temburong.',
  'Factors, areas, journeys, clever counting, averages and tide graphs, from the canopy walk to the coast.':
    'Faktor, luas, perjalanan, cara membilang yang bijak, purata dan graf pasang surut, dari titi kanopi hingga ke pantai.',
  'Numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork, percentages and money across borders.':
    'Nombor di bawah sifar, jalan pintas bulatan yang bijak, susunan, jarum jam, kerja berpasukan, peratus dan wang merentas sempadan.',
  // topic page
  "That page isn't ready yet": 'Halaman itu belum siap',
  'Back to all years': 'Kembali ke semua tahun',
  "Let's Explore": 'Jom Teroka',
  'Remember': 'Ingat',
  'Practise': 'Latihan',
  'Next step ▶': 'Langkah seterusnya ▶',
  'Show all': 'Tunjuk semua',
  'Step {0} of {1}': 'Langkah {0} daripada {1}',
  'All done ✓': 'Selesai ✓',
  'Notes for parents & teachers': 'Nota untuk ibu bapa & guru',
  'Back to all topics': 'Kembali ke semua topik',
  '{0} of {1} questions solved': '{0} daripada {1} soalan diselesaikan',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'Selesaikan soalan untuk mendapat bintang. Jawapan betul pada cubaan pertama kamu sendiri paling bernilai, dan membuka penyelesaian tidak memberi bintang. ★★★ = 90% atau lebih.',
  // store.js: score line
  '{0} on your own': '{0} sendiri',
  '{0} with help': '{0} dengan bantuan',
  '{0} solution opened': '{0} penyelesaian dibuka',
  '{0} solutions opened': '{0} penyelesaian dibuka',
  '{0} left': '{0} lagi belum dibuat',
  'Start again': 'Mula semula',
  'Clear your answers for this topic?': 'Padam jawapan kamu untuk topik ini?',
  // progress page
  'My Stars · BN Maths Thinkers': 'Bintang Saya · BN Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  'You have collected {0} stars so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  'Solved': 'Selesai',
  'Stars': 'Bintang',
  "This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.":
    'Ini ialah kerja yang disimpan dalam pelayar ini. Jika beberapa orang kanak-kanak berkongsi peranti ini, kerja mereka bercampur di sini. Jadi, jangan gunakan bintang sebagai laporan kebolehan seorang murid.',
  'Clear all my progress': 'Padam semua kemajuan saya',
  'Clear ALL progress on this device?': 'Padam SEMUA kemajuan pada peranti ini?',
  // about page title
  'For Parents & Teachers · BN Maths Thinkers': 'Untuk Ibu Bapa & Guru · BN Maths Thinkers',
  // engine.js: questions
  'Warm-up': 'Pemanasan', 'Practice': 'Latihan',
  'Question {0}': 'Soalan {0}',
  'On this page': 'Dalam halaman ini',
  'Example': 'Contoh',
  'Key idea': 'Idea utama',
  'Read this graph as a table': 'Baca graf ini sebagai jadual',
  'The scale starts at {0}, not at 0.': 'Skala bermula pada {0}, bukan pada 0.',
  'halfway between {0} and {1}': 'di tengah-tengah antara {0} dengan {1}',
  'between {0} and {1}': 'antara {0} dengan {1}',
  'Question {0}, choices': 'Soalan {0}, pilihan jawapan',
  'whole number': 'nombor bulat', 'numerator': 'pengangka', 'denominator': 'penyebut',
  'answer {0} of {1}': 'jawapan {0} daripada {1}',
  'answer': 'jawapan',
  'in {0}': 'dalam {0}',
  'Check what you typed': 'Semak apa yang kamu taip',
  'That is the same answer as before': 'Itu jawapan yang sama seperti tadi',
  'It has not used up your second try. What would you like to do?': 'Cubaan kedua kamu belum digunakan. Apa yang kamu mahu buat?',
  'Try a different answer': 'Cuba jawapan lain',
  'See the working': 'Lihat jalan kerja',
  'Have another go': 'Cuba sekali lagi',
  '✓ Solved with help': '✓ Selesai dengan bantuan',
  'Solution opened': 'Penyelesaian dibuka',
  'Not solved yet': 'Belum selesai',
  // marking.js: what is wrong with an answer. Keep {box}, {typed}, {unit} and {n}.
  '{box} is not right yet.': '{box} belum betul.',
  '{typed} does not have the right value.': 'Nilai {typed} tidak betul.',
  '{box}: {typed} does not have the right value.': '{box}: nilai {typed} tidak betul.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': '{box}: nilainya betul, tetapi belum dalam <b>bentuk termudah</b>.',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'Pecahan kamu sama nilai dengan jawapan, tetapi soalan ini meminta bentuk lain. Baca soalan sekali lagi.',
  '{box} is equal to the answer, but the question asks for another form.': '{box} sama nilai dengan jawapan, tetapi soalan ini meminta bentuk lain.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'Ungkapan kamu sama dengan jawapan, tetapi masih ada kurungan. Kembangkan dan permudahkan.',
  '{box} is equal to the answer, but it still has brackets.': '{box} sama dengan jawapan, tetapi masih ada kurungan.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'Semak <b>unit</b>. Jawapan ini dalam <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'Semak <b>unit</b> bagi {box}. Unitnya ialah <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'Semak <b>unit</b>. Jawapan ini tidak menggunakan unit yang kamu taip.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'Semak <b>unit</b> bagi {box}. Jawapan itu tidak menggunakan unit yang kamu taip.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'Penyebut tidak boleh <b>0</b>: tiada apa-apa yang boleh dibahagi kepada sifar bahagian yang sama.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: penyebut tidak boleh <b>0</b>, kerana tiada apa-apa yang boleh dibahagi kepada sifar bahagian yang sama.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Jawapan itu tidak dapat dibaca. Taip nombor sahaja, seperti <b>12</b>, <b>0.5</b> atau <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': '{box} tidak dapat dibaca. Taip nombor sahaja, seperti <b>12</b>, <b>0.5</b> atau <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'Jawapan itu tidak dapat dibaca. Lihat contoh di bawah kotak.',
  'I cannot read {box}. Look at the example under the boxes.': '{box} tidak dapat dibaca. Lihat contoh di bawah kotak-kotak itu.',
  'Slide sideways to see the rest': 'Leret ke sisi untuk melihat selebihnya',
  'How to type numbers': 'Cara menaip nombor',
  'Type a whole number with digits only. Leave out any comma, point or space you see inside a big number.': 'Taip nombor bulat dengan digit sahaja. Jangan taip koma, titik atau ruang yang kamu nampak di dalam nombor besar.',
  'Accepted': 'Diterima',
  'Not accepted': 'Tidak diterima',
  'Whole number': 'Nombor bulat',
  'Decimal': 'Perpuluhan',
  'Fraction': 'Pecahan',
  'In a decimal, a point and a comma both work: <b>0.5</b> and <b>0,5</b> are the same.': 'Bagi perpuluhan, titik dan koma kedua-duanya boleh digunakan: <b>0.5</b> dan <b>0,5</b> ialah nombor yang sama.',
  'A fraction must be in its simplest form.': 'Pecahan mesti dalam bentuk termudah.',
  'Check how you typed the number. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Semak cara kamu menaip nombor itu. Taip <b>20000</b>, bukan <b>20,000</b>, <b>20.000</b> atau <b>20 000</b>.',
  'Check how you typed {box}. Type <b>20000</b>, not <b>20,000</b>, <b>20.000</b> or <b>20 000</b>.': 'Semak cara kamu menaip {box}. Taip <b>20000</b>, bukan <b>20,000</b>, <b>20.000</b> atau <b>20 000</b>.',
  '{box} is right.': '{box} betul.',
  'Answer {n}': 'Jawapan {n}',
  // units.js: unit names
  'litres': 'liter', 'ml': 'ml', 'degrees': 'darjah', '°C': '°C', 'seconds': 'saat', 'minutes': 'minit', 'hours': 'jam', 'days': 'hari', 'weeks': 'minggu', 'months': 'bulan', 'years': 'tahun',
  'dollars': 'dolar', 'Singapore dollars': 'dolar Singapura', 'ringgit': 'ringgit',
  '<b>Choose all</b> that are correct.': '<b>Pilih semua</b> jawapan yang betul.',
  'is less than': 'kurang daripada',
  'is equal to': 'sama dengan',
  'is greater than': 'lebih daripada',
  'Write your working or proof here': 'Tulis jalan kerja atau bukti kamu di sini',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Tulis hujah kamu di sini dahulu. Kemudian buka jawapan contoh dan tandakan perkara yang sudah kamu tulis.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Jika ada lebih daripada satu jawapan, taip semuanya, contohnya <code>3 or -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Taip pasangan seperti <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Taip ketaksamaan seperti <code>m &lt; 2</code> atau <code>-1 &lt;= x &lt; 3</code> (guna &lt;= untuk ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Taip ungkapan seperti <code>3x - 4</code> atau <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Tunjukkan jawapan contoh',
  'Check my answer': 'Semak jawapan saya',
  'Show me how': 'Tunjukkan caranya',
  '↻ Try it again': '↻ Cuba sekali lagi',
  'Finish first!': 'Lengkapkan dahulu!',
  'Pick an answer, then press <b>Check</b>.': 'Pilih satu jawapan, kemudian tekan <b>Semak</b>.',
  'Fill in every answer first.': 'Isi semua jawapan dahulu.',
  'Nearly there!': 'Hampir berjaya!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Nilai pecahan kamu betul, tetapi pecahan itu belum dalam <b>bentuk termudah</b>. Bahagikan pengangka dan penyebut dengan faktor sepunya, kemudian semak sekali lagi.',
  '<b>Hint:</b> {0}': '<b>Petunjuk:</b> {0}',
  'Read the question again carefully.': 'Baca soalan sekali lagi dengan teliti.',
  'Model answer': 'Jawapan contoh',
  '<b>Check your own answer:</b>': '<b>Semak jawapan kamu sendiri:</b>',
  'Hide solution': 'Sembunyikan penyelesaian',
  'Show solution': 'Tunjukkan penyelesaian',
  "Let's look at it together": 'Jom lihat bersama-sama',
  "Here's how to do it": 'Begini caranya',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Baca langkah-langkahnya, kemudian tekan <b>Cuba sekali lagi</b> untuk mencuba semula.',
  'Worked solution': 'Penyelesaian',
  'Self-check': 'Semak sendiri',
  'Not tried': 'Belum dicuba',
  '✓ Self-checked': '✓ Sudah disemak sendiri',
  '✓ First try!': '✓ Cubaan pertama!',
  // engine.js: thinking-skill labels
  'Spot the error': 'Cari kesilapan',
  'Explain your thinking': 'Terangkan pemikiran kamu',
  'Compare methods': 'Bandingkan kaedah',
  'Read the data': 'Baca data',
  'Work it out together': 'Selesaikan bersama-sama',
  'Around the world': 'Di seluruh dunia',
  'Invent your own': 'Cipta soalan sendiri',
  'Does it make sense?': 'Adakah ia munasabah?',
  // explorer.js
  'Explore': 'Teroka',
  'Play with it': 'Cuba main-main',
  'Both {0}': 'Kedua-duanya {0}',
  'School': 'Sekolah',
  'Graph': 'Graf',
  'Track': 'Laluan',
  'Progress bar': 'Bar kemajuan',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isMs
  ? ['Syabas!', 'Tepat sekali!', 'Pemikiran yang hebat!', 'Pandai! Betul!', 'Bagus sekali!', 'Betul, kerja yang hebat!', 'Mantap! Jawapan kamu betul!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'That is it!', 'Brilliant!', 'Correct, great work!', 'Correct! Keep it up!'];
export const TRY = isMs
  ? ['Belum tepat lagi…', 'Hampir! Cuba sekali lagi.', 'Hmm, semak semula.', 'Cubaan yang baik! Lihat petunjuk.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
