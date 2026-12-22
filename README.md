# BN Maths Thinkers · Year 1 to Year 6

Free, interactive maths-thinking practice for pupils in Brunei Darussalam, Year 1 to Year 6. The site opens in English,
the language of maths lessons in Brunei, with a **Bahasa Melayu** switch on every page, including the words inside the
diagrams.

- 🔍 **Let's Explore** (Jom Teroka): worked examples revealed one step at a time
- 💡 **Remember** (Ingat): the key ideas in a few sentences
- ✏️ **Practise** (Latihan): questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser

Pupils meet Katan the proboscis monkey and four friends: Aisyah, Wei Ming, Arjun and Lina, who lives in Temburong.
Eight "Around Brunei" lessons make local life the maths itself: ten seats on a water taxi, dollar packets of nasi katok,
the symmetry of woven cloth, a morning at the tamu, the bridge to Temburong, high and low tide in Kampong Ayer, and two
dollars with one value.

## Please check first
- **The Malay text was translated by machine.** A Brunei teacher should read it before it is used in class.
- **The year of each page is our best judgement.** We could not find a year-by-year syllabus online. The page-by-page map
  is in [docs/BRUNEI-ALIGNMENT.md](docs/BRUNEI-ALIGNMENT.md).

## Contents

| Year | Route | Pages | Questions |
|---|---|---|---|
| Year 1 | `#/p1` | 41 | 339 |
| Year 2 | `#/p2` | 35 | 311 |
| Year 3 | `#/p3` | 36 | 319 |
| Year 4 | `#/p4` | 39 | 344 |
| Year 5 | `#/p5` | 38 | 333 |
| Year 6 | `#/p6` | 32 | 286 |

## Develop
A plain static site with no build step, apart from the Malay content files.
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every stored answer against the site's own checker
node tools/i18n/build.mjs  # rebuilds the Malay content after a change
node tools/i18n/test.mjs   # checks the Malay layer
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # works out every answer again
```
[AUTHORING.md](AUTHORING.md) explains how a page is built and how the site should look.
[LOCALISE.md](LOCALISE.md) covers Brunei usage and the Malay translation.

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG, by way of
[its Malaysian edition](https://github.com/computingsg/mathmy). Questions and stories are original. Each year's topic
sequence is modelled on the contents list of a maths-thinking workbook; no text or images from those books are
reproduced. The watercolors are AI-generated with Canva. Katan and the maths diagrams are hand-coded SVG. The woven
borders are new designs inspired by Brunei weaving, not copies of traditional motifs. Fonts: Young Serif and Figtree
(SIL Open Font License).

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG.
