// P5 Unit 14 · Data Detective — original content.
// Data Handling: mode, median, mean and range of ungrouped data; reading pie charts. t28 is higher-order thinking.
import { bars, pie } from '../chart.js';

const KUIH = bars([['Mon', 20], ['Tue', 30], ['Wed', 30], ['Thu', 40], ['Fri', 50]], { max: 60, step: 10, title: 'Kuih sold', label: 'Bar chart of kuih sold. Monday 20, Tuesday 30, Wednesday 30, Thursday 40, Friday 50.' });

// ---------- t27 · Mode, median, mean and range ----------
const t27 = {
  id: 'p5t27',
  title: 'Mode, Median, Mean and Range',
  intro: 'A long list of numbers can be told in just a few. The <b>mode</b> comes up most often, the <b>median</b> stands in the middle, the <b>mean</b> shares everything out equally, and the <b>range</b> tells how far the numbers spread.',
  skills: ['Put data in order', 'Find mode, median and range', 'Share equally for the mean'],
  explore: {
    setup: 'It is durian season at Grandfather\'s orchard in Temburong. Every morning Aisyah and her grandfather count the durians that fell in the night. In five nights they find <b>3, 9, 5, 3, 10</b> durians. How can Aisyah describe the week to her cousin in a few numbers?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The numbers jump up and down. Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Put them in <b>order</b> first: 3, 3, 5, 9, 10. Now look for the number that comes up most often.' },
      { who: 'aisyah', text: '3 comes up twice, so the <b>mode</b> is 3. The number in the middle is 5, so the <b>median</b> is 5.' },
      { who: 'leo', mood: 'teach', text: 'For the <b>mean</b>, imagine every night had the same number of durians. Add them all, then share equally among the 5 nights.' },
      { who: 'aisyah', text: '3 + 3 + 5 + 9 + 10 = 30, and 30 ÷ 5 = <b>6</b>. The mean is 6, even though no night had exactly 6!' },
      { who: 'leo', mood: 'teach', text: 'Last, the <b>range</b>: biggest − smallest. A big range means the nights were very different.' },
      { who: 'aisyah', mood: 'happy', text: '10 − 3 = <b>7</b>. I will tell my cousin: "About 6 durians a night, but some nights only 3!"' },
    ],
  },
  keys: [
    { title: 'Mode', text: 'The value that comes up most often.' },
    { title: 'Median', text: 'Put the data in order. The median is in the middle. With two middle numbers, go halfway between them.' },
    { title: 'Mean', text: 'Total ÷ how many values there are.' },
    { title: 'Range', text: 'Biggest value − smallest value.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Six friends wear shoes of size <b>3, 4, 4, 5, 4, 6</b>. What is the <b>mode</b>?', template: 'size {0}', blanks: [{ answer: 4 }],
      hint: 'Which size comes up most often?', solution: ['Size 4 comes up three times. The other sizes come up once.', 'The mode is size <b>4</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The hottest temperature in Tutong on five days was <b>31, 34, 33, 30</b> and <b>32</b> °C. What is the <b>range</b>?', template: '{0} °C', blanks: [{ answer: 4 }],
      hint: 'Find the biggest and the smallest value.', solution: ['The biggest is 34 and the smallest is 30.', '34 − 30 = <b>4</b> °C.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In five sepak takraw games, Hafiz scores <b>7, 2, 5, 9</b> and <b>4</b> points. What is the <b>median</b>?', template: '{0} points', blanks: [{ answer: 5 }],
      hint: 'Put the scores in order before you look for the middle.', solution: ['In order: 2, 4, 5, 7, 9.', 'The middle number is <b>5</b>.'] },
    { id: 'd', level: 1, type: 'blanks', prompt: 'Four pupils save <b>$12, $15, $9</b> and <b>$8</b>. What is the <b>mean</b>?', template: '${0}', blanks: [{ answer: 11 }],
      hint: 'Put all the money together. Then share it equally among 4 pupils.', solution: ['12 + 15 + 9 + 8 = 44.', '44 ÷ 4 = <b>$11</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Six pupils are <b>130, 142, 136, 128, 140</b> and <b>134</b> cm tall. What is the <b>median</b> height?', template: '{0} cm', blanks: [{ answer: 135 }],
      hint: 'Six numbers have two in the middle. Go halfway between them.', solution: ['In order: 128, 130, 134, 136, 140, 142. The two middle numbers are 134 and 136.', 'Halfway between them is <b>135</b> cm.'] },
    { id: 'f', level: 2, type: 'blanks', think: 'error', prompt: 'Kiran has the numbers <b>8, 3, 9, 5, 7</b>. He says, "9 is in the middle, so the median is 9." What is the correct median?', template: '{0}', blanks: [{ answer: 7 }],
      hint: 'What did Kiran forget to do first?', solution: ['He forgot to put the numbers in order: 3, 5, 7, 8, 9.', 'The median is <b>7</b>.'] },
    { id: 'g', level: 2, type: 'blanks', think: 'data', prompt: `The bar chart shows the kuih sold at a stall in five days. What is the <b>mode</b>? What is the <b>mean</b>?${KUIH}`, template: 'mode: {0}<br>mean: {1}', blanks: [{ answer: 30 }, { answer: 34 }],
      hint: 'Write down the five numbers from the chart first.', solution: ['The numbers are 20, 30, 30, 40 and 50. The mode is <b>30</b>.', '20 + 30 + 30 + 40 + 50 = 170, and 170 ÷ 5 = <b>34</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Letchumi takes <b>five</b> spelling quizzes. Her <b>mean</b> score is <b>8</b>. Four of her scores are <b>7, 9, 10</b> and <b>5</b>. What is the fifth score?', template: '{0}', blanks: [{ answer: 9 }],
      hint: 'If the mean of five scores is 8, what is the total?', solution: ['The total is 5 × 8 = 40. The four scores add up to 7 + 9 + 10 + 5 = 31.', '40 − 31 = <b>9</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Three numbers have a <b>mean of 6</b>, a <b>median of 5</b> and a <b>range of 7</b>. What are the smallest and the biggest numbers?', template: 'smallest: {0}<br>biggest: {1}', blanks: [{ answer: 3 }, { answer: 10 }],
      hint: 'The total is 3 × 6 = 18 and the middle number is 5. What do the other two add up to?', solution: ['The other two add up to 18 − 5 = 13, and they are 7 apart.', '13 − 7 = 6, and 6 ÷ 2 = <b>3</b>. The biggest is 3 + 7 = <b>10</b>. Check: 3 + 5 + 10 = 18 ✓.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> looking for the median before putting the data in order; dividing by the wrong number of values.<br><b>Tip:</b> note how many minutes your child reads each day for a week, then find the four numbers together. Year 4 pupils can start with Topic 16, Average.',
};

// ---------- t28 · Which average tells the truth? ----------
const t28 = {
  id: 'p5t28',
  title: 'Which Average Tells the Truth?',
  intro: 'One very big or very small number can pull the <b>mean</b> a long way. Then the mean is still correct, but it does not describe most of the group. A data detective chooses the number that tells the <b>true story</b>.',
  skills: ['Spot a value far from the rest', 'Choose mean, median or mode', 'Use the range to compare'],
  explore: {
    setup: 'Lina wants to join a badminton group. The poster says, "<b>Mean age: 16</b>". She is only 11. "They are all too old for me," she says. Then she meets the group. Their ages are <b>9, 10, 10, 11</b> and <b>40</b>.',
    steps: [
      { who: 'chloe', mood: 'think', text: 'But they are all children, except the coach! Is the poster wrong?' },
      { who: 'weiming', text: 'Let me check. 9 + 10 + 10 + 11 + 40 = 80, and 80 ÷ 5 = <b>16</b>. The mean is right.' },
      { who: 'leo', mood: 'teach', text: 'The mean is right, but <b>nobody</b> in the group is near 16. The coach\'s age, 40, is far from the rest and pulls the mean up.' },
      { who: 'chloe', text: 'What about the <b>median</b>? In order: 9, 10, <b>10</b>, 11, 40. The middle is 10. That sounds like the group I see!' },
      { who: 'leo', mood: 'teach', text: 'Yes. One value far away hardly moves the median. When one value is very different, the median often describes the group better.' },
      { who: 'chloe', mood: 'happy', text: 'So I fit right in. Next time I will ask, "Mean of <b>which</b> numbers?"' },
    ],
  },
  keys: [
    { title: 'Mean', text: 'Uses every value, so one far-away value can pull it.' },
    { title: 'Median', text: 'A good choice when one value is far from the rest.' },
    { title: 'Mode', text: 'Best for "Which one is most popular?"' },
    { title: 'Range', text: 'A small range means the values are close together.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Take the coach out of Lina\'s badminton group. The children are <b>9, 10, 10</b> and <b>11</b> years old. What is their <b>mean</b> age?', template: '{0} years', blanks: [{ answer: 10 }],
      hint: 'Now there are only 4 people.', solution: ['9 + 10 + 10 + 11 = 40.', '40 ÷ 4 = <b>10</b> years. Without the coach, the mean drops from 16 to 10.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Five cousins count their duit raya: <b>$5, $6, $6, $7</b> and <b>$51</b>. What is the <b>mean</b>? What is the <b>median</b>?', template: 'mean: ${0}<br>median: ${1}', blanks: [{ answer: 15 }, { answer: 6 }],
      hint: 'The numbers are already in order.', solution: ['5 + 6 + 6 + 7 + 51 = 75, and 75 ÷ 5 = <b>$15</b>.', 'The middle number is <b>$6</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Look at the duit raya again: <b>$5, $6, $6, $7, $51</b>. Which number describes what <b>most</b> of the cousins have?', options: ['the mean, $15', 'the median, $6', 'the range, $46'], answer: 1,
      hint: 'How many cousins have about $15?', solution: ['Four cousins have between $5 and $7. Nobody has about $15.', '<b>The median, $6</b>, describes most of them.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'A shop in Kiulap wants to order more school shoes in the <b>most popular</b> size. Which should the owner look at?', options: ['mean', 'median', 'mode', 'range'], answer: 2,
      hint: 'Most popular means it comes up most often.', solution: ['The mean could even be a size that does not exist, such as 3.7.', 'The <b>mode</b> is the size that sells most often.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'data', prompt: 'Two school buses are late by these numbers of minutes. <b>Bus A: 4, 5, 6, 5</b>. <b>Bus B: 0, 1, 9, 10</b>. Which sentence is true?', options: ['Bus A has a smaller mean.', 'The means are equal, but Bus A is steadier.', 'The means are equal, so the buses are the same.'], answer: 1,
      hint: 'Find the mean and the range for each bus.', solution: ['Both totals are 20, so both means are 20 ÷ 4 = 5 minutes.', 'The range is 2 for Bus A and 10 for Bus B. <b>The means are equal, but Bus A is steadier.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Five players have a <b>mean</b> of <b>12</b> points. A sixth player joins with <b>18</b> points. What is the new mean?', template: '{0} points', blanks: [{ answer: 13 }],
      hint: 'Find the total of the five players first.', solution: ['5 × 12 = 60, and 60 + 18 = 78.', '78 ÷ 6 = <b>13</b> points.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'The number of rainy days in five months is <b>2, 3, 3, 4, 18</b>. Which sentences are <b>true</b>?', options: ['The mean is bigger than four of the five numbers.', 'The median is 3.', 'The range is 15.', 'Without the 18, the mean is 3.'], answer: [0, 1, 3],
      hint: 'Total: 2 + 3 + 3 + 4 + 18 = 30.', solution: ['The mean is 30 ÷ 5 = 6, which is bigger than 2, 3, 3 and 4. The median is 3.', 'Without the 18: 12 ÷ 4 = 3. The range is 18 − 2 = 16, not 15.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nurul\'s mean for <b>4</b> tests is <b>75</b> marks. What must she score in the <b>fifth</b> test to bring her mean up to <b>78</b>?', template: '{0} marks', blanks: [{ answer: 90 }],
      hint: 'Compare the total she has with the total she needs.', solution: ['She has 4 × 75 = 300. She needs 5 × 78 = 390.', '390 − 300 = <b>90</b> marks.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '5 Amanah has <b>20</b> pupils with a mean of <b>70</b> marks. 5 Bestari has <b>30</b> pupils with a mean of <b>80</b> marks. What is the mean for all <b>50</b> pupils?', template: '{0} marks', blanks: [{ answer: 76 }],
      hint: 'It is not 75, because the classes have different sizes. Find each total.', solution: ['20 × 70 = 1 400 and 30 × 80 = 2 400. Together: 3 800.', '3 800 ÷ 50 = <b>76</b> marks. It is nearer to 80 because more pupils are in 5 Bestari.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> classwork with some stretch.<br>Questions h and i are the hardest.<br><b>Common mistakes:</b> thinking most people are near the mean; averaging two means when the groups have different sizes.<br><b>Tip:</b> when the news says "on average", ask your child, "Could one very big number be pulling it?"',
};

// ---------- t29 · Reading pie charts ----------
const FOOD = pie([['satay', 180, '50%'], ['rendang', 90, '25%'], ['kuih', 90, '25%']], { title: 'Favourite food', label: 'Pie chart of favourite food. Satay 50%, rendang 25%, kuih 25%.' });
const TRIP = pie([['bus', 180], ['car', 90], ['walk', 90]], { title: 'Going to school', label: 'Pie chart of how pupils go to school. Bus is half of the circle. Car and walk are a quarter each.' });
const CLUB = pie([['football', 144, '40%'], ['netball', 126, '35%'], ['silat', 90, '?']], { title: 'Sports', label: 'Pie chart of sports. Football 40%, netball 35%, silat unknown.' });
const PARK = pie([['canopy walk', 162, '45%'], ['river trip', 108, '30%'], ['cave', 90, '25%']], { title: 'Favourite activity', label: 'Pie chart of favourite activities. Canopy walk 45%, river trip 30%, cave 25%.' });
const FARM = pie([['padi', 216, '60%'], ['fruit', 90, '25%'], ['vegetables', 54, '15%']], { title: 'Farm land', label: 'Pie chart of farm land. Padi 60%, fruit 25%, vegetables 15%.' });
const SCHP = pie([['badminton', 180, '50%'], ['other', 180, '50%']], { title: 'School P: 100 pupils', label: 'Pie chart of School P. Badminton 50%, other 50%.' });
const SCHQ = pie([['badminton', 108, '30%'], ['other', 252, '70%']], { title: 'School Q: 300 pupils', label: 'Pie chart of School Q. Badminton 30%, other 70%.' });
const t29 = {
  id: 'p5t29',
  title: 'Reading Pie Charts',
  intro: 'A <b>pie chart</b> shows how one <b>whole</b> is shared. The full circle is always <b>100%</b>. A slice tells you the <b>part</b>, but to know <b>how many</b>, you must also know the total.',
  skills: ['Read parts of a whole', 'Turn percentages into numbers', 'Compare two pie charts'],
  explore: {
    setup: `Aisyah's family has a Hari Raya open house. She asks all <b>40 guests</b> for their favourite food and draws a pie chart. How many guests chose each food?${FOOD}`,
    steps: [
      { who: 'arjun', text: 'Satay has the biggest slice. It is half of the circle!' },
      { who: 'aisyah', mood: 'think', text: 'But the chart says 50%, not how many people. How do we find the number?' },
      { who: 'leo', mood: 'teach', text: 'The <b>whole circle</b> is all 40 guests. So 50% means half of 40.' },
      { who: 'aisyah', text: 'Half of 40 is <b>20</b> guests. And 25% is a quarter: 40 ÷ 4 = <b>10</b> guests each for rendang and kuih.' },
      { who: 'arjun', text: 'Let me check: 20 + 10 + 10 = 40 ✓. And 50% + 25% + 25% = 100% ✓.' },
      { who: 'leo', mood: 'teach', text: 'Always do both checks. The parts must fill the whole circle, no more and no less.' },
      { who: 'arjun', mood: 'happy', text: 'Next year we will make twice as much satay as kuih!' },
    ],
  },
  keys: [
    { title: 'Whole circle', text: 'All the slices together make 100%.' },
    { title: 'Quick parts', text: '50% is a half. 25% is a quarter. 10% is a tenth.' },
    { title: 'How many?', text: 'Number = percentage of the total.' },
    { title: 'Two charts', text: 'A bigger slice does not always mean more people. Check both totals.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: `The pie chart shows how the pupils of 5 Melur go to school. Which sentence is true?${TRIP}`, options: ['Half of the class takes the bus.', 'Most pupils walk.', 'More pupils walk than go by car.'], answer: 0,
      hint: 'How much of the circle does the bus slice cover?', solution: ['The bus slice covers half of the circle. The other two slices are equal.', '<b>Half of the class takes the bus.</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `There are <b>36</b> pupils in 5 Melur. How many take the <b>bus</b>? How many <b>walk</b>?${TRIP}`, template: 'bus: {0} pupils<br>walk: {1} pupils', blanks: [{ answer: 18 }, { answer: 9 }],
      hint: 'The bus is a half. Walking is a quarter.', solution: ['Half of 36 is <b>18</b>.', 'A quarter of 36 is 36 ÷ 4 = <b>9</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: `What percentage of the pupils chose <b>silat</b>?${CLUB}`, template: '{0}%', blanks: [{ answer: 25 }],
      hint: 'All the slices together make 100%.', solution: ['40% + 35% = 75%.', '100% − 75% = <b>25%</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `<b>200</b> visitors to Ulu Temburong National Park choose their favourite activity. How many chose the <b>river trip</b>?${PARK}`, template: '{0} visitors', blanks: [{ answer: 60 }],
      hint: '10% of 200 is 20.', solution: ['The river trip is 30%. 10% of 200 is 20.', '3 × 20 = <b>60</b> visitors.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `Look at the farm. How much <b>bigger</b>, in percentage points, is the padi slice than the fruit and vegetable slices <b>together</b>?${FARM}`, template: '{0}%', blanks: [{ answer: 20 }],
      hint: 'Add fruit and vegetables first.', solution: ['25% + 15% = 40%.', '60% − 40% = <b>20%</b> of the land.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In a pie chart about pets, the cat slice is <b>20%</b>. It stands for <b>8 pupils</b>. How many pupils are there <b>altogether</b>?', template: '{0} pupils', blanks: [{ answer: 40 }],
      hint: 'How many 20% slices fill a whole circle?', solution: ['100% ÷ 20% = 5 slices of the same size.', '5 × 8 = <b>40</b> pupils.'] },
    { id: 'g', level: 2, type: 'mcq', think: 'error', prompt: `Suresh says, "School P has more badminton players, because its slice is bigger." Which is true?${SCHP}${SCHQ}`, options: ['School P has more badminton players.', 'School Q has more badminton players.', 'They have the same number.'], answer: 1,
      hint: 'The two schools have different totals. Find the number of players in each.', solution: ['School P: 50% of 100 = 50 players. School Q: 30% of 300 = 90 players.', '<b>School Q has more badminton players</b>, even with a smaller slice.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A class plans <b>$1 200</b> for a trip. In the pie chart, food is <b>50%</b> and tickets are <b>20%</b>. The rest is shared <b>equally</b> between the bus and T-shirts. How much is for the <b>bus</b>?', template: '${0}', blanks: [{ answer: 180 }],
      hint: 'What percentage is left? Halve it.', solution: ['100% − 50% − 20% = 30%, so the bus is 15%.', '10% of 1 200 is 120 and 5% is 60. 120 + 60 = <b>$180</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a pie chart about games, futsal is <b>40%</b> and chess is <b>25%</b>. <b>6 more</b> pupils choose futsal than chess. How many pupils are there altogether?', template: '{0} pupils', blanks: [{ answer: 40 }],
      hint: 'What percentage do the 6 pupils stand for?', solution: ['40% − 25% = 15%, so 15% is 6 pupils. Then 5% is 6 ÷ 3 = 2 pupils.', '100% is 20 × 2 = <b>40</b> pupils. Check: 16 − 10 = 6 ✓.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork.<br>The figures are made up for practice.<br><b>Common mistakes:</b> reading a percentage as a number of people; comparing slices from two charts with different totals.<br><b>Tip:</b> draw a circle for a Saturday of 24 hours and colour the parts for sleep, play, meals and study.',
};

export default { p5t27: t27, p5t28: t28, p5t29: t29 };
