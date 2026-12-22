// P1 Unit 12 · Money, Time and Measuring — original content.
// Topics: notes and coins (3.1, 3.2); time in hours (5.1); the calendar (5.2); length with body units and cm (6.1, 6.2).
import { cash, oclock, month, cmRuler, clips } from './draw.js';

// ---------- t29 · Coins and notes ----------
const t29 = {
  id: 'p1t29',
  title: 'Coins and Notes',
  intro: 'Brunei money has notes and coins. In Year 1 we use the <b>$1</b>, <b>$5</b> and <b>$10</b> notes and the <b>5, 10, 20</b> and <b>50 sen</b> coins. <b>100 sen</b> is the same as <b>$1</b>.',
  skills: ['Know our notes and coins', 'Swap for the same value', 'Spend, save and compare'],
  explore: {
    setup: 'Arjun has one <b>50 sen</b> coin. At Uncle Muthu\'s sundry shop he wants to share his money with Lina, so he asks to <b>change</b> the coin into smaller coins. Which coins can Uncle Muthu give him?',
    art: () => cash(['50']),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I give one coin and I get many coins. Am I richer now?' },
      { who: 'leo', mood: 'teach', text: 'No! When you change money, the <b>value stays the same</b>. It must still be 50 sen.' },
      { who: 'chloe', text: '20 sen + 20 sen + 10 sen = <b>50 sen</b>. That works.', art: () => cash(['20', '20', '10']) },
      { who: 'arjun', text: 'Five 10 sen coins work too: 10, 20, 30, 40, <b>50 sen</b>.', art: () => cash(['10', '10', '10', '10', '10']) },
      { who: 'leo', mood: 'teach', text: 'And two 50 sen coins make 100 sen. That is <b>$1</b>.', art: () => cash(['50', '50']) },
      { who: 'arjun', mood: 'happy', text: 'More coins does not mean more money. I will save one coin in my tabung!' },
    ],
  },
  keys: [
    { title: 'Notes', text: '$1 is blue, $5 is green and $10 is red.' },
    { title: 'Coins', text: '5 sen, 10 sen, 20 sen and 50 sen.' },
    { title: 'Same value', text: '50 sen + 50 sen = 100 sen = $1.' },
    { title: 'Need or want?', text: 'Buy what you <b>need</b> first. Save some for later.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much money is this?', art: cash(['20', '20', '10', '5']), template: '{0} sen', blanks: [{ answer: 55 }],
      hint: 'Start with the biggest coins: 20, 40, …', solution: ['20 + 20 = 40. 40 + 10 = 50.', '50 + 5 = <b>55 sen</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How much money is this?', art: cash(['$5', '$1', '$1', '$1']), template: '${0}', blanks: [{ answer: 8 }],
      hint: 'Start at 5. Count on 1 for each $1 note.', solution: ['5, then 6, 7, 8.', 'It is <b>$8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'You change one <b>$5</b> note into $1 notes. How many $1 notes do you get?', art: cash(['$5']), template: '{0} notes', blanks: [{ answer: 5 }],
      hint: 'The value must stay $5.', solution: ['1 + 1 + 1 + 1 + 1 = 5.', 'You get <b>5</b> notes.'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Which is worth more? Choose <b>&lt;</b>, <b>=</b> or <b>&gt;</b>.', pairs: [[cash(['20', '20']), cash(['10', '10', '10', '10'], { per: 2 }), '='], [cash(['50']), cash(['20', '20']), '>'], [cash(['$5', '$1'], { per: 1 }), cash(['$10']), '<']],
      hint: 'Find the value of each side. Do not count the pieces.', solution: ['20 + 20 = 40 and 10 + 10 + 10 + 10 = 40, so they are the same.', '50 sen is more than 40 sen. $6 is less than $10.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'At the school bookshop, an eraser costs <b>60 sen</b>, a ruler costs <b>90 sen</b> and a pencil costs <b>80 sen</b>. Which is the <b>cheapest</b>?', options: ['eraser', 'ruler', 'pencil'], answer: 0,
      hint: 'The cheapest one costs the least.', solution: ['60 is less than 80 and 90.', 'The <b>eraser</b> is the cheapest.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'A <b>need</b> is something we must have to live and learn. A <b>want</b> is nice, but we can do without it. Which are <b>needs</b>?', options: ['drinking water', 'school shoes', 'a toy car', 'a balloon'], answer: [0, 1],
      hint: 'Ask: can I live and go to school without it?', solution: ['We must drink water, and we wear shoes to school.', '<b>Drinking water and school shoes</b> are needs. The toy car and the balloon are wants.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mother gives Aisyah <b>$5</b>. Aisyah puts <b>$2</b> in her tabung. How much is left to spend?', template: '${0}', blanks: [{ answer: 3 }],
      hint: 'Save first. Then see what is left: 5 − 2.', solution: ['5 − 2 = 3.', 'She has <b>$3</b> left to spend.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nurul pays <b>85 sen</b> exactly. She uses as <b>few coins</b> as she can. How many coins does she use?', template: '{0} coins', blanks: [{ answer: 4 }],
      hint: 'Start with a 50 sen coin. How much more is needed?', solution: ['50 + 20 = 70. 70 + 10 = 80. 80 + 5 = 85.', 'She uses <b>4</b> coins.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kiran has <b>three coins</b>. Together they make <b>80 sen</b>. What are the three coins? Write the biggest one first.', template: '{0} sen, {1} sen, {2} sen', blanks: [{ answer: 50 }, { answer: 20 }, { answer: 10 }],
      hint: 'Three 20 sen coins make only 60 sen. Which bigger coin must be there?', solution: ['There must be a 50 sen coin. 80 − 50 = 30.', '30 = 20 + 10. The coins are <b>50 sen, 20 sen and 10 sen</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> thinking more coins means more money, or a bigger coin is always worth more.<br><b>Tip:</b> let your child pay with real coins at the shop. In shops, cash totals are rounded to the nearest 5 sen, which is why there is no 1 sen coin.',
};

// ---------- t30 · What time is it? ----------
const t30 = {
  id: 'p1t30',
  title: 'What Time Is It?',
  intro: 'A clock has a <b>short hand</b> and a <b>long hand</b>. When the long hand points to <b>12</b>, look at the short hand. It tells you the hour: 7 o\'clock, 8 o\'clock, 9 o\'clock…',
  skills: ['Read the hour', 'Before and after', 'Morning, noon, evening, night'],
  explore: {
    setup: 'It is Sunday in Temburong. Lina opens her eyes and looks at the clock. Is it time to get up?',
    art: () => oclock(7),
    steps: [
      { who: 'chloe', mood: 'think', text: 'One hand is on 7 and one hand is on 12. Is it 7 or 12?' },
      { who: 'leo', mood: 'teach', text: 'The <b>long hand</b> is on 12, so it is exactly something <b>o\'clock</b>. The <b>short hand</b> tells the hour. It is on 7.' },
      { who: 'chloe', text: 'So it is <b>7 o\'clock</b> in the morning!' },
      { who: 'leo', mood: 'teach', text: 'The long hand goes all the way round, and the short hand moves to the next number. After 7 o\'clock comes <b>8 o\'clock</b>.', art: () => oclock(8) },
      { who: 'chloe', text: 'At 8 o\'clock I eat kolo mee with my family. At <b>12 o\'clock</b> it is noon and time for lunch.' },
      { who: 'chloe', mood: 'happy', text: 'At 9 o\'clock at <b>night</b> I go to bed. A clock helps me plan my whole day!' },
    ],
  },
  keys: [
    { title: 'Long hand on 12', text: 'Then it is exactly an hour: say "o\'clock".' },
    { title: 'Short hand', text: 'It points to the hour.' },
    { title: 'After and before', text: 'After 7 o\'clock is 8 o\'clock. Before 7 o\'clock is 6 o\'clock.' },
    { title: 'Parts of the day', text: 'Morning, noon, evening, night.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What time is it?', art: oclock(3), template: '{0} o\'clock', blanks: [{ answer: 3 }],
      hint: 'Where does the short hand point?', solution: ['The long hand is on 12. The short hand is on 3.', 'It is <b>3</b> o\'clock.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What time is it?', art: oclock(10), template: '{0} o\'clock', blanks: [{ answer: 10 }],
      hint: 'Look at the short red hand.', solution: ['The short hand is on 10.', 'It is <b>10</b> o\'clock.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which clock shows <b>8 o\'clock</b>?', options: [oclock(4, { size: 120 }), oclock(8, { size: 120 }), oclock(12, { size: 120 })], answer: 1,
      hint: 'The short hand must point to 8.', solution: ['At 8 o\'clock, the short hand is on 8 and the long hand is on 12.', 'That is clock <b>B</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'It is <b>6 o\'clock</b>. Which numbers do the hands point to?', template: 'short hand: {0} &nbsp; long hand: {1}', blanks: [{ answer: 6 }, { answer: 12 }],
      hint: 'At every "o\'clock", the long hand is in the same place.', solution: ['The short hand shows the hour: <b>6</b>.', 'The long hand points to <b>12</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Which hour comes just before and just after <b>11 o\'clock</b>?', template: 'before: {0} o\'clock &nbsp; after: {1} o\'clock', blanks: [{ answer: 10 }, { answer: 12 }],
      hint: 'Look at the numbers on both sides of 11 on the clock.', solution: ['Before 11 is <b>10</b>. After 11 is <b>12</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'The sky is dark. Arjun brushes his teeth and goes to bed at <b>9 o\'clock</b>. Which part of the day is it?', options: ['morning', 'noon', 'evening', 'night'], answer: 3,
      hint: 'When do you go to bed?', solution: ['It is dark and it is bedtime.', 'It is <b>night</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'This is Aisyah\'s Sunday. What does she do <b>just after</b> lunch?<table class="tbl"><tbody><tr><th>8 in the morning</th><td>breakfast</td></tr><tr><th>10 in the morning</th><td>bake kuih with Mother</td></tr><tr><th>12 noon</th><td>lunch</td></tr><tr><th>5 in the evening</th><td>play badminton</td></tr><tr><th>9 at night</th><td>sleep</td></tr></tbody></table>', options: ['bake kuih', 'play badminton', 'sleep'], answer: 1,
      hint: 'Find lunch in the table. Look at the next row.', solution: ['Lunch is at 12 noon. The next row is 5 in the evening.', 'She <b>plays badminton</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'I am a clock. My short hand and my long hand point to the <b>same number</b>, and it is exactly an hour. What time is it?', template: '{0} o\'clock', blanks: [{ answer: 12 }],
      hint: 'Where is the long hand at every "o\'clock"?', solution: ['At every "o\'clock", the long hand is on 12.', 'The short hand is on 12 too, so it is <b>12</b> o\'clock.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A gotong-royong starts at <b>8 o\'clock</b> in the morning. It goes on for <b>3 hours</b>. What time does it end?', template: '{0} o\'clock', blanks: [{ answer: 11 }],
      hint: 'Move the short hand on 3 numbers: 9, …', solution: ['8, then 9, 10, 11.', 'It ends at <b>11</b> o\'clock.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> everyday classwork.<br>Minutes and half hours are not in Year 1.<br><b>Common mistakes:</b> reading the long hand as the hour; saying "12 o\'clock" every time because one hand is on 12.<br><b>Tip:</b> keep a real clock with hands at home and call out the hour when both hands are in place.',
};

// ---------- t31 · Days, months and the calendar ----------
const JAN = month('January 2027', 4, 31);
const t31 = {
  id: 'p1t31',
  title: 'Days, Months and the Calendar',
  intro: 'A <b>week</b> has 7 days. A <b>year</b> has 12 months. A <b>calendar</b> shows you which <b>day</b> each <b>date</b> falls on, so you never miss a birthday!',
  skills: ['Days of the week', 'Months of the year', 'Read a calendar'],
  explore: {
    setup: `Wei Ming's kampong will hold a gotong-royong on <b>16 January</b>. "What day is that?" he asks. Father takes out the calendar.${JAN}`,
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are so many numbers. Where do I look?' },
      { who: 'leo', mood: 'teach', text: 'First find the <b>date</b>: 16. Then go straight <b>up</b> to the top of the column to read the <b>day</b>.' },
      { who: 'weiming', text: 'It says Sat. So 16 January is a <b>Saturday</b>. No school!' },
      { who: 'leo', mood: 'teach', text: 'Each row is one <b>week</b>. Go straight <b>down</b> and you land on the same day, one week later: 16, then 23, then 30.' },
      { who: 'aisyah', text: 'The last number is 31, so January has <b>31 days</b>.' },
      { who: 'weiming', mood: 'happy', text: 'I will bring my broom on Saturday, 16 January. See you there!' },
    ],
  },
  keys: [
    { title: '7 days in a week', text: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.' },
    { title: '12 months in a year', text: 'January, February, March, April, May, June, July, August, September, October, November, December.' },
    { title: 'Find the day', text: 'Find the date, then go up the column.' },
    { title: 'One week later', text: 'Go down one row: it is the same day.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fill in the numbers.', template: 'A week has {0} days. A year has {1} months.', blanks: [{ answer: 7 }, { answer: 12 }],
      hint: 'Say the days from Monday to Sunday and count them.', solution: ['There are <b>7</b> days in a week.', 'There are <b>12</b> months in a year.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which day comes <b>just after Wednesday</b>?', options: ['Tuesday', 'Friday', 'Thursday'], answer: 2,
      hint: 'Say the days in order: Monday, Tuesday, Wednesday, …', solution: ['Monday, Tuesday, Wednesday, <b>Thursday</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Our National Day is in <b>February</b>. The school holds its reading fair in the <b>next month</b>. Which month is that?', options: ['January', 'March', 'April'], answer: 1,
      hint: 'January, February, …', solution: ['National Day is on 23 February.', '<b>March</b> comes just after February.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: `Look at the calendar. What day is <b>20 January</b>?${JAN}`, options: ['Tuesday', 'Wednesday', 'Thursday'], answer: 1,
      hint: 'Find 20. Then go up to the top.', solution: ['20 is in the column under Wed.', 'It is a <b>Wednesday</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `How many <b>Sundays</b> are there in this month?${JAN}`, template: '{0} Sundays', blanks: [{ answer: 5 }],
      hint: 'Go down the Sunday column and count.', solution: ['The Sundays are 3, 10, 17, 24 and 31.', 'There are <b>5</b> Sundays.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Today is <b>Tuesday</b>. Devi will visit her grandmother in <b>3 days</b>. Which day is that?', options: ['Thursday', 'Friday', 'Saturday'], answer: 1,
      hint: 'Tomorrow is 1 day from now.', solution: ['1 day: Wednesday. 2 days: Thursday. 3 days: <b>Friday</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: `Hafiz has a silat class on <b>Thursday, 14 January</b>. His next class is <b>one week later</b>. What date is that?${JAN}`, template: '{0} January', blanks: [{ answer: 21 }],
      hint: 'Go down one row from 14.', solution: ['One week is 7 days: 14 + 7 = 21.', 'It is on <b>21</b> January.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: `January ends on a <b>Sunday</b>. What day is <b>1 February</b>?${JAN}`, options: ['Sunday', 'Friday', 'Monday'], answer: 2,
      hint: '1 February is the day just after 31 January.', solution: ['31 January is a Sunday. The next day is Monday.', '1 February is a <b>Monday</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> thinking every month starts on a Monday; counting today as "1 day from now".<br><b>Tip:</b> hang up a calendar and let your child cross out each day and circle birthdays, festivals and school holidays. Some calendars start the week on Sunday, which is fine too.',
};

// ---------- t32 · Hand spans and rulers ----------
const t32 = {
  id: 'p1t32',
  title: 'Hand Spans and Rulers',
  intro: 'Long ago, people measured with their bodies: a <b>hand span</b> (jengkal), a <b>foot</b> (tapak), a <b>step</b> (langkah) or both <b>arms</b> stretched wide (depa). But hands are not all the same size! A <b>ruler</b> in <b>centimetres (cm)</b> gives everyone the same answer.',
  skills: ['Measure with hands and clips', 'Read a ruler in cm', 'Start from any mark'],
  explore: {
    setup: 'Aisyah and Father want a new cloth for the table. Aisyah measures the table: <b>9 hand spans</b>. Father measures the same table: <b>6 hand spans</b>. Who is right?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I counted carefully. How can Father get 6?' },
      { who: 'leo', mood: 'teach', text: 'You are <b>both right</b>! Father\'s hand is bigger, so he needs <b>fewer</b> hand spans.' },
      { who: 'aisyah', text: 'But what do we tell the shop? 9 or 6?' },
      { who: 'leo', mood: 'teach', text: 'Use a unit that is the same for everyone: the <b>centimetre</b>. Put one end at <b>0</b> and read the other end. This ribbon is <b>8 cm</b> long.', art: () => cmRuler(12, 0, 8) },
      { who: 'arjun', text: 'My ruler is broken and starts at 2! Then I <b>count the spaces</b>. From 2 to 10 there are 8 spaces, so it is still <b>8 cm</b>.', art: () => cmRuler(12, 2, 10) },
      { who: 'aisyah', mood: 'happy', text: 'With centimetres, the shop will cut the cloth just right.' },
    ],
  },
  keys: [
    { title: 'No gaps', text: 'Lay the units end to end, with no gaps and no overlaps.' },
    { title: 'Bigger unit, fewer', text: 'A big hand needs fewer hand spans than a small hand.' },
    { title: 'Start at 0', text: 'Put one end at 0. The other end shows the length in cm.' },
    { title: 'Not at 0?', text: 'Count the spaces between the two ends.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many paper clips long is the pencil?', art: clips(6), template: '{0} paper clips', blanks: [{ answer: 6 }],
      hint: 'Count the clips from one end to the other.', solution: ['There are <b>6</b> paper clips, end to end.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How long is the ribbon?', art: cmRuler(12, 0, 7), template: '{0} cm', blanks: [{ answer: 7 }],
      hint: 'One end is at 0. Where is the other end?', solution: ['The ribbon goes from 0 to 7.', 'It is <b>7 cm</b> long.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You want to measure how long the school hall is. Which is the best to use?', options: ['paper clips', 'erasers', 'steps'], answer: 2,
      hint: 'The hall is very long. Which unit is the biggest?', solution: ['Clips and erasers are tiny. You would need too many.', '<b>Steps</b> are the best.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This ribbon does not start at 0. How long is it?', art: cmRuler(12, 3, 9), template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'Count the spaces from 3 to 9.', solution: ['From 3 to 9 there are 6 spaces: 9 − 3 = 6.', 'It is <b>6 cm</b> long.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A red ribbon is <b>9 cm</b>, a blue ribbon is <b>12 cm</b> and a green ribbon is <b>7 cm</b>. Which is the <b>longest</b>?', options: ['red', 'blue', 'green'], answer: 1,
      hint: 'Which number is the greatest?', solution: ['12 is more than 9 and 7.', 'The <b>blue</b> ribbon is the longest.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Farid\'s desk is <b>7</b> of his hand spans. His teacher measures the same desk and gets <b>4</b>. Why?', options: ['The desk got shorter', 'The teacher\'s hand is bigger', 'The teacher\'s hand is smaller'], answer: 1,
      hint: 'The desk is the same. What is different?', solution: ['A bigger hand covers more of the desk each time.', '<b>The teacher\'s hand is bigger</b>, so fewer hand spans are needed.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A book is <b>8</b> erasers long. A notebook is <b>5</b> erasers long. The erasers are all the same. How many erasers longer is the book?', template: '{0} erasers', blanks: [{ answer: 3 }],
      hint: 'Compare 8 and 5.', solution: ['8 − 5 = 3.', 'The book is <b>3</b> erasers longer.'] },
    { id: 'h', level: 3, type: 'blanks', think: 'error', prompt: 'Wei Ming puts his pencil at the <b>1</b> mark, not at 0. The other end is at 9. He says, "It is 9 cm." What is the right length?', art: cmRuler(12, 1, 9), template: '{0} cm', blanks: [{ answer: 8 }],
      hint: 'Count the spaces from 1 to 9.', solution: ['He did not start at 0, so he must count the spaces.', '9 − 1 = <b>8</b> cm.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two straws are laid end to end. One is <b>8 cm</b> and one is <b>6 cm</b>. How long are they together?', template: '{0} cm', blanks: [{ answer: 14 }],
      hint: 'End to end means there is no gap. Add.', solution: ['8 + 6 = 14.', 'Together they are <b>14 cm</b> long.'] },
  ],
  adult: '<b>Curriculum area:</b> Geometry. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> leaving gaps between units; starting the ruler at 1; reading the end mark without checking the start.<br><b>Tip:</b> measure the same table with your hand span and your child\'s, and talk about why the numbers differ.',
};

export default { p1t29: t29, p1t30: t30, p1t31: t31, p1t32: t32 };
