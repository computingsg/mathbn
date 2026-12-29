# Brunei usage and Malay translation

## English
- **Money:** Brunei dollars, written `$12.50`, and `sen` for the small coins. One Brunei dollar has the same value as one
  Singapore dollar. Use `B$`, `S$` and `RM` only when a question compares currencies. Say "practice rate" for a made-up rate.
- **School:** Year 1 to Year 6, then Year 7. British spelling, metric units.
- **People:** Malay, Chinese, Indian and indigenous names (Dusun, Murut, Iban, Kedayan and others). The four friends are
  Aisyah, Wei Ming, Arjun and Lina, who lives in Temburong. Katan the proboscis monkey is the teacher's voice.
- **Places:** Kampong Ayer, Bandar Seri Begawan, Muara, Tutong, Kuala Belait, Seria, Temburong. The spelling is *kampong*.
  Addresses use a house number and a simpang. Homes are houses, not blocks of flats. There are no trains.
- **Food:** nasi katok, ambuyat, kuih malaya, kelupis, penyaram, cendol. Keep food halal in shared scenes.
- **Events:** National Day (23 February), Hari Raya, Chinese New Year, Deepavali. No jokes about faith or the royal family.
- Local life should be what the question is *about*, not only a name on top.

## Malay
Translations live in `i18n/ms/<year>-<unit>.json`, with the keys printed by `node tools/i18n/extract.mjs <unit file>`.
Year 4 files start with `p4-`. After a change:
```
node tools/i18n/build.mjs --check i18n/ms/p1-unit1.json   # markup, numbers and missing keys in one file
node tools/i18n/build.mjs                                  # writes js/i18n/ms/topics/<topic id>.json
```
Each built entry carries a hash of its English, so a changed English line shows in English until it is translated and
built again. **The build stamps whatever Malay is in the file**, so when you edit an English line, edit its Malay line too.

- Words inside diagrams: `i18n/ms/art.json`. A key can be `"topicId|label"` when a label needs a different word on one page.
- Year, part, unit and topic titles: `i18n/ms/catalog.json`. Buttons and headings: `js/i18n.js`. Picture descriptions:
  `altMs` in `js/content/pictures.js`.
- Keep exactly: `{0}`, `{f:0,1}`, `[[f:3/4]]`, HTML tags, numbers, money, names and units.
- Standard Malay, warm and simple. Call the pupil *kamu*. Write *Kampong Ayer* but *kampung* for an ordinary village.
- Terms: nilai tempat, hasil tambah, beza, hasil darab, baki, pecahan, perpuluhan, peratus, faktor, gandaan, perimeter,
  luas, isi padu, purata, model bar, carta palang, piktograf, carta pai, garis simetri, membuat andaian, prinsip sarang merpati.
