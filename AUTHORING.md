# Authoring guide

## A page
Each unit file in `js/content/` exports its pages by id (Year 4 at the top level, other years in `p1/` to `p6/`). The
eight local lessons are in `brunei.js`. Each year's `catalog.js` lists the pages in order.
```js
{
  id: 'p2t04', title: '…', intro: '…', skills: ['…', '…', '…'],
  explore: { setup: '…', art: () => svg(…), steps: [{ who: 'leo', mood: 'teach', text: '…' }, …] },   // 4 to 7 steps
  keys: [{ title, text }],      // about 4 ideas to remember
  practice: [ … ],              // 6 to 9 questions, from level 1 to level 3
  adult: '<b>Curriculum area:</b> … <b>Level:</b> …',
}
```
`who` is `leo` (Katan), `aisyah`, `weiming`, `arjun` or `chloe` (Lina). The keys are older than the names; keep them.

## Questions
- `mcq`: `options` and `answer: 2`, or `answer: [0, 2]` when several are right.
- `compare`: `pairs: [[left, right, '<' | '=' | '>']]`.
- `blanks`: a `template` with `{0}` boxes, `{f:0,1}` fractions or `{m:0,1,2}` mixed numbers, and `blanks: [{ answer }]`.
- Every question has `id`, `level`, `prompt`, `hint` and `solution`. One clear answer each; wrong options are likely mistakes.
- Text can use `[[f:7/4]]`, `[[m:1 3/4]]` and `[[r:0.1(6)]]` for fractions, mixed numbers and recurring decimals.

Work out every answer again in `tools/verify/` without copying the stored one, then run `node tests.mjs`.

## The look
Soft watercolor scenes with teal and gold woven edges. Headings are Young Serif and text is Figtree, both in `fonts/`.
- The weave is the CSS variable `--weave` in `css/style.css`. Use it as a thin edge, not as a background for text.
- Titles sit on a paper panel that overlaps the painting. The home page is Kampong Ayer, with one stilt house per year.
- Diagrams use the same colours: ink `#1f3436`, teal `#0b5c5a`, clay `#b04a28`, plum `#744669`, blue `#2b6a94`, ochre `#8f5f12`.
- Keep it different from the other country sites: no batik, no block-print, no poster lettering.

## Pictures
All pictures are listed in `js/content/pictures.js`, 1200 × 675 WebP, with a description in English and Malay. A page uses
its unit's picture unless `TOPIC` gives it one. They were made with this prompt opening:

> Soft watercolor painting on textured white paper, loose washes, visible grain, gentle ink line; deep teal, sage green,
> warm sand, touches of gold. Brunei. … No flags, no text, no numbers, no letters.

Aisyah wears a coral-pink tudung, Wei Ming a blue T-shirt, Arjun has curly hair, and Lina has a black ponytail and an
orange-red T-shirt. Check hands, counts and clothes that suit the heat. Browsers keep pictures for hours, so give a
replacement a new file name.

## Marking and saved progress
- `js/marking.js` decides what is wrong with an answer and holds every feedback sentence (`SAY`). `js/units.js` holds the units in English and BM. `js/store.js` holds what counts as solved alone, solved with help, or solution opened. `js/engine.js` only draws the question. The BM for all of them is in `js/i18n.js`.
- The unit is read from the text beside the box, in both languages: `{0} cm`, `${0}`, `{0} jam`. A bare number or that unit is accepted; any other unit is not. If the unit is not printed beside the box, set `unit: 'min'` on the blank. `node tools/i18n/test.mjs` checks that both languages ask for the same unit.
- A screen reader hears the question number, the blank's `label` (or the words before the box) and the unit.
- Only a wrong value uses up a try. An equal but unsimplified fraction, another unit, a zero denominator or an unreadable answer gets its own message.
- After changing `engine.js`, `store.js` or `i18n.js`, change the `?v=` date in every import that has one and in `index.html`. Otherwise returning visitors may get a mix of old and new files.
- **After adding, moving or renaming a topic, a question id or a topic picture:** run `node tools/summary.mjs`. The site first loads only `js/content/summary.js` (topic ids, question ids, pictures) and fetches a topic's own unit file when a pupil opens it (`js/content/load.js`). `tests.mjs` fails while the summary is out of date. The local words are built the same way, one file per topic, in `js/i18n/ms/topics/`.

## Section links and graph tables

- **Section links** (`js/lesson.js`): every lesson page has buttons for the example, the key idea and the current question. They stay in view while the page scrolls, and move the keyboard focus as well as the page. "Current" is the question last touched, or the first one still open.
- **Graph tables** (`js/datatable.js`): `bars`, `pie` and the line graph put their values in `data-graph` on the drawing (`js/graphdata.js`), and the page adds "Read this graph as a table" under it. The names come off the drawing, so the table follows the language. A bar that ends between two lines is described ("halfway between 40 and 50"), a missing one is "?", and charts with a wrong or missing scale get no table, because a table would give the point away. The table holds only what a pupil can read off the graph, never a worked-out answer such as a crossing point or a total.
- A Malay entry that contains a chart holds its own copy of the drawing. After changing a chart, copy the new `data-graph` into that entry too, then run `node tools/i18n/build.mjs`.
- Check new pages at 320 px wide, in both languages.
