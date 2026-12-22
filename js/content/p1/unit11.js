// P1 Unit 11 · Numbers in Order — original content.
// Topics: positions from first to tenth (1.1.4); comparing and ordering numbers to 100 (1.1.2, 1.1.3);
// adding and taking away within 30 (1.2.1, 2.1, 2.2).
import { lineUp, jumps } from './draw.js';
import { blocks } from './unit1.js';
import { tenFrames } from './unit4.js';

// ---------- t26 · First to tenth ----------
const RIVER = ['🐯', '🐘', '🐒', '🐢', '🐐', '🦆'];
const t26 = {
  id: 'p1t26',
  title: 'First to Tenth',
  intro: 'When we stand in a line, everyone has a <b>place</b>: first, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth. Always ask first: <b>where is the front?</b>',
  skills: ['Say places from first to tenth', 'Find the front', 'Just before and just after'],
  explore: {
    setup: 'It is recess. Four friends line up at the nasi lemak stall: first <b>Wei Ming</b>, then <b>Aisyah</b>, then <b>Arjun</b>, then <b>Lina</b>. Arjun asks, "What is my place in the line?"',
    steps: [
      { who: 'arjun', mood: 'think', text: 'There are 4 of us. Am I number 4?' },
      { who: 'leo', mood: 'teach', text: 'Find the <b>front</b>. The front is at the stall. Now count from there: Wei Ming is <b>first</b> and Aisyah is <b>second</b>.' },
      { who: 'arjun', text: 'Then I am <b>third</b>!' },
      { who: 'chloe', text: 'I come just after third, so I am <b>fourth</b>. I am also the last one.' },
      { who: 'leo', mood: 'teach', text: '<b>Three</b> tells how many. <b>Third</b> tells which place. "Three children" is a group, but "the third child" is only one child.' },
      { who: 'aisyah', mood: 'happy', text: 'And nobody cuts the line. We all wait for our turn!' },
    ],
  },
  keys: [
    { title: 'The places', text: 'First, second, third, fourth, fifth, sixth, seventh, eighth, ninth, tenth.' },
    { title: 'Find the front', text: 'Start counting from the front of the line.' },
    { title: 'Three or third?', text: '<b>Three</b> is how many. <b>Third</b> is one place.' },
    { title: 'Next to each other', text: 'Fourth is just before fifth. Sixth is just after fifth.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The animals walk to the flag. Which animal is <b>third</b>?', art: lineUp(RIVER),
      options: ['tiger', 'elephant', 'monkey', 'turtle'], answer: 2,
      hint: 'The front is at the flag. Count from there.', solution: ['Tiger is first. Elephant is second.', 'The <b>monkey</b> is third.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What is the <b>goat\'s</b> place?', art: lineUp(RIVER),
      options: ['fourth', 'fifth', 'sixth'], answer: 1,
      hint: 'The turtle is fourth.', solution: ['Tiger, elephant, monkey, turtle, goat.', 'The goat is <b>fifth</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which place comes <b>just after seventh</b>?',
      options: ['sixth', 'ninth', 'eighth'], answer: 2,
      hint: 'What number comes after 7?', solution: ['8 comes after 7.', 'So <b>eighth</b> comes just after seventh.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Who are the <b>first three</b> animals?', art: lineUp(RIVER),
      options: ['only the monkey', 'tiger, elephant and monkey', 'turtle, goat and duck'], answer: 1,
      hint: '"First three" is a group of three animals.', solution: ['Count three animals from the flag.', 'They are the <b>tiger, elephant and monkey</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'On Sports Day, Ravi is <b>third</b> in the sack race. Siti finishes <b>just before</b> Ravi. What is Siti\'s place?',
      options: ['first', 'second', 'fourth'], answer: 1,
      hint: 'Just before means one place in front.', solution: ['The place just in front of third is second.', 'Siti is <b>second</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Kavin is <b>fourth</b> in the line for the school van. How many children are in front of him?',
      template: '{0} children', blanks: [{ answer: 3 }], hint: 'Who is in front? First, second, …', solution: ['First, second and third are in front of him.', 'That is <b>3</b> children.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: '<b>10</b> children stand in a line. Mei Ling is the <b>last</b> one. What is her place?',
      options: ['first', 'ninth', 'tenth'], answer: 2,
      hint: 'Count all 10 children from the front.', solution: ['The last of 10 children is number 10 from the front.', 'She is <b>tenth</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Lina is <b>fourth</b> in a line. There are <b>2</b> children behind her. How many children are in the line?',
      template: '{0} children', blanks: [{ answer: 6 }], hint: 'Draw circles. Colour the fourth one. Then draw 2 more behind it.', solution: ['There are 4 children up to Lina.', '2 more are behind her: 4 + 2 = <b>6</b> children.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> starting from the wrong end; mixing up "three" and "third".<br><b>Tip:</b> use real lines, such as shoes on the rack or people at the pasar malam, and ask "Who is second? Who is just after fifth?"',
};

// ---------- t27 · More, less and in order ----------
const t27 = {
  id: 'p1t27',
  title: 'More, Less and in Order',
  intro: 'Which number is more, 47 or 52? Look at the <b>tens</b> first. If the tens are the same, look at the <b>ones</b>. Then you can put any numbers in order, from smallest to greatest or from greatest to smallest.',
  skills: ['Compare the tens first', 'Then compare the ones', 'Put three numbers in order'],
  explore: {
    setup: 'At Grandma\'s orchard in Kuala Kangsar, Aisyah fills three baskets with rambutans. The red basket has <b>47</b>, the blue basket has <b>52</b> and the green basket has <b>45</b>. Which basket has the most? Which has the least?',
    art: () => blocks(0, 4, 7, { label: '47 as 4 tens and 7 ones' }) + blocks(0, 5, 2, { label: '52 as 5 tens and 2 ones' }) + blocks(0, 4, 5, { label: '45 as 4 tens and 5 ones' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '47 has a 7 in it. 7 is big! Is 47 the most?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>tens</b> first. 47 has 4 tens, 52 has 5 tens and 45 has 4 tens.' },
      { who: 'aisyah', text: '5 tens is more than 4 tens. So <b>52</b> is the greatest!' },
      { who: 'leo', mood: 'teach', text: '47 and 45 both have 4 tens. Now look at the <b>ones</b>: 7 is more than 5, so 47 is more than 45.' },
      { who: 'weiming', mood: 'happy', text: 'From smallest to greatest: <b>45, 47, 52</b>. The blue basket has the most and the green one has the least.' },
    ],
  },
  keys: [
    { title: 'Tens first', text: 'More tens means a greater number: 52 is more than 47.' },
    { title: 'Then ones', text: 'Same tens? Compare the ones: 47 is more than 45.' },
    { title: 'Going up', text: 'Smallest to greatest: 45, 47, 52.' },
    { title: 'Going down', text: 'Greatest to smallest: 52, 47, 45.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'compare', prompt: 'More, less or the same? Choose <b>&lt;</b>, <b>=</b> or <b>&gt;</b>.', pairs: [['36', '63', '<'], ['70', '58', '>'], ['45', '45', '=']],
      hint: 'Compare the tens first.', solution: ['3 tens is less than 6 tens, so 36 &lt; 63.', '7 tens is more than 5 tens, so 70 &gt; 58. And 45 = 45.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which number is the <b>greatest</b>?', options: ['29', '92', '90'], answer: 1,
      hint: 'Two of them have 9 tens. Compare their ones.', solution: ['92 and 90 have 9 tens. 29 has only 2 tens.', '2 ones is more than 0 ones, so <b>92</b> is the greatest.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which number is the <b>smallest</b>?', options: ['54', '45', '50'], answer: 1,
      hint: 'Which one has the fewest tens?', solution: ['45 has 4 tens. The others have 5 tens.', '<b>45</b> is the smallest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Put <b>81, 18, 48</b> in order from <b>smallest to greatest</b>.', template: '{0}, {1}, {2}', blanks: [{ answer: 18 }, { answer: 48 }, { answer: 81 }],
      hint: 'Look for the number with the fewest tens.', solution: ['1 ten, 4 tens, 8 tens.', '<b>18, 48, 81</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Put <b>67, 76, 70</b> in order from <b>greatest to smallest</b>.', template: '{0}, {1}, {2}', blanks: [{ answer: 76 }, { answer: 70 }, { answer: 67 }],
      hint: 'Two numbers have 7 tens. Compare their ones.', solution: ['76 and 70 have 7 tens, and 76 has more ones.', '<b>76, 70, 67</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three buses take pupils to Jerudong Park. Bus A has <b>38</b> pupils, Bus B has <b>41</b> and Bus C has <b>35</b>. Which bus has the <b>fewest</b> pupils?', options: ['Bus A', 'Bus B', 'Bus C'], answer: 2,
      hint: 'Two buses have 3 tens. Compare the ones.', solution: ['38 and 35 have 3 tens. 5 ones is less than 8 ones.', '35 is the smallest, so it is <b>Bus C</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'What comes just before and just after <b>80</b>?', template: '{0}, 80, {1}', blanks: [{ answer: 79 }, { answer: 81 }],
      hint: 'Count: seventy-eight, seventy-nine, …', solution: ['Just before 80 is <b>79</b>. Just after 80 is <b>81</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'I am more than <b>50</b> and less than <b>60</b>. My ones digit is <b>1 more</b> than my tens digit. What number am I?', template: '{0}', blanks: [{ answer: 56 }],
      hint: 'How many tens do numbers between 50 and 60 have?', solution: ['The tens digit is 5.', 'The ones digit is 5 + 1 = 6. The number is <b>56</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Arjun has the number cards <b>3</b>, <b>8</b> and <b>5</b>. He uses two cards to make a two-digit number. What is the greatest number he can make? What is the smallest?', template: 'greatest: {0} &nbsp; smallest: {1}', blanks: [{ answer: 85 }, { answer: 35 }],
      hint: 'For the greatest number, put the biggest card in the tens place.', solution: ['Greatest: 8 tens and 5 ones = <b>85</b>.', 'Smallest: 3 tens and 5 ones = <b>35</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> comparing the ones first, or thinking 47 is more than 52 because of the 7.<br><b>Tip:</b> read out two house numbers or car plates on a walk and ask which is more.',
};

// ---------- t28 · Add and take away within 30 ----------
const t28 = {
  id: 'p1t28',
  title: 'Add and Take Away up to 30',
  intro: '<b>Add</b> when groups come together. <b>Take away</b> when some leave, or when you want to know how many more. A number line helps: jump to the next <b>ten</b> first, then jump the rest.',
  skills: ['Number bonds up to 18', 'Jump through a ten', 'Add or take away?'],
  explore: {
    setup: 'Aisyah\'s family is weaving ketupat for Hari Raya. There are <b>18</b> on the tray. Aisyah and Grandpa weave <b>7</b> more. How many ketupat are there now?',
    art: () => jumps(18, [2, 5], { hide: true }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'More ketupat come, so I <b>add</b>: 18 + 7.' },
      { who: 'leo', mood: 'teach', text: 'Start at 18. Jump to the next ten first. 18 needs <b>2</b> to make 20.' },
      { who: 'aisyah', text: '7 is 2 and 5. So 18 + 2 = 20, and 20 + 5 = <b>25</b>.', art: () => jumps(18, [2, 5]) },
      { who: 'weiming', text: 'Then visitors come and eat 8 ketupat! Some are gone, so we <b>take away</b>: 25 − 8.' },
      { who: 'leo', mood: 'teach', text: 'Jump back to the ten first: 25 − 5 = 20. Then jump back 3 more: 20 − 3 = <b>17</b>.', art: () => jumps(25, [-5, -3]) },
      { who: 'aisyah', mood: 'happy', text: '17 ketupat are left. Come and eat some more, everyone!' },
    ],
  },
  keys: [
    { title: 'Add', text: 'Groups come together: 18 + 7 = 25.' },
    { title: 'Take away', text: 'Some leave: 25 − 8 = 17.' },
    { title: 'Stop at a ten', text: '18 + 7 is 18 + 2 + 5. Stop at 20 on the way.' },
    { title: 'Number families', text: '8 + 9 = 17, so 17 − 9 = 8 and 17 − 8 = 9.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add. Fill up the ten first.', art: tenFrames([[7, 3], [0, 5]], { label: '7 red counters and 8 blue counters in two ten-frames' }), template: '7 + 8 = {0}', blanks: [{ answer: 15 }],
      hint: '7 needs 3 to make 10. How many of the 8 are left?', solution: ['7 + 3 = 10, and 8 − 3 = 5 is left.', '10 + 5 = <b>15</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Take away. Jump back to 10 first.', art: jumps(16, [-6, -3], { hide: true }), template: '16 − 9 = {0}', blanks: [{ answer: 7 }],
      hint: '16 − 6 = 10. Then take away 3 more.', solution: ['16 − 6 = 10.', '10 − 3 = <b>7</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>12</b> pupils are in the library. <b>6</b> more come in. How many pupils are there now?', template: '{0} pupils', blanks: [{ answer: 18 }],
      hint: 'More pupils come. Add.', solution: ['12 + 6 = <b>18</b> pupils.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mak Cik Zainab makes <b>30</b> curry puffs. She sells <b>12</b>. How many curry puffs are left?', template: '{0} curry puffs', blanks: [{ answer: 18 }],
      hint: '30 − 10 first. Then take away 2 more.', solution: ['30 − 10 = 20.', '20 − 2 = <b>18</b> curry puffs.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'You know that <b>8 + 9 = 17</b>. Use it to fill in the boxes.', template: '17 − 9 = {0} &nbsp; 17 − 8 = {1}', blanks: [{ answer: 8 }, { answer: 9 }],
      hint: '8, 9 and 17 are one number family.', solution: ['Take away 9 and 8 is left: 17 − 9 = <b>8</b>.', 'Take away 8 and 9 is left: 17 − 8 = <b>9</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Letchumi has <b>13</b> stickers. She wants <b>20</b>. How many <b>more</b> does she need?', template: '{0} stickers', blanks: [{ answer: 7 }],
      hint: 'Jump from 13 to 20.', solution: ['20 − 13 = 7.', 'She needs <b>7</b> more stickers. Check: 13 + 7 = 20 ✓.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: '<b>24</b> people are on a bus in Tutong. <b>8</b> people get off. Which number sentence tells how many people are left?', options: ['24 + 8', '24 − 8', '8 − 24'], answer: 1,
      hint: 'People get off. Are there more people now, or fewer?', solution: ['Some people leave, so take away.', '<b>24 − 8</b> = 16 people.'] },
    { id: 'h', level: 3, type: 'blanks', think: 'error', prompt: 'Wei Ming says, "23 − 7 = 24, because 7 − 3 = 4." How do you know that is wrong? Take away 7 and there must be <b>less</b> than 23. What is the right answer?', template: '23 − 7 = {0}', blanks: [{ answer: 16 }],
      hint: 'Jump back 3 to 20. Then jump back 4 more.', solution: ['23 − 3 = 20.', '20 − 4 = <b>16</b>. Check: 16 + 7 = 23 ✓.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Use each of the numbers <b>9</b>, <b>14</b> and <b>23</b> once.', template: '{0} − 9 = {1}', blanks: [{ answer: 23 }, { answer: 14 }],
      hint: 'Which number is the biggest? Start with that one.', solution: ['14 + 9 = 23, so the biggest number comes first.', '<b>23</b> − 9 = <b>14</b>.'] },
  ],
  adult: '<b>Curriculum area:</b> Number. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> taking the smaller digit from the bigger one (23 − 7 = 24); seeing the word "more" and always adding.<br><b>Tip:</b> let your child act the story out with spoons or sweets before writing the number sentence.',
};

export default { p1t26: t26, p1t27: t27, p1t28: t28 };
