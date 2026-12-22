// Unit 16 · What Are the Chances? — original content, Brunei context.
// Likelihood in words is a Year 6 idea; this page is an early look with bags of marbles (guli) and weather.
import { bag } from './chart.js';

const WORDS = ['impossible', 'unlikely', 'equally likely to happen or not', 'likely', 'certain'];
// ---------- t32 · Impossible, likely or certain? ----------
const t32 = {
  id: 't32',
  title: 'Impossible, Likely or Certain?',
  intro: 'Will it rain after school? Will you pick a red marble? We cannot always know, but we can say <b>how likely</b> something is: <b>impossible</b>, <b>unlikely</b>, <b>equally likely to happen or not</b>, <b>likely</b> or <b>certain</b>.',
  skills: ['Use chance words', 'Compare by counting', 'Decide if a game is fair'],
  explore: {
    setup: 'Arjun puts <b>10 guli</b> (marbles) into a bag: <b>7 red</b>, <b>2 blue</b> and <b>1 yellow</b>. He closes his eyes, mixes them and picks one. Which colour do you think he will get?',
    art: () => bag('rrrrrrrbby', 'A bag with 7 red, 2 blue and 1 yellow marbles'),
    steps: [
      { who: 'weiming', text: 'I say yellow! It is my lucky colour.' },
      { who: 'leo', mood: 'teach', text: 'The bag does not know your lucky colour. <b>Count</b> instead. How many ways are there to get each colour?' },
      { who: 'arjun', text: '7 of the 10 marbles are red. That is more than half, so red is <b>likely</b>. Only 1 of the 10 is yellow, so yellow is <b>unlikely</b>.' },
      { who: 'weiming', mood: 'think', text: 'What about green?' },
      { who: 'arjun', text: 'There is no green marble, so green is <b>impossible</b>. And it is <b>certain</b> that I will pick a marble that is red, blue or yellow.' },
      { who: 'weiming', mood: 'happy', text: 'You picked… yellow! Ha!' },
      { who: 'leo', mood: 'teach', text: 'That can happen. <b>Unlikely</b> does not mean impossible. If you pick many times and put the marble back each time, you will probably see red most often.' },
    ],
  },
  keys: [
    { title: 'Impossible or certain', text: 'Impossible: it can never happen. Certain: it must happen.' },
    { title: 'Likely or unlikely', text: 'More than half of the ways: likely. Less than half: unlikely.' },
    { title: 'Equally likely', text: 'Exactly half of the ways: it is as likely to happen as not.' },
    { title: 'A fair game', text: 'In a fair game, every player has the same chance.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'All 6 marbles in this bag are <b>red</b>. You pick one without looking. How likely is a <b>blue</b> marble?', art: bag('rrrrrr', 'A bag with 6 red marbles'), options: WORDS, answer: 0,
      hint: 'How many blue marbles are in the bag?', solution: ['There are 0 blue marbles.', 'It is <b>impossible</b> to pick blue.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'This bag has <b>4 green</b> and <b>4 yellow</b> marbles. How likely is a <b>green</b> marble?', art: bag('gggyyygy', 'A bag with 4 green and 4 yellow marbles'), options: WORDS, answer: 2,
      hint: 'What part of the marbles is green?', solution: ['4 of the 8 marbles are green. That is exactly half.', 'Green is <b>equally likely to happen or not</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You roll a dice with the numbers 1 to 6. How likely is a number <b>less than 7</b>?', options: WORDS, answer: 4,
      hint: 'Which of 1, 2, 3, 4, 5 and 6 are less than 7?', solution: ['All six numbers are less than 7.', 'It is <b>certain</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'This bag has <b>1 blue</b> and <b>9 red</b> marbles. How likely is a <b>blue</b> marble?', art: bag('rrrrbrrrrr', 'A bag with 1 blue and 9 red marbles'), options: WORDS, answer: 1,
      hint: 'It can happen. But is it more than half or less than half?', solution: ['Only 1 of the 10 marbles is blue. That is much less than half.', 'Blue is <b>unlikely</b>, but not impossible.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'data', prompt: 'A school in Tutong wrote down the weather for the <b>30 days</b> of last November. It rained on <b>24</b> days. You choose one day from that record without looking. How likely is it to be a <b>rainy</b> day?', options: WORDS, answer: 3,
      hint: 'Half of 30 days is 15 days.', solution: ['24 of the 30 days were rainy. That is more than half, but not all.', 'A rainy day is <b>likely</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Aisyah scores a point for <b>red</b>. Wei Ming scores a point for <b>blue</b>. They put the marble back each time. Which bag makes the game <b>fair</b>?', options: ['3 red and 5 blue', '4 red and 4 blue', '2 red and 6 blue'], answer: 1,
      hint: 'In a fair game, both players have the same chance.', solution: ['With 4 red and 4 blue, each player has 4 ways to score.', 'The fair bag has <b>4 red and 4 blue</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'You want to pick a <b>red</b> marble. Which bag gives you the <b>better</b> chance?', options: ['Bag A: 3 red and 1 blue', 'Bag B: 5 red and 5 blue'], answer: 0,
      hint: 'Do not only count the red marbles. Is red more than half of the bag?', solution: ['In Bag A, 3 of 4 marbles are red. That is more than half.', 'In Bag B, 5 of 10 are red. That is exactly half. So <b>Bag A</b> is better.'] },
    { id: 'h', level: 3, type: 'mcq', think: 'error', prompt: 'A fair coin lands on <b>heads 5 times</b> in a row. Suresh says, "Next it must be tails!" What is true about the next toss?', options: ['Tails is certain.', 'Heads is more likely, because it is winning.', 'Heads and tails are still equally likely.'], answer: 2,
      hint: 'Can a coin remember what happened before?', solution: ['A coin has no memory. Each toss has the same two sides.', '<b>Heads and tails are still equally likely.</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A bag has <b>3 red</b>, <b>4 blue</b> and <b>2 green</b> marbles. How many <b>red</b> marbles must you add so that red is <b>equally likely to happen or not</b>?', art: bag('rbgbrbgbr', 'A bag with 3 red, 4 blue and 2 green marbles'), template: '{0} red marbles', blanks: [{ answer: 3 }],
      hint: 'Red must be exactly half. How many marbles are not red?', solution: ['4 + 2 = 6 marbles are not red. So there must be 6 red marbles too.', '6 − 3 = <b>3</b> red marbles to add. Then 6 of 12 are red ✓.'] },
  ],
  adult: '<b>Curriculum area:</b> Statistics. <b>Level:</b> classwork with some stretch.<br>It uses only counting and the idea of a half, so Year 4 pupils can try it.<br><b>Common mistakes:</b> thinking "unlikely" means "impossible"; thinking a coin or a dice remembers earlier results.<br><b>Tip:</b> put 7 red and 3 blue pegs in a bag. Pick one and put it back, 20 times, and keep a tally. Talk about why the result is close to the guess but not exact.',
};

export default { t32 };
