// P1 Unit 13 · Pictures That Count — original content.
// Topic: collecting data with tally marks; pictographs where one symbol stands for 1 or 10 (7.1).
import { tally, picto } from './draw.js';

const FRUIT = picto([['mango', '🥭', 5], ['banana', '🍌', 3], ['pineapple', '🍍', 6], ['watermelon', '🍉', 2]], 'One picture = 1 pupil');
const SCHOOL = picto([['school bus', '🙂', 5], ['car', '🙂', 3], ['walk', '🙂', 2]], '🙂 = 10 pupils');
const t33 = {
  id: 'p1t33',
  title: 'Tally Marks and Pictographs',
  intro: 'How do we find out what our friends like best? <b>Ask</b> them, make <b>tally marks</b>, then draw a <b>pictograph</b>. In a pictograph, small pictures do the counting. Always read the <b>key</b>: one picture can mean 1 or 10!',
  skills: ['Count with tally marks', 'Read the key', 'Read a pictograph'],
  explore: {
    setup: 'Class 1 Cempaka wants to buy fruit for a class party. "Which fruit do we like best?" asks Lina. She asks every pupil and makes one mark for each answer.',
    steps: [
      { who: 'chloe', text: 'Mango! Mango! Banana! Everyone answers so fast. How can I keep count?' },
      { who: 'leo', mood: 'teach', text: 'Use <b>tally marks</b>. Draw one line for each answer. The <b>fifth</b> line goes across, so each bundle is 5.', art: () => tally(5) },
      { who: 'chloe', text: 'Mango has one bundle: <b>5</b>. Pineapple has one bundle and one more: <b>6</b>.', art: () => tally(6) },
      { who: 'leo', mood: 'teach', text: `Now turn the marks into a <b>pictograph</b>. Read the key first: one picture is 1 pupil.${FRUIT}` },
      { who: 'arjun', text: 'I can see it without counting much. The <b>pineapple</b> row is the longest!' },
      { who: 'chloe', mood: 'happy', text: 'So we will buy pineapples. The pictures helped us decide fairly.' },
    ],
  },
  keys: [
    { title: 'Tally marks', text: 'Draw one line for each. The fifth line goes across.' },
    { title: 'Read the key', text: 'The key tells you what one picture means: 1 or 10.' },
    { title: 'Longest row', text: 'The longest row has the most. The shortest row has the least.' },
    { title: 'Count in tens', text: 'If one picture is 10, count 10, 20, 30, …' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What number do these tally marks show?', art: tally(7, { label: 'Tally marks: one bundle of five and 2 more' }), template: '{0}', blanks: [{ answer: 7 }],
      hint: 'The bundle is 5. Count on from 5.', solution: ['5, then 6, 7.', 'The marks show <b>7</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: `Look at the pictograph. How many pupils like <b>bananas</b>?${FRUIT}`, template: '{0} pupils', blanks: [{ answer: 3 }],
      hint: 'Find the banana row. One picture is 1 pupil.', solution: ['There are 3 bananas in the row.', '<b>3</b> pupils like bananas.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: `Which fruit do the <b>fewest</b> pupils like?${FRUIT}`, options: ['mango', 'banana', 'pineapple', 'watermelon'], answer: 3,
      hint: 'Look for the shortest row.', solution: ['The watermelon row has only 2 pictures.', '<b>Watermelon</b> has the fewest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What number do these tally marks show?', art: tally(13, { label: 'Tally marks: two bundles of five and 3 more' }), template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Two bundles make 10.', solution: ['5 + 5 = 10. Then 11, 12, 13.', 'The marks show <b>13</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `This pictograph shows how pupils go to school. How many pupils <b>walk</b>? Read the key!${SCHOOL}`, template: '{0} pupils', blanks: [{ answer: 20 }],
      hint: 'One face is 10 pupils, not 1.', solution: ['There are 2 faces. Count in tens: 10, 20.', '<b>20</b> pupils walk to school.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: `How many pupils take the <b>school bus</b>?${SCHOOL}`, template: '{0} pupils', blanks: [{ answer: 50 }],
      hint: 'Count in tens, once for each face.', solution: ['10, 20, 30, 40, 50.', '<b>50</b> pupils take the school bus.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A kuih stall sells <b>40</b> onde-onde. In the pictograph, one 🟢 means <b>10</b> onde-onde. How many 🟢 do you draw?', template: '{0} pictures', blanks: [{ answer: 4 }],
      hint: 'Count in tens until you reach 40.', solution: ['10, 20, 30, 40. That is 4 tens.', 'Draw <b>4</b> pictures.'] },
    { id: 'h', level: 3, type: 'mcq', think: 'error', prompt: `Suresh looks at this pictograph. He says, "Only 3 pupils come by car." What did he forget?${SCHOOL}`, options: ['to count the faces', 'to read the key', 'to look at the car row'], answer: 1,
      hint: 'How many pupils is one face?', solution: ['He counted 3 faces, but one face is 10 pupils.', 'He forgot <b>to read the key</b>. 30 pupils come by car.'] },
    { id: 'i', level: 3, type: 'blanks', think: 'data', prompt: `How many <b>more</b> pupils like pineapples than bananas?${FRUIT}`, template: '{0} pupils', blanks: [{ answer: 3 }],
      hint: 'Match the rows picture by picture. How many pineapples are left over?', solution: ['Pineapple has 6 and banana has 3.', '6 − 3 = <b>3</b> more pupils.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> forgetting the key; drawing five separate lines instead of a bundle.<br><b>Tip:</b> tally the cars, motorcycles and lorries that pass your house for five minutes, then draw a pictograph together.',
};

export default { p1t33: t33 };
