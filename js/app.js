import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it everywhere (and in index.html) when engine.js, store.js or i18n.js changes.
import { renderQuestion } from './engine.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { t as tr, isMs, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261229a';
import { HOME, LEVEL, UNIT, TOPIC } from './content/pictures.js';
import { fitLabels } from './fit.js';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import { graphTables } from './datatable.js?v=20261229a';
import * as A from './art.js';
import { mountNumberNote } from './numbers.js?v=20261229a';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
mountWide(main, tr);
fitLabels(main);
graphTables(main);
const SITE = 'BN Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Year / Tahun.
const LEVELS = {
  p1: { key: 'p1', label: tr('Year 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Year 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Year 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Year 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Year 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Year 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // BM titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('BN Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Year 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isMs ? 'Bahasa / Language' : 'Language / Bahasa');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['ms', 'BM', 'Bahasa Melayu', 'ms']].map(([code, short, name, lang]) => {
    const on = (code === 'ms') === isMs;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Brunei pupils from Year 1 to Year 6. Questions and stories are set in Brunei. Watercolor scenes are AI-generated; Katan and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://github.com/computingsg/mathsg" rel="noopener">SG Maths Thinkers</a>')}</p>
  <p>${tr('Other countries: {0}', '<a href="https://computing.sg/aseanmath/">Maths Thinkers around ASEAN</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Year 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a year')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All years')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  clearSectionNav();
  const no = ++routeNo;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !(isLoaded(arg) && isTranslated(arg))) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      const topic = loadTopic(arg);
      const arrived = await Promise.all([topic, translateTopic(arg, topic)]).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert" style="text-align:center"><p>${tr('This page did not load. Check the internet connection, then try again.')}</p><p><button type="button" class="btn">${tr('Try again')}</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or BM).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Kisah Matematik|Matematik dalam Kehidupan|Kaedah|Penyiasatan): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// ---------- pictures (js/content/pictures.js) ----------
const altOf = p => (isMs ? p.altMs : p.alt);
// AI watercolor: { src, alt, altMs, w, h }
const pic = (p, eager = false) => `<img src="${p.src}" alt="${altOf(p)}" width="${p.w || 1200}" height="${p.h || 675}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
const bannerFor = meta => TOPIC[meta.id]?.banner || UNIT[`${meta.level}-${meta.unit.id}`];

// The home page: a watercolor of Kampong Ayer, then six stilt houses (one for each year) along a boardwalk.
const HOUSE = {
  p1: 'Counting, tens and ones, shapes and balances', p2: 'Odd and even, magic squares, packets of nasi katok', p3: 'Clever sums, races, woven patterns and the tamu',
  p4: 'Fractions, money, charts and the bridge to Temburong', p5: 'Factors, areas, journeys, tides and rain', p6: 'Below zero, circles, percentages and two dollars at par',
};
const katan = pose => A.svg('-80 -70 160 200', A.leo({ pose, mood: 'happy' }), tr('Katan the proboscis monkey'));
function renderIndex() {
  document.title = tr('BN Maths Thinkers · Year 1 to Year 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="scene scene-home">
    ${pic(HOME, true)}
    <div class="panel">
      <h1>${tr('Which house shall we ')}<span>${tr('visit first?')}</span></h1>
      <p>${tr('Maths-thinking practice from <b>Year 1</b> to <b>Year 6</b>, set around Brunei: the water village, the tamu, the rainforest and the long bridge to Temburong. Step into any house, or jump straight to any page.')}</p>
    </div>
    <div class="scene-katan float">${katan('wave')}</div>
  </section>
  <nav class="village" aria-label="${tr('Choose a year')}">${ready.map(({ L, topics }) => {
    const stars = topics.reduce((n, t) => n + topicScore(TOPICS[t.id]).stars, 0);
    return `<a class="house" data-level="${L.key}" href="${L.home}">
      <span class="roof" aria-hidden="true"></span>
      <span class="wall"><b>${L.label}</b><span class="h-what">${tr(HOUSE[L.key])}</span><span class="h-meta">${tr('{0} pages', topics.length)} · ${stars}/${topics.length * 3} ★</span></span>
      <span class="posts" aria-hidden="true"></span></a>`; }).join('')}
  </nav>
  <section class="jump card">
    <h2>${tr('Jump to a page')}</h2>
    <form class="picker" id="picker">
      <label>${tr('Year')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
      <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
      <button class="btn coral" type="submit">${tr('Start here →')}</button>
      ${btnAdults()}
    </form>
  </section>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Year homes: heading, blurb and a picture from js/content/pictures.js
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Katan!'], p: 'Katan the proboscis monkey lives in the mangroves by the Brunei River. Join Katan for tens and ones, balances and races, shapes, patterns, money, the clock and more.' },
  p2: { h: ["Let's think with ", 'Katan!'], p: 'Odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, from the water village to the night market.' },
  p3: { h: ['Puzzle time with ', 'Katan!'], p: 'Clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and woven patterns, from Muara beach to the tamu.' },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Decimals, codes, bridges, charts, chance and everyday money, from the river to the long bridge to Temburong.' },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Factors, areas, journeys, clever counting, averages and tide graphs, from the canopy walk to the coast.' },
  p6: { h: ['Ready for the ', 'big questions?'], p: 'Numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork, percentages and money across borders.' },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  main.innerHTML = `${levelSwitch()}
  <section class="scene">
    ${pic(LEVEL[L.key], true)}
    <div class="panel">
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)}</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
      ${btnAdults()}
    </div>
    <div class="scene-katan float">${katan('point')}</div>
  </section>
  ${L.parts.map(p => `
    <div class="part-head" style="--c:${p.color}"><small>${p.tag || tr('Part {0}', p.id)}</small><h2>${p.title}</h2><p>${p.blurb}</p></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit" style="--c:${u.color}">
        <div class="unit-top">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all years')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  const banner = bannerFor(meta), side = TOPIC[id]?.explore, sideArt = side ? pic(side) : t.explore.art ? t.explore.art() : t.art ? t.art() : '';
  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="scene scene-topic${banner ? '' : ' no-pic'}" style="--c:${u.color}">
    ${banner ? pic(banner, true) : ''}
    <div class="panel">
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico">🔍</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story${sideArt ? '' : ' solo'}">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${side && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      ${sideArt ? `<div class="art${side ? ' photo' : ''}">${sideArt}</div>` : ''}
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico">💡</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#0b5c5a', '#b04a28', '#744669', '#8f5f12'][j % 4]; return `<div class="key" style="--c:${c}"><h4>${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico">✏️</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${fmt(s.art())}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main, tr);
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
  ], stillOpen(t.id));
}

// A question still needs an answer until it is solved, alone or with help.
const stillOpen = id => el => !['first', 'later', 'proof'].includes(getQ(id, el.id.slice(2))?.status);

function renderProgress() {
  document.title = tr('My Stars · BN Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--sun);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Katan the proboscis monkey'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr("This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.")}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and BM versions) ----------
const PISA = 'https://www.moe.gov.bn/blog/2026/09/08/brunei-darussalam-in-pisa-2025/';
const MAP_DOC = 'https://github.com/computingsg/mathbn/blob/main/docs/BRUNEI-ALIGNMENT.md';
const ORIGINAL = 'https://github.com/computingsg/mathsg';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathbn/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>BN Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Year 1</b> to <b>Year 6</b> in Brunei Darussalam. It is in English, the language of maths lessons in Brunei schools, with a <b>Bahasa Melayu</b> version of every page: press <b>BM</b> at the top. Questions and stories grow out of life here: the water taxis of Kampong Ayer, nasi katok, the tamu, kain tenunan, the Temburong Bridge, the tide and the rain. Pupils meet Katan the proboscis monkey and four friends: Aisyah, Wei Ming, Arjun and Lina, who lives in Temburong.</p>
  <h3>Why this site</h3>
  <p>In PISA 2025, Brunei's 15-year-olds scored <b>435</b> in mathematics, among the top three in ASEAN (<a href="${PISA}" rel="noopener">Ministry of Education, September 2026</a>). PISA asks pupils to use maths in real situations and to explain their thinking. These pages let children start on that early: they reason, draw a bar model, make a guess and test it, work backwards and explain, instead of memorising steps.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or to solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Fit with the Brunei curriculum</h3>
  <p>The pages cover the areas of primary mathematics under <b>SPN21</b>: number, measurement, geometry, statistics, and mathematical thinking and problem solving. We could not find the full year-by-year syllabus online, so <b>the year each page sits in is our best judgement and still needs a Brunei teacher's check</b>. Each page has a "Notes for parents &amp; teachers" box naming its area and its level: everyday classwork, classwork with some stretch, stretch, or beyond primary.</p>
  <p>Some pages go beyond primary school on purpose for curious pupils, for example recurring decimals, negative numbers, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. The full map is in <a href="${MAP_DOC}" rel="noopener">docs/BRUNEI-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, in English or in BM, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres, and <code>50 sen</code> is not accepted in a box marked <code>$</code>.</p>
  <h3>Credits and licence</h3>
  <p>BN Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG. Each year's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>watercolor scenes are AI-generated</b>; Katan and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. The woven borders are new designs inspired by Brunei weaving, not copies of traditional motifs. The <b>Malay text was translated by machine</b> and needs a Brunei teacher's check. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_MS = `
  <h1>Untuk ibu bapa &amp; guru</h1>
  <p><b>BN Maths Thinkers</b> ialah latihan pemikiran matematik interaktif yang percuma untuk murid <b>Tahun 1</b> hingga <b>Tahun 6</b> di Brunei Darussalam. Laman ini dalam bahasa Inggeris, iaitu bahasa pengantar mata pelajaran matematik di sekolah-sekolah Brunei, dengan versi <b>Bahasa Melayu</b> bagi setiap halaman: tekan <b>BM</b> atau <b>EN</b> di bahagian atas. Soalan dan cerita lahir daripada kehidupan di sini: perahu tambang di Kampong Ayer, nasi katok, tamu, kain tenunan, Jambatan Temburong, air pasang dan hujan. Murid akan bertemu Katan si bekantan dan empat orang kawannya: Aisyah, Wei Ming, Arjun dan Lina, yang tinggal di Temburong.</p>
  <h3>Mengapa laman ini</h3>
  <p>Dalam PISA 2025, murid Brunei berumur 15 tahun mendapat skor <b>435</b> bagi matematik, antara tiga teratas di ASEAN (<a href="${PISA}" rel="noopener">Kementerian Pendidikan, September 2026</a>). PISA meminta murid menggunakan matematik dalam situasi sebenar dan menerangkan pemikiran mereka. Halaman-halaman ini membolehkan kanak-kanak bermula lebih awal: mereka menaakul, melukis model bar, membuat andaian lalu mengujinya, bekerja ke belakang dan menerangkan pemikiran mereka, bukan sekadar menghafal langkah.</p>
  <h3>Cara laman ini berfungsi</h3>
  <ul>
    <li><b>Jom Teroka</b>: satu contoh lengkap yang dibuka selangkah demi selangkah, supaya murid berfikir dahulu sebelum melihat langkah seterusnya.</li>
    <li><b>Ingat</b>: idea-idea utama dalam beberapa ayat.</li>
    <li><b>Latihan</b>: soalan bertanda Pemanasan, Latihan atau Cabaran. Jawapan salah kali pertama memberi <i>petunjuk</i>; jawapan salah kedua yang berlainan menunjukkan <i>penyelesaian</i>, dan murid boleh mencuba lagi. Murid juga boleh menekan "Tunjukkan caranya" pada bila-bila masa.</li>
    <li><b>Bintang</b>: diperoleh bagi soalan yang diselesaikan dalam setiap topik (★★★ untuk 90% atau lebih, dan jawapan betul pada cubaan pertama paling banyak markahnya). Membuka penyelesaian tidak memberi bintang, dan soalan yang diselesaikan selepas melihat petunjuk atau penyelesaian dikira berasingan sebagai "dengan bantuan". Bintang ialah galakan, bukan pentaksiran: untuk menyemak kefahaman, minta anak anda menerangkan satu jawapan atau menyelesaikan soalan serupa dengan nombor baharu. Kemajuan disimpan dalam pelayar ini sahaja, jadi tiada apa-apa yang dihantar ke mana-mana, dan kanak-kanak yang berkongsi peranti berkongsi satu rekod.</li>
  </ul>
  <h3>Kesesuaian dengan kurikulum Brunei</h3>
  <p>Halaman-halaman ini meliputi bidang matematik sekolah rendah di bawah <b>SPN21</b>: nombor, ukuran, geometri, statistik, serta pemikiran matematik dan penyelesaian masalah. Kami tidak menemui sukatan penuh mengikut tahun dalam talian, jadi <b>tahun bagi setiap halaman ialah pertimbangan terbaik kami dan masih perlu disemak oleh guru di Brunei</b>. Setiap halaman mempunyai kotak "Nota untuk ibu bapa &amp; guru" yang menyatakan bidang dan tahapnya: kerja kelas harian, kerja kelas dengan sedikit cabaran, cabaran, atau melangkaui sekolah rendah.</p>
  <p>Ada halaman yang sengaja melangkaui sekolah rendah untuk murid yang ingin tahu, contohnya perpuluhan berulang, nombor negatif, isi padu silinder dan kon, susunan, prinsip sarang merpati dan masalah jarum jam. Peta penuh terdapat dalam <a href="${MAP_DOC}" rel="noopener">docs/BRUNEI-ALIGNMENT.md</a>.</p>
  <h3>Menaip jawapan</h3>
  <p>Kotak jawapan menerima nombor bulat, perpuluhan (<code>0.625</code>), pecahan (<code>7/4</code>), nombor bercampur (<code>1 3/4</code>) dan nombor negatif (<code>-5</code>). Nombor bulat ditaip dengan digit sahaja: <code>20000</code>, bukan <code>20,000</code>, <code>20.000</code> atau <code>20 000</code>. Perpuluhan boleh menggunakan titik atau koma (<code>0.5</code> atau <code>0,5</code>). Pecahan mesti dalam <b>bentuk termudah</b>: pecahan yang sama nilai tetapi belum dipermudahkan, seperti <code>10/24</code>, akan mendapat peringatan lembut untuk mempermudahkannya. Unit tidak perlu ditaip. Jika anak anda menaip unit, dalam bahasa Inggeris atau BM, unit itu mesti sama dengan unit yang diminta oleh soalan. Jadi <code>80 kg</code> tidak diterima bagi panjang dalam sentimeter, dan <code>50 sen</code> tidak diterima dalam kotak bertanda <code>$</code>.</p>
  <h3>Penghargaan dan lesen</h3>
  <p>BN Maths Thinkers diadaptasi daripada <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> oleh ComputingSG. Urutan topik bagi setiap tahun mengikut senarai kandungan sebuah buku kerja pemikiran matematik; tiada teks atau gambar daripada buku-buku itu disalin. <b>Lukisan cat air dijana oleh AI</b>; Katan dan semua rajah matematik dilukis dengan kod SVG, dan setiap rajah dilukis mengikut nombor dalam soalannya. Jalur tenunan ialah reka bentuk baharu yang diilhamkan oleh tenunan Brunei, bukan salinan motif tradisi. <b>Teks Bahasa Melayu diterjemahkan oleh mesin</b> dan perlu disemak oleh guru di Brunei. Kandungan dan ilustrasi dikongsi di bawah lesen <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; kod pula di bawah lesen MIT.</p>
  <p class="note">Terjumpa kesilapan atau ada cadangan? Beritahu kami melalui <a href="${ISSUES}" rel="noopener">halaman projek GitHub</a>.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · BN Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isMs ? 'ms' : 'en-BN'}">${isMs ? ABOUT_MS : ABOUT_EN}</div>`;
}

route();
