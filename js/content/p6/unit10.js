// P6 Unit 10 · Data and Chance — original content.
// Data Handling and Likelihood: complete pie charts with 45°, 90° and 180° slices; say how likely an event is, with a reason.
import { pie, grid } from '../chart.js';

const JOBS = pie([['sweeping', 180, '180°'], ['painting', 90, '90°'], ['planting', 45, '45°'], ['serving', 45, '45°']], { title: 'Gotong-royong jobs', label: 'Pie chart of gotong-royong jobs. Sweeping 180°, painting 90°, planting 45°, serving 45°.' });
const LANG = pie([['Netball', 180, '180°'], ['Chess', 90, '90°'], ['Choir', 90, '90°']], { title: 'Clubs', label: 'Pie chart of clubs. Netball 180°, chess 90°, choir 90°.' });
const KUIH = pie([['karipap', 180, '180°'], ['onde-onde', 90, '90°'], ['seri muka', 45, '45°'], ['kuih lapis', 45, '45°']], { title: 'Kuih on a tray', label: 'Pie chart of kuih. Karipap 180°, onde-onde 90°, seri muka 45°, kuih lapis 45°.' });
const MISS = pie([['Temburong', 180, '180°'], ['Tutong', 90, '90°'], ['Muara', 45, '45°'], ['Seria', 45, '?']], { title: 'Holiday plans', label: 'Pie chart of holiday plans. Temburong 180°, Tutong 90°, Muara 45°, Seria unknown.' });

// ---------- t22 · Completing pie charts ----------
const t22 = {
  id: 'p6t22',
  title: 'Completing Pie Charts',
  intro: 'To <b>draw</b> a pie chart, you turn numbers into <b>angles</b>. A full turn is <b>360°</b>, so a half is 180°, a quarter is 90° and an eighth is 45°. Know these three slices and you can complete many pie charts.',
  skills: ['Turn a number into an angle', 'Turn an angle into a number', 'Check that angles make 360°'],
  explore: {
    setup: `<b>40</b> people come to a gotong-royong at the balai raya. Wei Ming writes down who did which job. Now he wants to draw a pie chart. How big should each slice be?${grid(['Job', 'People'], ['sweeping', 20], ['painting', 10], ['planting', 5], ['serving drinks', 5])}`,
    steps: [
      { who: 'weiming', mood: 'think', text: 'I have numbers of people, but a pie chart needs angles.' },
      { who: 'leo', mood: 'teach', text: 'Ask: what <b>fraction</b> of all 40 people is each job? Then take the same fraction of <b>360°</b>.' },
      { who: 'weiming', text: 'Sweeping is 20 out of 40. That is a half, and half of 360° is <b>180°</b>.' },
      { who: 'aisyah', text: 'Painting is 10 out of 40, a quarter: <b>90°</b>. Planting is 5 out of 40, an eighth: 360° ÷ 8 = <b>45°</b>. Serving drinks is 45° too.' },
      { who: 'leo', mood: 'teach', text: `Check that the angles close the circle: 180° + 90° + 45° + 45° = <b>360°</b> ✓. Now draw it.${JOBS}` },
      { who: 'weiming', mood: 'happy', text: 'The chart shows it at once: half of the people were sweeping!' },
    ],
  },
  keys: [
    { title: 'Three slices', text: 'A half is 180°, a quarter is 90° and an eighth is 45°.' },
    { title: 'Number to angle', text: 'Find the fraction of the total. Take the same fraction of 360°.' },
    { title: 'Angle to number', text: '90° is a quarter, so divide the total by 4. For 45°, divide by 8.' },
    { title: 'Check', text: 'All the angles must add up to 360°.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A <b>quarter</b> of a class likes durian ice cream. What is the angle of that slice? What angle shows an <b>eighth</b> of the class?', template: 'a quarter: {0}°<br>an eighth: {1}°', blanks: [{ answer: 90 }, { answer: 45 }],
      hint: 'A full circle is 360°.', solution: ['360° ÷ 4 = <b>90°</b>.', '360° ÷ 8 = <b>45°</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `The pie chart shows the clubs of <b>24</b> pupils. How many pupils are in the <b>Netball</b> club?${LANG}`, template: '{0} pupils', blanks: [{ answer: 12 }],
      hint: '180° is what fraction of 360°?', solution: ['180° is half of the circle.', 'Half of 24 is <b>12</b> pupils.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: `Everyone chose one place. What is the angle of the <b>Seria</b> slice?${MISS}`, template: '{0}°', blanks: [{ answer: 45 }],
      hint: 'All the angles add up to 360°.', solution: ['180° + 90° + 45° = 315°.', '360° − 315° = <b>45°</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `A tray has <b>16</b> pieces of kuih. How many are <b>onde-onde</b>? How many are <b>seri muka</b>?${KUIH}`, template: 'onde-onde: {0}<br>seri muka: {1}', blanks: [{ answer: 4 }, { answer: 2 }],
      hint: '90° is a quarter. 45° is an eighth.', solution: ['16 ÷ 4 = <b>4</b> onde-onde.', '16 ÷ 8 = <b>2</b> seri muka.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `An orchard in Raub has <b>32</b> fruit trees. Find the angle for each slice of the pie chart.${grid(['Tree', 'Number'], ['durian', 16], ['rambutan', 8], ['mango', 4], ['langsat', 4])}`, template: 'durian: {0}°<br>rambutan: {1}°<br>mango: {2}°', blanks: [{ answer: 180 }, { answer: 90 }, { answer: 45 }],
      hint: 'What fraction of 32 is each number?', solution: ['16 of 32 is a half: <b>180°</b>. 8 of 32 is a quarter: <b>90°</b>.', '4 of 32 is an eighth: <b>45°</b>. Langsat is 45° too, and the total is 360° ✓.'] },
    { id: 'f', level: 2, type: 'mcq', think: 'error', prompt: 'Kiran plans a pie chart with slices of <b>180°, 90°, 90°</b> and <b>45°</b>. What is wrong?', options: ['A pie chart cannot have four slices.', 'The angles add up to more than 360°.', 'Two slices cannot have the same angle.'], answer: 1,
      hint: 'Add the four angles.', solution: ['180° + 90° + 90° + 45° = 405°.', 'A circle has only 360°. <b>The angles add up to more than 360°.</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'In a pie chart about breakfast, the <b>45°</b> slice for roti kosong stands for <b>6 pupils</b>. How many pupils are there altogether? How many are in the <b>90°</b> slice?', template: 'altogether: {0} pupils<br>90° slice: {1} pupils', blanks: [{ answer: 48 }, { answer: 12 }],
      hint: 'How many 45° slices fill the circle?', solution: ['360° ÷ 45° = 8 slices, and 8 × 6 = <b>48</b> pupils.', '90° is two 45° slices: 2 × 6 = <b>12</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A pie chart shows <b>120</b> people at a food festival in Labi. Two slices are <b>90°</b> each. The other <b>three slices are equal</b>. How many people are in <b>each</b> of the three equal slices?', template: '{0} people', blanks: [{ answer: 20 }],
      hint: 'How many degrees are left for the three equal slices?', solution: ['360° − 90° − 90° = 180°, and 180° ÷ 3 = 60°. 60° is a sixth of the circle.', '120 ÷ 6 = <b>20</b> people.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A pie chart shows <b>40</b> pupils: 180° for football, 90° for netball and 90° for silat. Then <b>5 pupils move from football to silat</b>. What is the new angle for <b>football</b>? What is it for <b>silat</b>?', template: 'football: {0}°<br>silat: {1}°', blanks: [{ answer: 135 }, { answer: 135 }],
      hint: 'What angle do 5 of the 40 pupils stand for?', solution: ['5 of 40 is an eighth of the circle: 45°.', 'Football: 180° − 45° = <b>135°</b>. Silat: 90° + 45° = <b>135°</b>. Now they are equal, with 15 pupils each ✓.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> writing the number of people as the angle; forgetting to check that the angles add up to 360°.<br><b>Tip:</b> fold a paper circle in half, then in half again, and again. Your child will see 180°, 90° and 45°.',
};

// ---------- t23 · How likely, and why? ----------
const WORDS = ['impossible', 'less likely', 'equally likely', 'more likely', 'certain'];
const t23 = {
  id: 'p6t23',
  title: 'How Likely, and Why?',
  intro: 'It is easy to say "It will probably happen". A good thinker also says <b>why</b>. Count all the ways, count the ways you want, and compare them with a <b>half</b>. Then choose a word: <b>impossible, less likely, equally likely, more likely</b> or <b>certain</b>.',
  skills: ['Count all the ways', 'Give a good reason', 'Compare two events'],
  explore: {
    setup: 'Teacher puts the names of all <b>30</b> pupils of 6 Cempaka into a box: <b>20 girls</b> and <b>10 boys</b>. She will draw <b>one</b> name to ring the school bell. Lina and Wei Ming guess who it will be.',
    steps: [
      { who: 'weiming', text: 'It will be a boy. A boy was chosen last week!' },
      { who: 'leo', mood: 'teach', text: 'Is that a good <b>reason</b>? The box does not remember last week. Count the names instead.' },
      { who: 'chloe', text: 'There are 30 names, and 20 are girls. Half of 30 is 15, and 20 is more than 15. So a girl is <b>more likely</b>.' },
      { who: 'weiming', mood: 'think', text: 'A boy has 10 names out of 30. That is less than half, so a boy is <b>less likely</b>. But it can still happen!' },
      { who: 'chloe', text: 'It is <b>certain</b> that the name is from 6 Cempaka, because all the names are. A pupil from 6 Melur is <b>impossible</b>, because none of their names are in the box.' },
      { who: 'leo', mood: 'teach', text: 'Now your words have reasons. The number of ways tells you, not luck and not last week.' },
      { who: 'weiming', mood: 'happy', text: 'And if there were 15 girls and 15 boys, a girl and a boy would be <b>equally likely</b>!' },
    ],
  },
  keys: [
    { title: 'Count first', text: 'How many ways are there in all? How many do you want?' },
    { title: 'Compare with a half', text: 'More than half: more likely. Exactly half: equally likely. Less than half: less likely.' },
    { title: 'The two ends', text: 'No way at all: impossible. Every way: certain.' },
    { title: 'Good reasons', text: 'Use numbers. Luck and last time are not reasons.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Ten cards are numbered <b>1 to 10</b>. You pick one without looking. How likely is a number <b>bigger than 3</b>?', options: WORDS, answer: 3,
      hint: 'List the numbers bigger than 3. Is that more than 5 cards?', solution: ['4, 5, 6, 7, 8, 9 and 10 are bigger than 3. That is 7 of the 10 cards.', '7 is more than half of 10, so it is <b>more likely</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'You pick one letter from the word <b>MALAYSIA</b>. How likely is the letter <b>A</b>?', options: WORDS, answer: 1,
      hint: 'Count all the letters. Then count the letter A.', solution: ['There are 8 letters: M, A, L, A, Y, S, I, A. Three of them are A.', '3 is less than half of 8, so it is <b>less likely</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You roll a dice numbered 1 to 6. How likely is a <b>two-digit</b> number?', options: WORDS, answer: 0,
      hint: 'What is the smallest two-digit number?', solution: ['The smallest two-digit number is 10. A dice shows only 1 to 6.', 'It is <b>impossible</b>.'] },
    { id: 'd', level: 2, type: 'mcq', think: 'explain', prompt: 'A box has <b>12 red</b> pens and <b>3 blue</b> pens. A red pen is more likely. Which is the <b>best reason</b>?', options: ['Red is a lucky colour.', '12 of the 15 pens are red, which is more than half.', 'A red pen was picked last time.'], answer: 1,
      hint: 'A good reason uses numbers from the box.', solution: ['Luck and last time do not change what is in the box.', '<b>12 of the 15 pens are red, which is more than half.</b>'] },
    { id: 'e', level: 2, type: 'mcq', think: 'data', prompt: 'A pupil in Tutong wrote down the bus times for <b>20</b> school days. The bus was late on <b>3</b> days. You choose one of these days without looking. How likely is it that the bus was <b>late</b>?', options: WORDS, answer: 1,
      hint: 'Half of 20 days is 10 days.', solution: ['3 of the 20 days were late. That is much less than half.', 'It is <b>less likely</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'You roll a dice once. Put these events in order, from the <b>least likely</b> to the <b>most likely</b>.<br><b>P:</b> an even number<br><b>Q:</b> a number less than 6<br><b>R:</b> the number 1', options: ['R, P, Q', 'P, R, Q', 'Q, P, R'], answer: 0,
      hint: 'Count the ways for each event out of 6.', solution: ['P: 2, 4, 6 is 3 ways. Q: 1, 2, 3, 4, 5 is 5 ways. R: 1 way.', 'From least to most likely: <b>R, P, Q</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'You toss a <b>50 sen</b> coin and a <b>20 sen</b> coin together. How likely are you to get <b>exactly one head</b>?', options: WORDS, answer: 2,
      hint: 'List all the results: 50 sen first, then 20 sen.', solution: ['There are 4 results: head and head, head and tail, tail and head, tail and tail.', 'Two of the four have exactly one head. That is half, so getting it and not getting it are <b>equally likely</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bag has <b>4 green</b> guli and <b>8 yellow</b> guli. What is the <b>smallest</b> number of green guli you must add so that green becomes <b>more likely</b> than yellow?', template: '{0} green guli', blanks: [{ answer: 5 }],
      hint: 'If green and yellow are equal, they are equally likely. You need one more than that.', solution: ['Adding 4 makes 8 green and 8 yellow: equally likely.', 'Add one more: <b>5</b>. Then 9 of the 17 guli are green.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'You roll a <b>red</b> dice and a <b>blue</b> dice and add the two numbers. In how many ways can you get a total of <b>7</b>? In how many ways can you get <b>12</b>?', template: 'total 7: {0} ways<br>total 12: {1} way', blanks: [{ answer: 6 }, { answer: 1 }],
      hint: 'Red 1 and blue 6 is one way. Red 6 and blue 1 is another way.', solution: ['Total 7: 1 + 6, 2 + 5, 3 + 4, 4 + 3, 5 + 2, 6 + 1. That is <b>6</b> ways.', 'Total 12: only 6 + 6. That is <b>1</b> way. So 7 is more likely than 12.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> classwork with some stretch.<br><b>Common mistakes:</b> giving luck or an earlier result as a reason; thinking "less likely" means it cannot happen.<br><b>Tip:</b> before a family trip, ask "How likely is rain, and why?" and check the weather forecast together. A gentler start is Year 4 Topic 32.',
};

export default { p6t22: t22, p6t23: t23 };
