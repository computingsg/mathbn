// "Around Brunei": nine pages where life in Brunei is the subject of the maths.
// Real facts used: the Temburong Bridge (about 30 km, opened 17 March 2020; its three main parts are 3.6, 14.5 and 11.8 km),
// the boat to Temburong took about 45 minutes, Brunei and Singapore dollars have been exchanged at par since 1967.
// All other numbers (stall sales, tides, rain, exchange rate) are made up for practice, and the pages say so.
// tools/verify/brunei.py works every answer out again.
import { graphData } from '../graphdata.js';
import { svg, ink as INK, stroke as S } from '../art.js';
import { bars, pictograph } from './chart.js';

const F = 'font-family="Figtree, sans-serif" font-weight="700"';
const tx = (x, y, s, { size = 14, a = 'middle', c = INK } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${size}" fill="${c}">${s}</text>`;
const TEAL = '#0b5c5a', GOLD = '#e2b13c', WATER = '#a9cfc8';

/* ---------- drawings ---------- */
// a water taxi seen from the side with 10 seats, `full` of them taken
function boat(full, { seats = 10 } = {}) {
  let g = '';
  for (let i = 0; i < seats; i++) {
    const x = 62 + i * 27;
    g += i < full
      ? `<path d="M${x - 9} 78 v-12 q9 -9 18 0 v12z" fill="${['#d8583f', '#4b94c6', '#efbf4b', '#5c9d5a', '#85599a'][i % 5]}" ${S} stroke-width="2"/><circle cx="${x}" cy="51" r="8" fill="${['#d9a77d', '#f0cba6', '#a8714f'][i % 3]}" ${S} stroke-width="2"/>`
      : `<circle cx="${x}" cy="66" r="9" fill="#fff" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`;
  }
  return svg('0 0 380 128', `<rect width="380" height="128" rx="14" fill="#eef5ef"/><rect y="92" width="380" height="36" fill="${WATER}"/>
    <path d="M44 30 H346" stroke="${TEAL}" stroke-width="7" stroke-linecap="round"/><path d="M52 32 V78 M338 32 V78" stroke="#8a623b" stroke-width="4"/>${g}
    <path d="M18 74 H370 q-14 34 -46 36 H58 q-30 -4 -40 -36z" fill="#b97a45" ${S} stroke-width="2.4"/><path d="M30 86 H360" stroke="${GOLD}" stroke-width="4"/>
    <path d="M6 116 q14 -7 28 0 t28 0 M300 118 q14 -7 28 0 t28 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  `A water taxi with ${seats} seats: ${full} taken and ${seats - full} empty`, 'style="max-width:440px"');
}
// packets of nasi katok (brown paper) and drinks
function meal(packets, drinks) {
  let g = '';
  for (let i = 0; i < packets; i++) g += `<g transform="translate(${20 + i * 50} 20)"><path d="M2 40 L10 8 H34 L42 40z" fill="#d6ab72" ${S} stroke-width="2.2"/><path d="M10 8 q12 9 24 0" fill="none" ${S} stroke-width="2"/><path d="M13 27 h18" stroke="#b04a28" stroke-width="4" stroke-linecap="round"/></g>`;
  for (let i = 0; i < drinks; i++) g += `<g transform="translate(${28 + i * 50} 76)"><path d="M0 8 h26 l-4 36 h-18z" fill="#e9a6a0" ${S} stroke-width="2.2"/><path d="M15 8 l5 -14" ${S} stroke-width="3"/></g>`;
  const W = 40 + Math.max(packets, drinks) * 50;
  return svg(`0 0 ${W} ${drinks ? 132 : 76}`, g, `${packets} packet${packets > 1 ? 's' : ''} of nasi katok${drinks ? ` and ${drinks} drink${drinks > 1 ? 's' : ''}` : ''}`, `style="max-width:${W * 1.1}px"`);
}
// a woven motif on squared paper. rows of # (gold) and . (cloth); fold = column where the mirror line stands; hide = columns still to weave
function motif(rows, { fold = null, across = false, hide = 0, label = '', numbers = false } = {}) {
  const u = 24, W = rows[0].length, H = rows.length, y0 = numbers ? 24 : 6;
  let g = '';
  rows.forEach((r, j) => [...r].forEach((c, i) => {
    const blank = i >= W - hide;
    g += `<rect x="${6 + i * u}" y="${y0 + j * u}" width="${u}" height="${u}" fill="${blank ? '#fffdf7' : c === '#' ? GOLD : TEAL}" stroke="${blank ? '#b9ad8c' : '#0a4a48'}" stroke-width="1"/>`;
  }));
  if (numbers) for (let i = 0; i < W; i++) g += tx(6 + (i + .5) * u, 18, i + 1, { size: 12 });
  if (fold !== null) g += `<path d="M${6 + fold * u} ${y0 - 5} V${y0 + H * u + 5}" stroke="#d8583f" stroke-width="3.5" stroke-dasharray="7 5"/>`;
  if (across) g += `<path d="M1 ${y0 + H * u / 2} H${W * u + 11}" stroke="#d8583f" stroke-width="3.5" stroke-dasharray="7 5"/>`;
  return svg(`0 0 ${W * u + 12} ${y0 + H * u + 8}`, g, label, `style="max-width:${W * u * 1.25}px"`);
}
const RING = ['...##...', '..####..', '.##..##.', '.##..##.', '..####..', '...##...'];
const HALF = RING.map(r => r.slice(0, 4) + '....');
// a strip of motifs: d = diamond, s = star, l = leaf
function strip(seq) {
  const one = { d: '<path d="M22 6 L38 22 L22 38 L6 22z"/>', s: '<path d="M22 5 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z"/>', l: '<path d="M22 38 q-18 -14 0 -32 q18 18 0 32z"/>' };
  return svg(`0 0 ${seq.length * 44} 44`, `<rect width="${seq.length * 44}" height="44" fill="${TEAL}"/>` + [...seq].map((c, i) => `<g transform="translate(${i * 44} 0)" fill="${GOLD}">${one[c]}</g>`).join(''),
    'A woven strip: diamond, star, leaf, leaf, diamond, star, leaf, leaf', `style="max-width:${seq.length * 48}px"`);
}
// the bridge as a straight line in three parts
function bridge() {
  const k = 11.4, a = 3.6 * k, b = 14.5 * k, c = 11.8 * k, x0 = 24, y = 78;
  const seg = (x, w, col, name, km, ty) => `<rect x="${x}" y="${y}" width="${w}" height="12" fill="${col}" ${S} stroke-width="2"/>${tx(x + w / 2, ty, name, { size: 13 })}${tx(x + w / 2, ty + 17, km, { size: 13, c: '#b04a28' })}`;
  return svg('0 0 390 150', `<rect width="390" height="150" rx="14" fill="#eef5ef"/><rect x="${x0 + a}" y="${y + 12}" width="${b}" height="40" fill="${WATER}"/><rect x="${x0 + a + b}" y="${y + 12}" width="${c}" height="40" fill="#a5cf98"/><rect x="0" y="${y + 12}" width="${x0 + a}" height="40" fill="#e6d3a4"/><rect x="${x0 + a + b + c}" y="${y + 12}" width="40" height="40" fill="#a5cf98"/>
    ${[...Array(12)].map((_, i) => `<rect x="${x0 + a + 10 + i * 24}" y="${y + 10}" width="5" height="26" fill="#8d9a98"/>`).join('')}
    ${seg(x0, a, '#efbf4b', 'road', '3.6 km', 40)}${seg(x0 + a, b, '#4b94c6', 'over the bay', '14.5 km', 40)}${seg(x0 + a + b, c, '#5c9d5a', 'over the swamp forest', '11.8 km', 40)}`,
  'The Temburong Bridge drawn in three parts: 3.6 km of road, 14.5 km over the bay and 11.8 km over the swamp forest', 'style="max-width:480px"');
}
// a line graph. pts: [name, value]
function line(pts, { max, step, title, label, unit = '' }) {
  const L = 50, T = 34, H = 160, gap = 48, W = L + (pts.length - 1) * gap + 40, x = i => L + 14 + i * gap, y = v => T + H - v / max * H;
  let g = tx(W / 2, 18, title);
  for (let k = 0; k <= Math.round(max / step); k++) { const v = +(k * step).toFixed(2); g += `<path d="M${L} ${y(v)} H${W - 8}" stroke="#d9d2bd" stroke-width="1.5"/>${tx(L - 7, y(v) + 5, v + (k === Math.round(max / step) ? unit : ''), { size: 12.5, a: 'end' })}`; }
  g += `<path d="M${L} ${T - 6} V${T + H} H${W - 6}" fill="none" stroke="${INK}" stroke-width="2.5"/><path d="${pts.map(([, v], i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v).toFixed(1)).join(' ')}" fill="none" stroke="#2b6a94" stroke-width="3.5" stroke-linejoin="round"/>`;
  pts.forEach(([n, v], i) => { g += `<circle cx="${x(i)}" cy="${y(v).toFixed(1)}" r="5" fill="#d8583f" ${S} stroke-width="2"/>${tx(x(i), T + H + 18, n, { size: 12 })}`; });
  return svg(`0 0 ${W} ${T + H + 28}`, g, label, `style="display:block;width:100%;max-width:${W * 1.25}px;margin:10px 0" ${graphData('line', pts.map(p => p[1]), { unit })}`);
}
const TIDE = [['6 am', .6], ['8 am', 1], ['10 am', 1.6], ['12 noon', 2], ['2 pm', 1.7], ['4 pm', 1.1], ['6 pm', .6]];
const tide = () => line(TIDE, { max: 2.2, step: .2, title: 'Height of the water at the jetty', unit: ' m', label: 'Line graph of the tide. 6 am 0.6 m, 8 am 1 m, 10 am 1.6 m, 12 noon 2 m, 2 pm 1.7 m, 4 pm 1.1 m, 6 pm 0.6 m.' });
const RAIN = [['Jan', 310], ['Feb', 150], ['Mar', 120], ['Apr', 200], ['May', 240], ['Jun', 210]];
const rain = () => line(RAIN, { max: 350, step: 50, title: 'Rain in each month', unit: ' mm', label: 'Line graph of rain. January 310 mm, February 150 mm, March 120 mm, April 200 mm, May 240 mm, June 210 mm.' });
function tag(lines, label) {
  const W = 230, H = 24 + lines.length * 26;
  return svg(`0 0 ${W} ${H + 8}`, `<path d="M4 ${H / 2 + 4} L34 4 H${W - 4} V${H + 4} H34z" fill="#fff4d6" ${S} stroke-width="2.4"/><circle cx="32" cy="${H / 2 + 4}" r="5" fill="#fff" ${S} stroke-width="2"/>${lines.map((l, i) => tx(136, 32 + i * 26, l, { size: 18 })).join('')}`, label, 'style="max-width:260px"');
}

/* ---------- Year 1 · the water taxi ---------- */
const p1L5 = {
  id: 'p1L5',
  title: 'Maths in Life: Ten Seats on the Water Taxi',
  intro: 'In Kampong Ayer, people cross the river in small boats called <b>perahu tambang</b>, or water taxis. This one has <b>10 seats</b>. Every trip is a sum that makes 10!',
  skills: ['Pairs that make 10', 'Add and take away', 'Pay with $1 notes'],
  explore: {
    setup: '<b>6</b> people are sitting in the water taxi. The boat has <b>10</b> seats. How many more people can get on?',
    art: () => boat(6),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I count the empty seats: 1, 2, 3, 4. So <b>4</b> more people can get on.' },
      { who: 'leo', mood: 'teach', text: 'Full seats and empty seats always make 10. <b>6 + 4 = 10</b>.' },
      { who: 'weiming', text: 'At the next jetty, 3 people get off. Now 6 − 3 = <b>3</b> people are in the boat.', art: () => boat(3) },
      { who: 'aisyah', text: 'So there are 7 empty seats, because <b>3 + 7 = 10</b>. I did not have to count them!' },
      { who: 'leo', mood: 'happy', text: 'Know your pairs that make 10 and you can run the whole river!' },
    ],
  },
  keys: [
    { title: 'Pairs that make 10', text: '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.' },
    { title: 'Full and empty', text: 'Full seats + empty seats = all the seats.' },
    { title: 'Off and on', text: 'People get off: take away. People get on: add.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The water taxi has 10 seats. How many seats are <b>empty</b>?', art: boat(7), template: '{0} seats', blanks: [{ answer: 3 }],
      hint: 'Seven seats are full. What goes with 7 to make 10?', solution: ['7 + 3 = 10.', 'So <b>3</b> seats are empty.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill the boat to 10.', template: '8 + {0} = 10', blanks: [{ answer: 2 }], hint: 'Start at 8. Count on to 10.', solution: ['8, then 9, 10. That is 2 more.', '8 + <b>2</b> = 10.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'One trip costs <b>$1</b> for each person. <b>5</b> people get on. How much money does the boatman get?', template: '${0}', blanks: [{ answer: 5 }],
      hint: 'Count one $1 note for each person.', solution: ['5 people pay $1 each: 1, 2, 3, 4, 5.', 'He gets <b>$5</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Two groups want to fill all <b>10</b> seats. Which two groups fit exactly?', options: ['4 people and 5 people', '6 people and 4 people', '7 people and 2 people'], answer: 1,
      hint: 'Add each pair. Which pair makes 10?', solution: ['4 + 5 = 9. 7 + 2 = 9.', '<b>6 + 4 = 10</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'There are <b>9</b> people in the boat. <b>3</b> get off and <b>2</b> get on. How many people are in the boat now?', template: '{0} people', blanks: [{ answer: 8 }],
      hint: 'Do one thing at a time. First, 3 get off.', solution: ['9 − 3 = 6.', '6 + 2 = <b>8</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>14</b> people are waiting at the jetty. The first boat takes <b>10</b>. How many wait for the next boat?', template: '{0} people', blanks: [{ answer: 4 }],
      hint: '14 is 10 and how many more?', solution: ['14 is 10 and 4.', '<b>4</b> people wait.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two families fill all <b>10</b> seats. The big family has <b>2 more</b> people than the small family. How many people are in each family?', template: 'big family {0}, small family {1}', blanks: [{ answer: 6 }, { answer: 4 }],
      hint: 'Try the pairs that make 10. Which two numbers are 2 apart?', solution: ['5 + 5: the same. 6 + 4: 2 apart. 7 + 3: 4 apart.', 'The families have <b>6</b> and <b>4</b> people.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> everyday classwork, with some stretch in the last question.<br><b>Tip:</b> put 10 bottle caps in a row and play "seats": cover some with your hand and ask how many are hidden. Water taxis come in different sizes; the 10 seats and the $1 fare here are for practice.',
};

/* ---------- Year 2 · nasi katok ---------- */
const p2L6 = {
  id: 'p2L6',
  title: 'Maths in Life: Nasi Katok for Everyone',
  intro: 'Rice, fried chicken and sambal, wrapped in brown paper: that is <b>nasi katok</b>! At this stall a packet is <b>$1</b> and a drink is <b>$2</b>. Let us order for the whole family.',
  skills: ['Multiply by 1, 2 and 3', 'Two ways to add up a bill', 'Give change'],
  explore: {
    setup: 'There are <b>5</b> people in Aisyah\'s family. Each person has <b>one packet</b> ($1) and <b>one drink</b> ($2). How much is it altogether?',
    art: () => meal(5, 5),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I add the packets first: 5 × $1 = <b>$5</b>. Then the drinks: 5 × $2 = <b>$10</b>. Together, 5 + 10 = <b>$15</b>.' },
      { who: 'weiming', text: 'I do it by person! One person\'s set is 1 + 2 = <b>$3</b>. Five people: 5 × 3 = <b>$15</b>.', art: () => meal(1, 1) },
      { who: 'leo', mood: 'teach', text: 'Two ways, one answer. When everybody has the <b>same set</b>, find the price of one set, then multiply.' },
      { who: 'aisyah', text: 'Ayah pays with two $10 notes. That is $20, and 20 − 15 = <b>$5</b> change.' },
    ],
  },
  keys: [
    { title: 'By item', text: 'All the packets, then all the drinks, then add.' },
    { title: 'By set', text: 'One set first, then × the number of people.' },
    { title: 'Change', text: 'Change = money paid − price.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A packet of nasi katok is <b>$1</b>. How much are <b>8</b> packets?', template: '${0}', blanks: [{ answer: 8 }], hint: 'Eight lots of $1.', solution: ['8 × 1 = 8.', 'They cost <b>$8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A packet is <b>$1</b> and a drink is <b>$2</b>. How much is this order?', art: meal(4, 3), template: '${0}', blanks: [{ answer: 10 }],
      hint: 'Find the cost of the packets and the cost of the drinks.', solution: ['Packets: 4 × 1 = 4. Drinks: 3 × 2 = 6.', '4 + 6 = <b>$10</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Lina buys <b>7</b> packets at <b>$1</b> each and pays with a <b>$10</b> note. How much change does she get?', template: '${0}', blanks: [{ answer: 3 }], hint: 'What do 7 packets cost?', solution: ['7 packets cost $7.', '10 − 7 = <b>$3</b>.'] },
    { id: 'd', level: 2, type: 'mcq', think: 'error', prompt: 'Arjun buys <b>5</b> packets at $1 and <b>5</b> drinks at $2. He says, "That is $5 and $2, so $7." What did he forget?', options: ['To pay for all 5 drinks', 'To pay for the packets', 'To take away the change'], answer: 0,
      hint: 'How much do 5 drinks cost?', solution: ['$2 is the price of only one drink.', '5 drinks cost 5 × 2 = $10, so the bill is 5 + 10 = <b>$15</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'One set (a packet and a drink) is <b>$3</b>. Wei Ming\'s mother has <b>$12</b>. How many sets can she buy?', template: '{0} sets', blanks: [{ answer: 4 }], hint: 'Count in threes to 12.', solution: ['3, 6, 9, 12: that is 4 threes.', '12 ÷ 3 = <b>4</b> sets.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The stall fries <b>30</b> pieces of chicken. Each packet gets <b>1</b> piece. After selling <b>18</b> packets, how many pieces are left?', template: '{0} pieces', blanks: [{ answer: 12 }], hint: '18 packets use 18 pieces.', solution: ['30 − 18 = <b>12</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Uncle Bakar buys <b>7</b> things. Some are packets ($1) and some are drinks ($2). He pays exactly <b>$10</b>. How many drinks does he buy?', template: '{0} drinks', blanks: [{ answer: 3 }],
      hint: 'Pretend all 7 are packets. How much money is missing?', solution: ['7 packets would cost $7. That is $3 short.', 'Changing a packet into a drink adds $1, so he changes 3.', 'He buys <b>3</b> drinks and 4 packets: 6 + 4 = 10.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> everyday classwork; the last question is stretch.<br><b>Common mistakes:</b> adding the price of one drink instead of all the drinks.<br><b>Tip:</b> let your child work out the bill next time you order. Prices differ from stall to stall; the drink price here is for practice.',
};
const KUIH = [['Kuih malaya', 10], ['Kelupis', 8], ['Penyaram', 6], ['Kuih cincin', 4]];
const kuihPic = () => pictograph(KUIH.map(([n, v]) => [n, '●'.repeat(v / 2)]), '● = 2 pupils');
const kuihBars = () => bars([['Fri', 20], ['Sat', 35], ['Sun', 30], ['Mon', 15]], { max: 40, step: 10, title: 'Kuih sold', label: 'Bar chart of kuih sold. Friday 20, Saturday halfway between 30 and 40, Sunday 30, Monday halfway between 10 and 20.' });
const p2L7 = {
  id: 'p2L7',
  title: 'Maths in Life: Which Kuih Do We Like Best?',
  intro: 'Kuih malaya, kelupis, penyaram or kuih cincin? Class 2 votes for its favourite kuih, and one small dot can stand for <b>more than one</b> pupil.',
  skills: ['Read a pictograph', 'Read a bar chart', 'Compare and add data'],
  explore: {
    setup: `Every pupil in Aisyah's class voted for one kuih. How many pupils chose <b>kelupis</b>?${kuihPic()}`,
    steps: [
      { who: 'weiming', mood: 'think', text: 'I see 4 dots next to kelupis. So 4 pupils?' },
      { who: 'leo', mood: 'teach', text: 'Read the <b>key</b> first! Each dot means <b>2</b> pupils.' },
      { who: 'weiming', text: 'Then I count in twos: 2, 4, 6, 8. <b>8</b> pupils chose kelupis.' },
      { who: 'aisyah', text: 'Kuih malaya has 5 dots, one more than kelupis. One dot is 2 pupils, so <b>2 more</b> pupils like kuih malaya.' },
    ],
  },
  keys: [
    { title: 'Key first', text: 'The key tells you how many each dot stands for.' },
    { title: 'Bars need a scale', text: 'Go from the top of the bar across to the numbers.' },
    { title: 'Halfway', text: 'A bar that stops halfway between 30 and 40 shows 35.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `How many pupils chose <b>penyaram</b>?${kuihPic()}`, template: '{0} pupils', blanks: [{ answer: 6 }], hint: 'Three dots. Each dot is 2 pupils.', solution: ['2, 4, 6.', '<b>6</b> pupils chose penyaram.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `How many <b>more</b> pupils chose kuih malaya than kuih cincin?${kuihPic()}`, template: '{0} more', blanks: [{ answer: 6 }], hint: 'Kuih malaya has 3 more dots.', solution: ['Kuih malaya 10, kuih cincin 4.', '10 − 4 = <b>6</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: `How many pupils voted <b>altogether</b>?${kuihPic()}`, template: '{0} pupils', blanks: [{ answer: 28 }], hint: 'Count all the dots first.', solution: ['5 + 4 + 3 + 2 = 14 dots.', '14 × 2 = <b>28</b> pupils.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>12</b> pupils in another class chose wajid. In a pictograph where ● = 2 pupils, how many ● do you draw?', template: '{0} dots', blanks: [{ answer: 6 }], hint: 'How many twos make 12?', solution: ['12 ÷ 2 = <b>6</b> dots.'] },
    { id: 'e', level: 1, type: 'blanks', prompt: `The chart shows how many boxes of kuih a stall sold. How many were sold on <b>Saturday</b>?${kuihBars()}`, template: '{0} boxes', blanks: [{ answer: 35 }], hint: 'The bar stops halfway between 30 and 40.', solution: ['Halfway between 30 and 40 is <b>35</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `How many boxes were sold on the four days <b>altogether</b>?${kuihBars()}`, template: '{0} boxes', blanks: [{ answer: 100 }], hint: 'Read each bar. Add 35 and 15 first.', solution: ['20, 35, 30 and 15.', '35 + 15 = 50 and 20 + 30 = 50. Altogether <b>100</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: `<b>4</b> new pupils join the class. All 4 choose the <b>same</b> kuih, and now two kuih are <b>equal first</b>. Which kuih did they choose?${kuihPic()}`, options: ['Kelupis', 'Penyaram', 'Kuih cincin'], answer: 1,
      hint: 'Which number becomes 10 when you add 4?', solution: ['Kuih malaya is first with 10.', 'Kelupis 8 + 4 = 12, penyaram 6 + 4 = 10, kuih cincin 4 + 4 = 8.', 'Only <b>penyaram</b> becomes equal first.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork, with some stretch in the last question.<br><b>Common mistakes:</b> counting dots and forgetting the key.<br><b>Tip:</b> ask the family to vote for a favourite kuih and draw the pictograph together. The votes and sales on this page are made up.',
};

/* ---------- Year 3 · weaving, and the tamu ---------- */
const p3L5 = {
  id: 'p3L5',
  title: 'Maths in Life: Weaving with a Mirror',
  intro: 'Brunei weavers make <b>kain tenunan</b> with shining gold thread. Many patterns are the same on both sides, like a picture and its mirror image. We drew some new patterns on squared paper so you can plan the thread.',
  skills: ['Lines of symmetry', 'Mirror squares', 'Repeating patterns'],
  explore: {
    setup: 'Lina\'s aunt has planned the <b>left half</b> of a pattern. The right half must be its mirror image. How many gold squares will the whole pattern have?',
    art: () => motif(HALF, { fold: 4, hide: 4, label: 'A squared-paper pattern: the left half is woven, the right half is still blank, with a mirror line between them' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I count the gold squares in the left half, row by row: 1 + 2 + 2 + 2 + 2 + 1 = <b>10</b>.' },
      { who: 'leo', mood: 'teach', text: 'Each gold square has a <b>partner</b> on the other side of the mirror line, just as far away from it.' },
      { who: 'chloe', text: 'So the right half has 10 too. The whole pattern has 2 × 10 = <b>20</b> gold squares.', art: () => motif(RING, { fold: 4, label: 'The finished pattern: a gold ring with a mirror line down the middle' }) },
      { who: 'arjun', text: 'If I fold it across the middle, the top matches the bottom as well. This pattern has <b>2 lines of symmetry</b>!', art: () => motif(RING, { fold: 4, across: true, label: 'The finished pattern with one mirror line down the middle and one across the middle' }) },
    ],
  },
  keys: [
    { title: 'Line of symmetry', text: 'Fold along it and the two halves match exactly.' },
    { title: 'Mirror partners', text: 'Partners are the same distance from the line, on opposite sides.' },
    { title: 'Squares on the line', text: 'A square that sits on the mirror line is its own partner. Count it once.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The left half of a pattern has <b>7</b> gold squares. The right half is its mirror image. How many gold squares are there altogether?', template: '{0} squares', blanks: [{ answer: 14 }], hint: 'Every gold square has a partner.', solution: ['7 + 7 = <b>14</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'How many <b>lines of symmetry</b> does this pattern have?', art: motif(['#...#', '##.##', '#####', '#####'], { label: 'A pattern with 4 rows. Row 1: gold in columns 1 and 5. Row 2: gold in columns 1, 2, 4 and 5. Rows 3 and 4: all gold.' }), options: ['0', '1', '2'], answer: 1,
      hint: 'Try folding left to right. Then try folding top to bottom.', solution: ['Left to right, the halves match.', 'Top to bottom, they do not: the top row has 2 gold squares and the bottom row has 5.', 'It has <b>1</b> line of symmetry.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'This cloth is <b>10</b> squares wide, with the mirror line down the middle. The gold square is in column <b>3</b>. In which column is its partner?', art: motif(['..#.......'], { fold: 5, numbers: true, label: 'A strip of 10 squares numbered 1 to 10 with a mirror line between 5 and 6. Column 3 is gold.' }), template: 'column {0}', blanks: [{ answer: 8 }],
      hint: 'Column 5 matches column 6. Column 4 matches column 7.', solution: ['5 and 6, 4 and 7, 3 and <b>8</b>.', 'Check: partners always add up to 11.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'The border repeats <b>diamond, star, leaf, leaf</b>. What is the <b>18th</b> shape?', art: strip('dslldsll'), options: ['diamond', 'star', 'leaf'], answer: 1,
      hint: 'The pattern repeats every 4 shapes. How many are left after 16?', solution: ['18 ÷ 4 = 4 remainder 2.', 'The 2nd shape in the repeat is the <b>star</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'One small pattern uses <b>12</b> gold squares. A strip has <b>9</b> of these patterns. How many gold squares is that?', template: '{0} squares', blanks: [{ answer: 108 }], hint: '9 × 12 = 9 × 10 + 9 × 2.', solution: ['9 × 10 = 90 and 9 × 2 = 18.', '90 + 18 = <b>108</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A pattern has <b>5</b> gold squares <b>on</b> the mirror line and <b>8</b> gold squares to the left of it. How many gold squares are there in the whole pattern?', template: '{0} squares', blanks: [{ answer: 21 }], hint: 'The 8 have partners. The 5 on the line do not.', solution: ['8 × 2 = 16.', '16 + 5 = <b>21</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A pattern with a mirror line has <b>25</b> gold squares altogether. What is the <b>smallest</b> number of gold squares that can sit on the mirror line?', template: '{0}', blanks: [{ answer: 1 }],
      hint: 'The squares that are not on the line come in pairs. Is 25 odd or even?', solution: ['Squares off the line come in pairs, so they make an even number.', '25 is odd, so there must be at least one on the line: 24 + <b>1</b> = 25.'] },
  ],
  adult: '<b>Curriculum area:</b> Geometry. <b>Level:</b> classwork with some stretch.<br><b>About the patterns:</b> they are simple new designs for counting. They are not traditional kain tenunan motifs, which have their own names and meanings.<br><b>Common mistakes:</b> doubling the squares on the mirror line; copying the half instead of flipping it.<br><b>Tip:</b> look at a real piece of cloth together and hunt for lines of symmetry.',
};
const TAMU = [['Paku', 40], ['Kangkong', 55], ['Cucumber', 30], ['Limes', 45]];
const tamu = () => bars(TAMU, { max: 60, step: 10, title: 'Bundles sold', label: 'Bar chart of bundles sold. Paku 40, kangkong halfway between 50 and 60, cucumber 30, limes halfway between 40 and 50.' });
const p3L6 = {
  id: 'p3L6',
  title: 'Maths in Life: A Morning at the Tamu',
  intro: 'At the <b>tamu</b>, the open-air market, sellers bring paku, kangkong, cucumbers and limes from their gardens. A bar chart shows a whole morning\'s work at one glance.',
  skills: ['Read a scale', 'Add and compare data', 'Money from a chart'],
  explore: {
    setup: `Mak Cik Rokiah counted the bundles she sold at the tamu this morning. Which vegetable sold the most, and how many bundles was that?${tamu()}`,
    steps: [
      { who: 'arjun', text: 'The tallest bar is <b>kangkong</b>. But its top is not on a line.' },
      { who: 'leo', mood: 'teach', text: 'Look at the scale. Each step is 10. The bar stops <b>halfway</b> between 50 and 60.' },
      { who: 'arjun', text: 'Halfway is 5 more than 50, so she sold <b>55</b> bundles of kangkong.' },
      { who: 'chloe', text: 'Each bundle costs $1, so the kangkong brought in <b>$55</b>. The chart helps her decide what to pick tomorrow!' },
    ],
  },
  keys: [
    { title: 'Check the step', text: 'See how much one step on the scale is worth.' },
    { title: 'Between two lines', text: 'Halfway in a step of 10 means 5 more.' },
    { title: 'Compare bars', text: 'Read both bars first, then subtract.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `How many bundles of <b>limes</b> were sold?${tamu()}`, template: '{0} bundles', blanks: [{ answer: 45 }], hint: 'The bar stops halfway between 40 and 50.', solution: ['Halfway between 40 and 50 is <b>45</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `How many <b>more</b> bundles of kangkong than cucumbers were sold?${tamu()}`, template: '{0} more', blanks: [{ answer: 25 }], hint: 'Kangkong 55, cucumber 30.', solution: ['55 − 30 = <b>25</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: `How many bundles were sold <b>altogether</b>?${tamu()}`, template: '{0} bundles', blanks: [{ answer: 170 }], hint: 'Add 55 and 45 first.', solution: ['55 + 45 = 100 and 40 + 30 = 70.', 'Altogether <b>170</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `Paku costs <b>$2</b> a bundle. How much money did the paku bring in?${tamu()}`, template: '${0}', blanks: [{ answer: 80 }], hint: 'How many bundles of paku were sold?', solution: ['40 bundles at $2: 40 × 2 = <b>$80</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: `Which pairs add up to <b>85</b> bundles?${tamu()}`, options: ['Paku and limes', 'Kangkong and cucumber', 'Paku and kangkong'], answer: [0, 1], hint: 'Work out the total for each pair.', solution: ['Paku and limes: 40 + 45 = 85.', 'Kangkong and cucumber: 55 + 30 = 85.', 'Paku and kangkong: 40 + 55 = 95.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'On Friday three sellers sold <b>150</b> bundles altogether. The first sold <b>40</b> and the second sold <b>65</b>. How tall is the third seller\'s bar?', template: '{0} bundles', blanks: [{ answer: 45 }], hint: 'Take the first two away from 150.', solution: ['40 + 65 = 105.', '150 − 105 = <b>45</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork, with some stretch at the end.<br><b>Common mistakes:</b> reading a bar that stops between two lines as the line below it.<br><b>Tip:</b> on your next visit to the tamu, count the kinds of vegetables on one table and draw the bars. The sales on this page are made up.',
};

/* ---------- Year 4 · the bridge ---------- */
const L3 = {
  id: 'L3',
  title: 'Maths in Life: The Long Bridge to Temburong',
  intro: 'Temburong used to be a boat ride away, or a drive through another country. On <b>17 March 2020</b> a bridge about <b>30 km</b> long opened across Brunei Bay. How much time does it save?',
  skills: ['Distance, speed and time', 'Add and subtract decimals', 'Hours and minutes'],
  explore: {
    setup: 'Lina lives in Temburong and her cousins live near Bandar Seri Begawan. The boat took about <b>45 minutes</b>. By car, the bridge is about <b>30 km</b>. If the car goes at a steady <b>60 km/h</b>, how long does the bridge take, and how much time does Lina save?',
    art: () => bridge(),
    steps: [
      { who: 'chloe', mood: 'think', text: '60 km/h means 60 km in one hour, which is 60 minutes.' },
      { who: 'leo', mood: 'teach', text: 'So the car goes <b>1 km every minute</b>. That makes the sum easy!' },
      { who: 'chloe', text: '30 km takes <b>30 minutes</b>. The boat took 45 minutes, so I save 45 − 30 = <b>15 minutes</b> on each trip.' },
      { who: 'weiming', text: 'There and back, that is 30 minutes saved. You could play one more game with your cousins!' },
    ],
  },
  keys: [
    { title: '60 km/h', text: '60 km in 60 minutes is 1 km every minute.' },
    { title: 'Line up the points', text: 'When you add 3.6, 14.5 and 11.8, keep the decimal points in line.' },
    { title: 'Minutes to hours', text: '60 minutes make 1 hour. 150 minutes = 2 hours 30 minutes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A bus crosses the <b>30 km</b> bridge at a steady <b>60 km/h</b>. How many minutes does it take?', template: '{0} minutes', blanks: [{ answer: 30 }], hint: 'At 60 km/h, the bus goes 1 km every minute.', solution: ['30 km is half of 60 km, so it takes half an hour: <b>30 minutes</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The three main parts of the bridge are shown. What is their total length?', art: bridge(), template: '{0} km', blanks: [{ answer: 29.9 }], hint: 'Add 3.6 + 14.5 first.', solution: ['3.6 + 14.5 = 18.1.', '18.1 + 11.8 = <b>29.9 km</b>, which is about 30 km.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How much longer is the part <b>over the bay</b> than the part <b>over the swamp forest</b>?', art: bridge(), template: '{0} km', blanks: [{ answer: 2.7 }], hint: 'Take 11.8 away from 14.5.', solution: ['14.5 − 11.8 = <b>2.7 km</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A family drives across the bridge and back, <b>60 km</b> in all. Their car goes <b>12 km</b> on each litre of petrol. How many litres do they use?', template: '{0} litres', blanks: [{ answer: 5 }], hint: 'How many twelves are in 60?', solution: ['60 ÷ 12 = <b>5 litres</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Petrol costs <b>53 sen</b> a litre. How much do <b>5 litres</b> cost, in dollars?', template: '${0}', blanks: [{ answer: 2.65 }], hint: '5 × 53 sen, then change sen into dollars.', solution: ['5 × 53 = 265 sen.', '265 sen = <b>$2.65</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The bridge saves Lina\'s mother <b>15 minutes</b> on each trip. She goes to work and back on <b>5 days</b> a week. How much time does she save in a week?', template: '{0} hours {1} minutes', blanks: [{ answer: 2 }, { answer: 30 }], hint: 'There and back on 5 days is 10 trips.', solution: ['10 × 15 = 150 minutes.', '150 = 120 + 30, so she saves <b>2 hours 30 minutes</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'On the 30 km bridge, car A drives at <b>60 km/h</b> and car B at <b>80 km/h</b>. They start together. How many minutes does car A finish after car B?', template: '{0} minutes', blanks: [{ answer: 7.5 }], hint: 'At 80 km/h, 10 km takes 60 ÷ 8 = 7.5 minutes.', solution: ['Car A: 30 minutes.', 'Car B: 80 km takes 60 minutes, so 10 km takes 7.5 minutes and 30 km takes 22.5 minutes.', '30 − 22.5 = <b>7.5 minutes</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> classwork with some stretch; speed is an early look for Year 4.<br><b>Facts:</b> the Temburong Bridge is about 30 km long and opened on 17 March 2020. The three lengths are for the Mentiri road, the Brunei Bay viaduct and the Temburong viaduct. The boat took about 45 minutes. The steady speeds are for practice, so real trips take longer.<br><b>Tip:</b> on your next long drive, let your child guess the time from the distance.',
};

/* ---------- Year 5 · tides and rain ---------- */
const p5L4 = {
  id: 'p5L4',
  title: 'Maths in Life: High Tide, Low Tide',
  intro: 'Under the houses of Kampong Ayer the river rises and falls with the sea. A <b>line graph</b> shows how something changes with time: the tide in a day, or the rain from month to month.',
  skills: ['Read a line graph', 'Find the fastest change', 'Find the mean from a graph'],
  explore: {
    setup: `Aisyah read a painted pole at the jetty every 2 hours and drew this graph. A big boat needs at least <b>1.5 m</b> of water. When can it come to the jetty?${tide()}`,
    steps: [
      { who: 'aisyah', text: 'Each dot is a reading I took. The water was highest at <b>12 noon</b>: 2 m.' },
      { who: 'weiming', mood: 'think', text: 'I put my ruler across at 1.5 m. The graph is above it at <b>10 am, 12 noon and 2 pm</b>.' },
      { who: 'leo', mood: 'teach', text: 'The line between two dots helps us <b>estimate</b>. We did not measure there, but the water does not jump.' },
      { who: 'aisyah', text: 'So the boat can come from about 10 am until a little after 2 pm. After that the water is too low.' },
    ],
  },
  keys: [
    { title: 'Dots are facts', text: 'A dot is a real reading. The line between dots is an estimate.' },
    { title: 'Steep means fast', text: 'The steeper the line, the faster the change.' },
    { title: 'Mean', text: 'Add all the readings, then divide by how many there are.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `What was the height of the water at <b>10 am</b>?${tide()}`, template: '{0} m', blanks: [{ answer: 1.6 }], hint: 'Go up from 10 am to the dot, then across. Each step is 0.2 m.', solution: ['The dot is on the <b>1.6 m</b> line.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `What is the difference between the <b>highest</b> and the <b>lowest</b> readings?${tide()}`, template: '{0} m', blanks: [{ answer: 1.4 }], hint: 'Highest: 12 noon. Lowest: 6 am or 6 pm.', solution: ['2 − 0.6 = <b>1.4 m</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: `When did the water <b>rise fastest</b>?${tide()}`, options: ['6 am to 8 am', '8 am to 10 am', '10 am to 12 noon'], answer: 1, hint: 'Which part of the line is the steepest going up?', solution: ['6 to 8 am: 0.4 m. 8 to 10 am: 0.6 m. 10 am to noon: 0.4 m.', 'It rose fastest from <b>8 am to 10 am</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `Use the line to <b>estimate</b> the height at <b>1 pm</b>, halfway between the readings at 12 noon and 2 pm.${tide()}`, template: '{0} m', blanks: [{ answer: 1.85 }], hint: 'Halfway between 2 and 1.7.', solution: ['2 + 1.7 = 3.7.', '3.7 ÷ 2 = <b>1.85 m</b>.'] },
    { id: 'e', level: 1, type: 'blanks', prompt: `How much <b>less</b> rain fell in March than in January?${rain()}`, template: '{0} mm', blanks: [{ answer: 190 }], hint: 'January 310 mm, March 120 mm.', solution: ['310 − 120 = <b>190 mm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `The six readings are 310, 150, 120, 200, 240 and 210 mm. What was the <b>mean</b> rain for a month?${rain()}`, template: '{0} mm', blanks: [{ answer: 205 }], hint: 'Add all six, then divide by 6.', solution: ['310 + 150 + 120 + 200 + 240 + 210 = 1 230.', '1 230 ÷ 6 = <b>205 mm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'With the <b>July</b> reading, the mean of the seven months becomes <b>200 mm</b>. The first six months add up to 1 230 mm. How much rain fell in July?', template: '{0} mm', blanks: [{ answer: 170 }], hint: 'What must the seven months add up to?', solution: ['7 × 200 = 1 400.', '1 400 − 1 230 = <b>170 mm</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> classwork with some stretch.<br><b>Common mistakes:</b> treating the line between two dots as a measured fact; reading the wrong scale step.<br><b>Tip:</b> tide tables for Muara are printed each year. Look one up together and plot a day. The tide and rain numbers on this page are made up for practice, so do not use them to plan a trip.',
};

/* ---------- Year 6 · two dollars ---------- */
const p6L5 = {
  id: 'p6L5',
  title: 'Maths in Life: Two Dollars, One Value',
  intro: 'Since <b>1967</b>, one Brunei dollar and one Singapore dollar have had the <b>same value</b>. The ringgit is different, so shopping in Miri needs a rate. Add a sale sign, and you need percentages too!',
  skills: ['Exchange rates', 'Percentage discount', 'Find the original price'],
  explore: {
    setup: 'Arjun\'s father wants a school bag. In Bandar Seri Begawan it is <b>$60</b> with <b>20% off</b>. In Singapore the same bag is <b>S$50</b>. Which is cheaper?',
    art: () => tag(['$60', '20% off'], 'A price tag: 60 dollars, 20% off'),
    steps: [
      { who: 'arjun', mood: 'think', text: '20% of $60 is 60 ÷ 5 = <b>$12</b>. So the bag here is 60 − 12 = <b>$48</b>.' },
      { who: 'leo', mood: 'teach', text: 'Shortcut: 20% off means you pay <b>80%</b>. 80% of 60 is 48.' },
      { who: 'arjun', text: 'And S$50 is just B$50, because the two dollars have the <b>same value</b>. No sum needed!' },
      { who: 'chloe', text: 'So the bag here is <b>$2</b> cheaper, and nobody has to pay for a flight.' },
    ],
  },
  keys: [
    { title: 'At par', text: 'B$1 = S$1, so the number stays the same.' },
    { title: 'Pay the rest', text: '20% off means pay 80%. 25% off means pay 75%.' },
    { title: 'Go back to 100%', text: 'If 75% is $36, find 25% first, then 100%.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Aisyah\'s aunt comes home from Singapore with <b>S$25</b>. How many Brunei dollars is that worth?', template: 'B${0}', blanks: [{ answer: 25 }], hint: 'The two dollars have the same value.', solution: ['B$1 = S$1, so S$25 = <b>B$25</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A football is <b>$40</b>. In the sale it is <b>15% off</b>. What is the sale price?', template: '${0}', blanks: [{ answer: 34 }], hint: '10% of 40 is 4. 5% is half of that.', solution: ['15% of 40 = 4 + 2 = 6.', '40 − 6 = <b>$34</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'A <b>$100</b> table is on sale. Shop P takes <b>20% off</b>. Shop Q takes <b>10% off</b>, then <b>10% off the new price</b>. Which shop is cheaper?', options: ['Shop P', 'Shop Q', 'They are the same'], answer: 0, hint: 'In shop Q, the second 10% is 10% of $90.', solution: ['Shop P: 100 − 20 = $80.', 'Shop Q: 100 − 10 = 90, then 90 − 9 = $81.', '<b>Shop P</b> is $1 cheaper.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The practice rate is <b>$1 = RM3.20</b>. A bag in Miri costs <b>RM160</b>. How many Brunei dollars is that?', template: '${0}', blanks: [{ answer: 50 }], hint: 'Divide by 3.20.', solution: ['160 ÷ 3.2 = 1600 ÷ 32 = <b>$50</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A money changer takes a <b>$2</b> fee and changes the rest at <b>$1 = RM3.20</b>. Wei Ming\'s mother hands over <b>$52</b>. How many ringgit does she get?', template: 'RM{0}', blanks: [{ answer: 160 }], hint: 'Take the fee away first.', solution: ['52 − 2 = 50.', '50 × 3.20 = <b>RM160</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'After <b>25% off</b>, a pair of shoes costs <b>$36</b>. What was the price before the sale?', template: '${0}', blanks: [{ answer: 48 }], hint: '$36 is 75% of the old price. How much is 25%?', solution: ['75% is $36, so 25% is 36 ÷ 3 = $12.', '100% is 4 × 12 = <b>$48</b>. Check: 48 − 12 = 36.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A game is <b>$45</b> with <b>20% off</b> in Bandar Seri Begawan, and <b>RM120</b> in Miri. The practice rate is <b>$1 = RM3.20</b>. How much cheaper is it in Bandar Seri Begawan?', template: '${0}', blanks: [{ answer: 1.5 }], hint: 'Work out both prices in Brunei dollars.', solution: ['Bandar Seri Begawan: 80% of 45 = $36.', 'Miri: 120 ÷ 3.2 = $37.50.', '37.50 − 36 = <b>$1.50</b> cheaper.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> classwork with some stretch; the last two questions are stretch.<br><b>Facts:</b> under an agreement from 1967, Brunei and Singapore exchange their dollars at par. The ringgit rate here is a round practice number, not today\'s rate.<br><b>Common mistakes:</b> adding two discounts (10% and 10% is not 20%); taking 25% of the sale price to get back to the old price.<br><b>Tip:</b> read sale signs together and ask, "What percentage do we still pay?"',
};

export const BRUNEI = { p1L5, p2L6, p2L7, p3L5, p3L6, L3, p5L4, p6L5 };
export default BRUNEI;
