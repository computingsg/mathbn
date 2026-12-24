// Unit 14 · Reading Data — original content, Brunei context.
// Data Handling: pictographs and bar charts (build, read, solve problems), then judging a graph (higher-order thinking).
import { bars, pictograph, grid } from './chart.js';

const SALES = [['nasi lemak', 40], ['satay', 70], ['karipap', 55], ['cendol', 35]];
const RAIN = bars([['Oct', 15], ['Nov', 20], ['Dec', 25], ['Jan', 10]], { max: 30, step: 5, title: 'Rainy days', label: 'Bar chart of rainy days. October 15, November 20, December 25, January 10.' });
const SATAY = pictograph([['Friday', '🍢🍢🍢🍢'], ['Saturday', '🍢🍢🍢🍢🍢🍢'], ['Sunday', '🍢🍢🍢🍢🍢']], '🍢 = 20 sticks of satay');
const BOOKS = bars([['Amanah', 60], ['Bestari', 90], ['Cekal', 40]], { max: 100, step: 20, title: 'Books read', label: 'Bar chart of books read. The Amanah bar reaches 60. The Bestari bar stops halfway between 80 and 100. The Cekal bar reaches 40.' });
const CANS = bars([['Mon', 30], ['Tue', 45], ['Wed', 20], ['Thu', null]], { max: 50, step: 10, title: 'Cans collected', label: 'Bar chart of cans collected. Monday 30, Tuesday halfway between 40 and 50, Wednesday 20, Thursday unknown.' });
const BADSCALE = bars([['Ali', 10], ['Mei', 20], ['Raj', 30]], { max: 40, step: 10, title: 'Goals', ticks: [0, 10, 20, 40, 50], label: 'Bar chart with the scale marked 0, 10, 20, 40, 50 at equal gaps.' });

// ---------- t27 · Pictographs and bar charts ----------
const t27 = {
  id: 't27',
  title: 'Pictographs and Bar Charts',
  intro: 'A list of numbers is hard to compare. A <b>pictograph</b> or a <b>bar chart</b> turns the numbers into a picture, so you can see the most and the least at once. The secret is to read the <b>key</b> or the <b>scale</b> first.',
  skills: ['Read a key and a scale', 'Read between the lines', 'Compare and find totals'],
  explore: {
    setup: `After Hari Kantin, Arjun has a table of what his class sold. Teacher asks, "What should we cook more of next year?"${grid(['Food', 'Sold'], ...SALES)}`,
    steps: [
      { who: 'arjun', mood: 'think', text: 'I can read the numbers, but I want everyone to see the answer quickly.' },
      { who: 'aisyah', text: `Let me draw a pictograph. One 🟠 stands for <b>10</b>, so half a circle stands for 5. I will write the half as <span class="half" role="img" aria-label="half a circle"></span>.${pictograph([['nasi lemak', '🟠🟠🟠🟠'], ['satay', '🟠🟠🟠🟠🟠🟠🟠'], ['karipap', '🟠🟠🟠🟠🟠<span class="half" role="img" aria-label="half a circle"></span>'], ['cendol', '🟠🟠🟠<span class="half" role="img" aria-label="half a circle"></span>']], '🟠 = 10 sold, <span class="half" role="img" aria-label="half a circle"></span> = 5 sold')}` },
      { who: 'leo', mood: 'teach', text: `Good! Now try a <b>bar chart</b>. Draw a scale with <b>equal steps</b>, starting at 0. Then make each bar as tall as its number. The bars have the same width and equal gaps.${bars(SALES, { max: 80, step: 10, title: 'Food sold', label: 'Bar chart of food sold. Nasi lemak 40, satay 70, karipap 55, cendol 35.' })}` },
      { who: 'arjun', text: 'The karipap bar stops <b>halfway</b> between 50 and 60. That is 55!' },
      { who: 'aisyah', mood: 'happy', text: 'Satay is the tallest bar. It sold 70 − 35 = <b>35</b> more than cendol. So next year: more satay!' },
      { who: 'leo', mood: 'teach', text: 'A chart needs a <b>title</b>, <b>names</b> under the bars and <b>numbers</b> on the scale. Then anyone can read it.' },
    ],
  },
  keys: [
    { title: 'Key first', text: 'In a pictograph, one picture can mean 10, 20 or 100. Multiply!' },
    { title: 'Scale next', text: 'In a bar chart, find what one step is worth before you read a bar.' },
    { title: 'Between the lines', text: 'Halfway between 80 and 100 is 90.' },
    { title: 'A good chart', text: 'It has a title, names, and a scale with equal steps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `A school in Berakas counts the rainy days in the monsoon season. How many rainy days were there in <b>November</b>?${RAIN}`, template: '{0} days', blanks: [{ answer: 20 }],
      hint: 'Find the top of the November bar. Then look left at the scale.', solution: ['The top of the November bar is level with 20.', 'There were <b>20</b> rainy days.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `How many <b>more</b> rainy days were there in December than in January?${RAIN}`, template: '{0} days', blanks: [{ answer: 15 }],
      hint: 'Read both bars first. Then subtract.', solution: ['December has 25 rainy days. January has 10.', '25 − 10 = <b>15</b> more days.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: `Pak Din draws a pictograph of the satay he sold. How many sticks did he sell on <b>Saturday</b>?${SATAY}`, template: '{0} sticks', blanks: [{ answer: 120 }],
      hint: 'Read the key. One picture is 20 sticks.', solution: ['There are 6 pictures for Saturday.', '6 × 20 = <b>120</b> sticks.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `How many sticks did Pak Din sell on all <b>three days</b>?${SATAY}`, template: '{0} sticks', blanks: [{ answer: 300 }],
      hint: 'Count all the pictures first. Multiply only once.', solution: ['4 + 6 + 5 = 15 pictures.', '15 × 20 = <b>300</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On Monday Pak Din sells <b>80</b> sticks. In his pictograph, 🍢 = 20 sticks. How many pictures should he draw for Monday?', template: '{0} pictures', blanks: [{ answer: 4 }],
      hint: 'How many groups of 20 are in 80?', solution: ['80 ÷ 20 = 4.', 'He draws <b>4</b> pictures.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `Three Year 4 classes join the NILAM reading programme. How many books did 4 <b>Bestari</b> read?${BOOKS}`, template: '{0} books', blanks: [{ answer: 90 }],
      hint: 'The bar stops halfway between two lines. What number is halfway?', solution: ['The bar stops halfway between 80 and 100.', 'Halfway is <b>90</b> books.'] },
    { id: 'g', level: 2, type: 'mcq', think: 'error', prompt: `Kiran draws this bar chart. What is wrong with it?${BADSCALE}`, options: ['The bars have different heights.', 'The steps on the scale are not equal.', 'There is no title.'], answer: 1,
      hint: 'Read the scale from the bottom: 0, 10, 20, … What should come next?', solution: ['The scale goes 0, 10, 20 and then jumps to 40.', '<b>The steps on the scale are not equal</b>, so Raj\'s bar gives the wrong number.'] },
    { id: 'h', level: 3, type: 'blanks', think: 'data', prompt: `A class collects cans for recycling. They collect <b>120</b> cans in four days, but Thursday\'s bar is missing. How many cans did they collect on <b>Thursday</b>?${CANS}`, template: '{0} cans', blanks: [{ answer: 25 }],
      hint: 'Tuesday\'s bar is halfway between 40 and 50. Add the three days you know.', solution: ['30 + 45 + 20 = 95 cans in three days.', '120 − 95 = <b>25</b> cans on Thursday.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mei Ling wants to draw a pictograph for <b>150</b>, <b>200</b> and <b>350</b> visitors at the science fair. She wants only <b>whole</b> pictures and as <b>few pictures</b> as possible. How many visitors should one picture stand for?', template: '{0} visitors', blanks: [{ answer: 50 }],
      hint: 'You need the biggest number that divides 150, 200 and 350 exactly.', solution: ['100 divides 200 but not 150 or 350. 50 divides all three numbers.', 'One picture stands for <b>50</b> visitors. She draws 3, 4 and 7 pictures.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork.<br>The figures are made up for practice.<br><b>Common mistakes:</b> counting pictures without reading the key; reading a bar at the nearest line instead of between lines.<br><b>Tip:</b> together, count the rainy days on a wall calendar for a month and draw one bar for each week.',
};

// ---------- t28 · Don't be tricked by a graph ----------
const CENDOL_CUT = bars([['Mak Su', 90], ['Bala', 100]], { from: 80, max: 105, step: 5, title: 'Cups of cendol', label: 'Bar chart with a scale that starts at 80. Mak Su 90, Bala 100.' });
const CENDOL_FULL = bars([['Mak Su', 90], ['Bala', 100]], { max: 120, step: 20, title: 'Cups of cendol', label: 'Bar chart with a scale that starts at 0. Mak Su 90, Bala 100.' });
const POINTS_CUT = bars([['Harimau', 60], ['Helang', 70]], { from: 50, max: 75, step: 5, title: 'Points', label: 'Bar chart with a scale that starts at 50. Harimau 60, Helang 70.' });
const POINTS_FULL = bars([['Harimau', 60], ['Helang', 70]], { max: 80, step: 20, title: 'Points', label: 'Bar chart with a scale that starts at 0. Harimau 60, Helang 70.' });
const VOTES_CUT = bars([['Pantai', 120], ['Bukit', 140]], { from: 100, max: 150, step: 10, title: 'Votes', label: 'Bar chart with a scale that starts at 100. Pantai 120, Bukit 140.' });
const NOSCALE = bars([['Teh', 30], ['Milo', 45], ['Sirap', 20]], { max: 50, step: 10, title: 'Favourite drinks', scale: false, label: 'Bar chart of favourite drinks with no numbers on the scale.' });
const LIBRARY = bars([['Mon', 20], ['Tue', 35], ['Wed', 30], ['Thu', 10]], { max: 40, step: 5, title: 'Books borrowed', label: 'Bar chart of books borrowed. Monday 20, Tuesday 35, Wednesday 30, Thursday 10.' });
const t28 = {
  id: 't28',
  title: 'Don\'t Be Tricked by a Graph',
  intro: 'Graphs on posters, on TV and on the phone can be true and still <b>trick your eyes</b>. A data detective always asks: Where does the scale <b>start</b>? What does one picture <b>mean</b>? <b>Who</b> was asked?',
  skills: ['Check where the scale starts', 'Compare keys', 'Ask who was counted'],
  explore: {
    setup: `Lina sees this poster at a cendol stall: "Bala sells <b>twice as much</b> cendol as Mak Su!" Under it is a bar chart. Is the poster right?${CENDOL_CUT}`,
    steps: [
      { who: 'chloe', mood: 'think', text: 'Bala\'s bar <b>is</b> twice as tall. So it must be true… or is it?' },
      { who: 'leo', mood: 'teach', text: 'Do not trust the height yet. Read the <b>scale</b>. Where does it start?' },
      { who: 'chloe', text: 'It starts at <b>80</b>, not 0! Mak Su sold 90 cups and Bala sold 100 cups.' },
      { who: 'weiming', text: '100 − 90 = 10. Bala sold only <b>10 cups</b> more. Twice as much as 90 is 180!' },
      { who: 'leo', mood: 'teach', text: `Here is the same data with a scale that starts at <b>0</b>. Now the bars tell the true story.${CENDOL_FULL}` },
      { who: 'chloe', mood: 'happy', text: 'The numbers were right, but the picture tricked me. Next time I will read the scale first!' },
    ],
  },
  keys: [
    { title: 'Start at 0', text: 'Bar heights can be compared fairly only if the scale starts at 0.' },
    { title: 'Check the key', text: 'More pictures does not always mean more things.' },
    { title: 'Who was asked?', text: 'Asking only fans of something gives an unfair answer.' },
    { title: 'Use the numbers', text: 'Subtract the real numbers. Do not trust the picture alone.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: `The Helang bar looks twice as tall as the Harimau bar. How many <b>more points</b> does Helang really have? And what would <b>twice Harimau\'s score</b> be?${POINTS_CUT}`, template: '{0} points more<br>Twice Harimau\'s score = {1} points', blanks: [{ answer: 10, label: 'points more' }, { answer: 120, label: 'twice Harimau\'s score' }],
      hint: 'Read the two scores from the scale. Subtract to find how many more. Then double Harimau\'s score.', solution: ['Helang has 70 points. Harimau has 60 points.', '70 − 60 = <b>10</b> points more.', '2 × 60 = <b>120</b> points, but Helang has only 70. The <b>bar</b> is twice as tall. The <b>score</b> is not twice as big.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `The teacher wants to draw the chart again so that the bar heights are <b>fair to compare</b>. At what number should the scale start?${POINTS_CUT}`, template: '{0}', blanks: [{ answer: 0 }],
      hint: 'A team with no points should have no bar at all.', solution: ['The height of a bar shows the whole number only if we count from nothing.', 'The scale should start at <b>0</b>.'] },
    { id: 'j', level: 2, type: 'mcq', think: 'data', prompt: `The teacher draws this chart again with a scale that starts at <b>0</b>. The scores do not change. Which sentences are <b>still true</b> for the new chart?${POINTS_CUT}`, options: ['Helang has 70 points.', 'Helang has 10 points more than Harimau.', 'The Helang bar is twice as tall as the Harimau bar.'], answer: [0, 1],
      hint: 'Which sentences are about the scores? Which one is only about the drawing?', solution: [`Here is the new chart.${POINTS_FULL}`, 'The scores are still 60 and 70, so the difference is still 10 points.', 'Only the drawing changes. Now the Helang bar is just a little taller, not twice as tall.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `What is missing from this chart?${NOSCALE}`, options: ['a title', 'names under the bars', 'numbers on the scale'], answer: 2,
      hint: 'Can you tell how many people chose Milo?', solution: ['The chart has a title and names, but we cannot tell how many.', 'The <b>numbers on the scale</b> are missing.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `Two schools collect used bottles. School A has more pictures. Does it have more <b>bottles</b>? Write down what one picture means for each school, then work out each total.${pictograph([['School A', '🧴🧴🧴🧴🧴']], '🧴 = 10 bottles')}${pictograph([['School B', '🧴🧴🧴']], '🧴 = 20 bottles')}`, template: 'School A: 1 picture = {0} bottles, total = {1} bottles<br>School B: 1 picture = {2} bottles, total = {3} bottles', blanks: [{ answer: 10, label: 'School A, one picture' }, { answer: 50, label: 'School A, total' }, { answer: 20, label: 'School B, one picture' }, { answer: 60, label: 'School B, total' }],
      hint: 'Read the line under each picture row. The two keys are different.', solution: ['School A: 5 × <b>10</b> = <b>50</b> bottles.', 'School B: 3 × <b>20</b> = <b>60</b> bottles.', 'So no: <b>School B</b> collects more bottles, even with fewer pictures.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'error', prompt: 'A burger stall asks 10 people <b>in its own queue</b>, "Do you like our burgers?" 9 say yes. The stall writes, "Nearly everyone in town loves our burgers!" What is the problem?', options: ['9 out of 10 is a small part.', 'Only people who already buy burgers there were asked.', 'Burgers cannot be counted.'], answer: 1,
      hint: 'Who is standing in the queue? Would people who dislike burgers be there?', solution: ['People in the queue already want a burger. The rest of the town was not asked.', '<b>Only people who already buy burgers there were asked.</b>'] },
    { id: 'f', level: 2, type: 'mcq', think: 'data', prompt: `Look at the chart from the school library. Which sentences are <b>true</b>?${LIBRARY}`, options: ['Tuesday was the busiest day.', 'Wednesday had 3 times as many books as Thursday.', 'Monday had half as many books as Tuesday.', 'Altogether, 95 books were borrowed.'], answer: [0, 1, 3],
      hint: 'Write down the four numbers first. Then test each sentence.', solution: ['The numbers are 20, 35, 30 and 10.', '35 is the most. 3 × 10 = 30. 20 + 35 + 30 + 10 = 95. These three are true.', 'Half of 35 is 17.5, not 20, so the Monday sentence is false.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: `Pupils vote for a class trip. In this chart, the Bukit bar is <b>how many times</b> as tall as the Pantai bar? How many <b>more votes</b> does Bukit really have?${VOTES_CUT}`, template: '{0} times as tall, {1} more votes', blanks: [{ answer: 2 }, { answer: 20 }],
      hint: 'Count the steps in each bar. Then read the numbers on the scale.', solution: ['The Pantai bar is 2 steps tall and the Bukit bar is 4 steps tall, so it looks <b>2</b> times as tall.', '140 − 120 = <b>20</b> more votes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Farid draws the class trip votes (Pantai <b>120</b>, Bukit <b>140</b>) on squared paper. His scale starts at <b>0</b> and one square is <b>20 votes</b>. How many squares tall is each bar?', template: 'Pantai: {0} squares<br>Bukit: {1} squares', blanks: [{ answer: 6 }, { answer: 7 }],
      hint: 'How many groups of 20 are in 120?', solution: ['120 ÷ 20 = <b>6</b> squares. 140 ÷ 20 = <b>7</b> squares.', 'Now the bars look nearly the same, and that is fair.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bar chart has a scale that starts at <b>40</b>. The bar for 4 Cekal shows <b>50</b> points. The bar for 4 Amanah looks <b>3 times as tall</b>. How many points does 4 Amanah have?', template: '{0} points', blanks: [{ answer: 70 }],
      hint: 'The 4 Cekal bar is only 50 − 40 = 10 points tall.', solution: ['The 4 Cekal bar is 10 points tall, so the 4 Amanah bar is 3 × 10 = 30 points tall.', 'It starts at 40: 40 + 30 = <b>70</b> points, not 150.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> classwork with some stretch.<br><b>Common mistakes:</b> comparing bar heights when the scale does not start at 0; counting pictures when two keys are different; finding the right difference but still believing one score is twice the other.<br><b>Ask:</b> "What is twice as tall? What would twice the score be?" A full answer names the bar, not the score.<br><b>Tip:</b> look for a graph in the news or in an advertisement this week and ask, "Where does the scale start?"',
};

export default { t27, t28 };
