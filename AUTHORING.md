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
