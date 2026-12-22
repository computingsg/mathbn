// Unit 15 · Smart Money — original content, Brunei context.
// Money: saving and spending records, budgets, needs and wants, payment instruments, foreign currency.
import { grid } from './chart.js';

// ---------- t29 · My money plan ----------
const t29 = {
  id: 't29',
  title: 'My Money Plan',
  intro: 'A <b>budget</b> is a plan for your money: how much comes in, how much goes out and how much you save. Write it down, and a big wish becomes a few small steps.',
  skills: ['Keep a money record', 'Plan savings for a goal', 'Put needs before wants'],
  explore: {
    setup: 'Wei Ming wants a badminton racket that costs <b>$60</b>. He gets <b>$25</b> pocket money every week and spends <b>$15</b> on food at school. How many weeks must he save?',
    steps: [
      { who: 'weiming', mood: 'think', text: '$60 is so much. I will never have it!' },
      { who: 'leo', mood: 'teach', text: `Make a plan. Write what comes <b>in</b> and what goes <b>out</b> each week. What is left is your <b>saving</b>.${grid(['Each week', '$'], ['money in', 25], ['money out', 15], ['saving', 10])}` },
      { who: 'weiming', text: 'I can save $10 a week. 60 ÷ 10 = <b>6 weeks</b>. That is not so long!' },
      { who: 'aisyah', text: 'You also got $20 in angpau. If you save that first, you need only $60 − $20 = $40 more.' },
      { who: 'weiming', mood: 'happy', text: '40 ÷ 10 = <b>4 weeks</b>. I will put the angpau in my tabung today!' },
      { who: 'leo', mood: 'teach', text: 'Keep a record every week. If you spend more one week, you will see it at once and can change your plan.' },
    ],
  },
  keys: [
    { title: 'Saving', text: 'Saving = money in − money out.' },
    { title: 'How long?', text: 'Weeks needed = goal ÷ saving each week.' },
    { title: 'Needs first', text: 'Pay for what you need, save a little, then think about wants.' },
    { title: 'Write it down', text: 'A record shows where your money goes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Nurul gets <b>$20</b> pocket money a week. She spends <b>$14</b>. How much can she save each week?', template: '${0}', blanks: [{ answer: 6 }],
      hint: 'Saving = money in − money out.', solution: ['20 − 14 = 6.', 'She saves <b>$6</b> a week.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Kavin saves <b>$9</b> every week. He wants a set of story books that costs <b>$45</b>. How many weeks must he save?', template: '{0} weeks', blanks: [{ answer: 5 }],
      hint: 'How many groups of $9 are in $45?', solution: ['45 ÷ 9 = 5.', 'He must save for <b>5</b> weeks.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Why is it useful to write down what you spend?', options: ['The money grows by itself.', 'You can see where your money goes and plan better.', 'Shops give you a lower price.'], answer: 1,
      hint: 'Think about what Wei Ming does with his record.', solution: ['A record does not change prices or make money grow.', '<b>You can see where your money goes and plan better.</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: `This is Arjun's record for one week. How much came in? How much went out? How much is left?${grid(['Item', 'In ($)', 'Out ($)'], ['pocket money', 25, ''], ['helping at the stall', 10, ''], ['food', '', 18], ['bus fare', '', 4])}`, template: 'in: ${0}<br>out: ${1}<br>left: ${2}', blanks: [{ answer: 35 }, { answer: 22 }, { answer: 13 }],
      hint: 'Add each column on its own. Then subtract.', solution: ['In: 25 + 10 = <b>$35</b>. Out: 18 + 4 = <b>$22</b>.', 'Left: 35 − 22 = <b>$13</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Lina has <b>$30</b>. She <b>needs</b> exercise books for $8 and a bus card for $12. She also <b>wants</b> a toy for $15. She buys the needs first. Can she buy the toy too?', options: ['Yes, with $5 left.', 'Yes, with nothing left.', 'No, she needs $5 more.'], answer: 2,
      hint: 'How much is left after the exercise books and the bus card?', solution: ['8 + 12 = 20, and 30 − 20 = $10 left.', 'The toy costs $15, and 15 − 10 = 5. <b>No, she needs $5 more.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Encik Rahim plans <b>$500</b> for Hari Raya: <b>$220</b> for food, <b>$180</b> for clothes, and the rest for duit raya. How much is for duit raya?', template: '${0}', blanks: [{ answer: 100 }],
      hint: 'Add food and clothes. Take the total away from $500.', solution: ['220 + 180 = 400.', '500 − 400 = <b>$100</b> for duit raya.'] },
    { id: 'g', level: 2, type: 'blanks', think: 'error', prompt: `Suresh made a mistake in the last line of his record. What should the last balance be?${grid(['What happened', '$', 'Balance ($)'], ['start', '', 40], ['birthday gift', '+15', 55], ['school trip', '−22', 33], ['snacks', '−8', 30])}`, template: '${0}', blanks: [{ answer: 25 }],
      hint: 'Start from the line before: $33. What happens next?', solution: ['40 + 15 = 55 ✓ and 55 − 22 = 33 ✓.', '33 − 8 = <b>$25</b>, not $30.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Aisyah wants to save <b>$90</b> in <b>6 weeks</b> for a school camp. She gets <b>$25</b> a week. What is the <b>most</b> she can spend each week?', template: '${0}', blanks: [{ answer: 10 }],
      hint: 'First find how much she must save each week.', solution: ['She must save 90 ÷ 6 = $15 a week.', '25 − 15 = <b>$10</b> is the most she can spend.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Hafiz has <b>$18</b> in his tabung and saves <b>$4</b> a week. Mei Ling has <b>$6</b> and saves <b>$7</b> a week. After how many weeks do they have the <b>same amount</b>?', template: '{0} weeks', blanks: [{ answer: 4 }],
      hint: 'How much more does Hafiz have now? How much of that gap does Mei Ling close each week?', solution: ['The gap is 18 − 6 = $12. Mei Ling closes 7 − 4 = $3 of it each week.', '12 ÷ 3 = <b>4</b> weeks. Check: 18 + 16 = 34 and 6 + 28 = 34 ✓.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> everyday classwork.<br><b>Common mistakes:</b> dividing the goal by the pocket money instead of by the saving; forgetting money already saved.<br><b>Tip:</b> give your child a small notebook and keep a real savings and spending record together for two weeks.',
};

// ---------- t30 · Smart spending ----------
const t30 = {
  id: 't30',
  title: 'Smart Spending',
  intro: 'A smart buyer asks three questions. What does <b>one</b> cost? Do I <b>need</b> that many? What do I <b>really pay</b> at the counter, by cash, card or e-wallet?',
  skills: ['Find the price of one', 'Round cash to 5 sen', 'Know ways to pay'],
  explore: {
    setup: 'At the market in Temburong, Lina and her mother want belacan crackers. A pack of <b>3 packets costs $5.40</b>. A pack of <b>5 packets costs $8.50</b>. Which is the better buy?',
    steps: [
      { who: 'chloe', mood: 'think', text: '$5.40 is less than $8.50. So the small pack is cheaper?' },
      { who: 'leo', mood: 'teach', text: 'You pay less, but you also get less. Find the price of <b>one packet</b> in each pack.' },
      { who: 'chloe', text: 'Small pack: 5.40 ÷ 3 = <b>$1.80</b> each. Big pack: 8.50 ÷ 5 = <b>$1.70</b> each. The big pack is cheaper for each packet!' },
      { who: 'leo', mood: 'teach', text: 'Now the second question. How many packets do you <b>need</b>?' },
      { who: 'chloe', text: 'Only 3, for our picnic. If we buy 5, we pay 8.50 − 5.40 = <b>$3.10</b> more, and two packets may go soft.' },
      { who: 'chloe', mood: 'happy', text: 'So today the small pack is the smart choice. Cheaper for each packet is good only if we use them all!' },
    ],
  },
  keys: [
    { title: 'Price of one', text: 'Total price ÷ number of items. Then compare.' },
    { title: 'Need it?', text: 'A cheap price is a waste if you do not use the extra.' },
    { title: 'Cash and 5 sen', text: 'There is no 1 sen coin, so a cash total is rounded to the nearest 5 sen. Card and e-wallet payments are exact.' },
    { title: 'Count everything', text: 'Online, add the delivery fee before you compare.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Uncle Lim sells <b>4 mangoes for $10</b>. What is the price of one mango?', template: '${0}', blanks: [{ answer: 2.5 }],
      hint: 'Share $10 equally among 4 mangoes.', solution: ['10 ÷ 4 = 2.50.', 'One mango costs <b>$2.50</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Farah has <b>$50</b> in her mother\'s e-wallet. She pays <b>$12.30</b> for lunch and <b>$8.70</b> for a book. How much is left?', template: '${0}', blanks: [{ answer: 29 }],
      hint: 'Add the two payments. The sen make a whole dollars.', solution: ['12.30 + 8.70 = 21.00.', '50 − 21 = <b>$29</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'With which way to pay do you <b>buy now and pay the bank later</b>?', options: ['cash', 'debit card', 'credit card'], answer: 2,
      hint: 'A debit card takes money from your own bank account straight away.', solution: ['Cash and a debit card use money you already have.', 'With a <b>credit card</b>, you borrow from the bank and must pay it back on time.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which is cheaper <b>for each bottle</b>: <b>6 bottles for $9.00</b> or <b>4 bottles for $6.40</b>?', options: ['6 bottles for $9.00', '4 bottles for $6.40', 'They are the same.'], answer: 0,
      hint: 'Find the price of one bottle in each pack.', solution: ['9.00 ÷ 6 = $1.50. 6.40 ÷ 4 = $1.60.', '<b>6 bottles for $9.00</b> is cheaper for each bottle.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'When you pay by <b>cash</b>, the total is rounded to the <b>nearest 5 sen</b>. How much cash do you pay for a bill of <b>$7.43</b>? And for a bill of <b>$12.61</b>?', template: '$7.43 → ${0}<br>$12.61 → ${1}', blanks: [{ answer: 7.45 }, { answer: 12.6 }],
      hint: 'Is 43 sen nearer to 40 sen or 45 sen? Is 61 sen nearer to 60 sen or 65 sen?', solution: ['43 is nearer to 45, so you pay <b>$7.45</b>.', '61 is nearer to 60, so you pay <b>$12.60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Ravi buys <b>3 notebooks</b> at <b>$2.35</b> each. He pays with a <b>$10</b> note. How much change does he get?', template: '${0}', blanks: [{ answer: 2.95 }],
      hint: 'Find the cost of 3 notebooks first.', solution: ['3 × 2.35 = $7.05.', '10.00 − 7.05 = <b>$2.95</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A school bag costs <b>$70</b> at the shop. Online, it costs <b>$80</b> with <b>$15 off</b>, but delivery is <b>$6.50</b>. What is the online total? How much do you <b>save</b> by buying at the shop?', template: 'online: ${0}<br>save: ${1}', blanks: [{ answer: 71.5 }, { answer: 1.5 }],
      hint: 'Take away the discount. Then add the delivery fee.', solution: ['80 − 15 = 65, and 65 + 6.50 = <b>$71.50</b>.', '71.50 − 70 = 1.50. You save <b>$1.50</b> at the shop.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A stall says, "Buy 2 karipap, get 1 free!" One karipap costs <b>$1.20</b>. Puan Siti takes <b>9</b> karipap. How much does she pay?', template: '${0}', blanks: [{ answer: 7.2 }],
      hint: 'In every group of 3 karipap, she pays for 2.', solution: ['9 karipap make 3 groups of 3. She pays for 3 × 2 = 6 karipap.', '6 × 1.20 = <b>$7.20</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two friends each have a bill of <b>$2.42</b>. They pay cash. How much do they pay altogether if they pay <b>one by one</b>? How much if they pay the two bills <b>together</b> as one total?', template: 'one by one: ${0}<br>together: ${1}', blanks: [{ answer: 4.8 }, { answer: 4.85 }],
      hint: 'Round only when someone pays. $2.42 is rounded to $2.40.', solution: ['One by one: 2.40 + 2.40 = <b>$4.80</b>.', 'Together: 2.42 + 2.42 = 4.84, which is rounded to <b>$4.85</b>. A 5 sen surprise!'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> everyday classwork.<br>Prices are made up for practice.<br><b>Common mistakes:</b> comparing total prices when the packs are different sizes; forgetting delivery fees.<br><b>Tip:</b> at the supermarket, choose two sizes of the same item and find which is cheaper for each unit.',
};

// ---------- t31 · Money around the world ----------
const t31 = {
  id: 't31',
  title: 'Money Around the World',
  intro: 'Every country has its own money, called its <b>currency</b>. To travel or shop, we <b>exchange</b> dollars for it. The <b>rate</b> tells us how much we get. Real rates change every day, so this page uses easy <b>practice rates</b>.',
  skills: ['Know our neighbours\' money', 'Change dollars to other money', 'Change it back to compare'],
  explore: {
    setup: 'Arjun\'s family is driving across the border from Kuala Belait to Miri in Malaysia. At the money changer, the practice rate is <b>$1 = RM3</b>. Arjun has <b>$50</b> of his own savings. How many ringgit will he get?',
    steps: [
      { who: 'arjun', text: 'Each dollar becomes RM3. So I <b>multiply</b>: 50 × 3 = <b>RM150</b>. I am rich!' },
      { who: 'leo', mood: 'teach', text: 'The number is bigger, but the <b>value is the same</b>. RM150 is worth the same as $50.' },
      { who: 'arjun', mood: 'think', text: 'In Miri, a bowl of noodles costs RM9. Is that expensive?' },
      { who: 'leo', mood: 'teach', text: 'Change it back to dollars. Every RM3 is $1, so <b>divide</b> by 3.' },
      { who: 'arjun', text: '9 ÷ 3 = 3. The noodles cost <b>$3</b>. That is about the same as at home!' },
      { who: 'arjun', mood: 'happy', text: 'To get ringgit, I multiply. To go back to dollars, I divide. Now I can compare any price.' },
    ],
  },
  keys: [
    { title: 'Dollars to ringgit', text: '$1 = RM3: multiply by 3.' },
    { title: 'Ringgit to dollars', text: '$1 = RM3: divide by 3.' },
    { title: 'Bigger number?', text: 'A bigger number does not mean more value. Compare in the same currency.' },
    { title: 'Rates change', text: 'Real rates change every day. Check before you travel.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which currency is used in <b>Japan</b>?', options: ['baht', 'yen', 'rupiah', 'pound'], answer: 1,
      hint: 'Baht is from Thailand. Rupiah is from Indonesia.', solution: ['Thailand uses baht, Indonesia uses rupiah and the United Kingdom uses pounds.', 'Japan uses the <b>yen</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The practice rate is <b>$1 = RM3</b>. How many ringgit do you get for <b>$30</b>?', template: 'RM{0}', blanks: [{ answer: 90 }],
      hint: 'Each dollar gives RM3.', solution: ['30 × 3 = 90.', 'You get <b>RM90</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>S$1 = B$1</b>: one Singapore dollar is always worth one Brunei dollar, so you can use either in both countries. A book in Singapore costs <b>S$15</b>. How much is that in Brunei dollars?', template: 'B${0}', blanks: [{ answer: 15 }],
      hint: 'Every Singapore dollar is worth 1 Brunei dollar.', solution: ['15 × 1 = 15.', 'The book costs <b>B$15</b>. No changing needed!'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The practice rate is <b>$1 = 10 000 rupiah</b>. In Pontianak, a bowl of bakso costs <b>20 000 rupiah</b>. How much is that in dollars?', template: '${0}', blanks: [{ answer: 2 }],
      hint: 'How many groups of 10 000 are in 20 000?', solution: ['20 000 ÷ 10 000 = 2.', 'The bakso costs <b>$2</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Lina\'s aunt lives in Miri and drives to Brunei. The practice rate is <b>B$1 = RM3</b>. How many Brunei dollars does she get for <b>RM60</b>?', template: 'B${0}', blanks: [{ answer: 20 }],
      hint: 'She needs RM3 for each Brunei dollar.', solution: ['60 ÷ 3 = 20.', 'She gets <b>B$20</b>.'] },
    { id: 'f', level: 2, type: 'mcq', think: 'error', prompt: 'Suresh says, "RM50 is worth more than $20, because 50 is more than 20." The practice rate is <b>$1 = RM3</b>. Which is true?', options: ['RM50 is worth more.', '$20 is worth more.', 'They are worth the same.'], answer: 1,
      hint: 'Change $20 into ringgit first.', solution: ['20 × 3 = 60, so $20 is the same as RM60.', 'RM60 is more than RM50, so <b>$20 is worth more</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The same T-shirt costs <b>RM60</b> in Miri and <b>$24</b> in Kuala Belait. The practice rate is <b>$1 = RM3</b>. What is the Miri price in dollars? How much cheaper is it?', template: 'price: ${0}<br>cheaper by: ${1}', blanks: [{ answer: 20 }, { answer: 4 }],
      hint: 'Change ringgit to dollars by dividing by 3.', solution: ['60 ÷ 3 = <b>$20</b>.', '24 − 20 = <b>$4</b> cheaper.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Last month the practice rate was <b>$1 = RM3.00</b>. Today it is <b>$1 = RM3.20</b>. Puan Kamala changes <b>$200</b> today. How many <b>more</b> ringgit does she get than last month?', template: 'RM{0}', blanks: [{ answer: 40 }],
      hint: 'How much more does she get for each dollar?', solution: ['She gets 3.20 − 3.00 = RM0.20 (20 sen) more for each dollar.', '200 × 20 sen = 4 000 sen = <b>RM40</b> more. Check: 640 − 600 = 40 ✓.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Kiran changes <b>$100</b> into ringgit at <b>$1 = RM3</b>. He spends <b>RM210</b>. At home he changes the rest back at the <b>same rate</b>. How much does he get in dollars?', template: '${0}', blanks: [{ answer: 30 }],
      hint: 'How many ringgit did he have at first? How many are left?', solution: ['100 × 3 = RM300. 300 − 210 = RM90 left.', '90 ÷ 3 = <b>$30</b>. Another way: he spent 210 ÷ 3 = $70, and 100 − 70 = 30.'] },
  ],
  adult: '<b>Curriculum area:</b> Measurement. <b>Level:</b> classwork with some stretch.<br>The rates are rounded for easy practice and are <b>not</b> today\'s rates. Money changers also buy and sell at two different rates, so in real life you lose a little each time.<br><b>Common mistakes:</b> multiplying when you should divide; thinking a bigger number means more value.<br><b>Tip:</b> look up today\'s real rate together and find the price of your child\'s favourite snack in another currency.',
};

export default { t29, t30, t31 };
