// Checks data/words.json before it is pushed. Run: node tools/check-data.js
// Exits with an error if anything would make a widget or the morning brief show the wrong thing.
const fs = require("fs");
const path = require("path");
const d = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "words.json"), "utf8"));
const errors = [];
const fail = msg => errors.push(msg);

// What older loaders (v3, v4) require before they accept the file.
if (!Array.isArray(d.words) || !d.words.length) fail("words is missing or empty");
if (!Array.isArray(d.pictures) || !d.pictures.length) fail("pictures is missing or empty");
if (typeof d.start !== "string") fail("start is missing");

// Words: [word, tones, meaning, category], category known.
(d.words || []).forEach((w, i) => {
  if (!Array.isArray(w) || w.length !== 4 || w.some(x => typeof x !== "string")) fail(`words[${i}] is not [word, tones, meaning, category]`);
  else if (!d.categories || !d.categories[w[3]]) fail(`words[${i}] ${w[0]} has unknown category ${w[3]}`);
});

// Weekly themes: must exist, start on a Sunday, 7 valid word indexes each.
if (!Array.isArray(d.weeks) || !d.weeks.length) fail("weeks (weekly themes) is missing");
if (typeof d.weekStart !== "string") fail("weekStart is missing");
else {
  const [y, m, day] = d.weekStart.split("-").map(Number);
  if (new Date(Date.UTC(y, m - 1, day)).getUTCDay() !== 0) fail("weekStart is not a Sunday");
}
(d.weeks || []).forEach((wk, k) => {
  if (!wk.theme) fail(`weeks[${k}] has no theme`);
  if (!Array.isArray(wk.days) || wk.days.length !== 7) fail(`weeks[${k}] ${wk.theme} does not have 7 days`);
  else wk.days.forEach(i => { if (!d.words[i]) fail(`weeks[${k}] ${wk.theme} points at missing word ${i}`); });
});

// Pictures: every set listed in pictureOrder is non-empty; the flat list matches the sets.
if (!Array.isArray(d.pictureOrder) || !d.pictureSets) fail("pictureOrder / pictureSets missing");
else {
  const flat = [];
  for (const kind of d.pictureOrder) {
    const list = d.pictureSets[kind];
    if (!Array.isArray(list) || !list.length) { fail(`picture set ${kind} is empty`); continue; }
    list.forEach((p, i) => {
      if (!Array.isArray(p) || !/^https:\/\//.test(p[0]) || !p[1]) fail(`pictureSets.${kind}[${i}] is not [https url, caption]`);
      flat.push(p[0]);
    });
  }
  const urls = d.pictures.map(p => p[0]);
  if (JSON.stringify(urls) !== JSON.stringify(flat)) fail("pictures (flat list for old copies) does not match pictureSets");
  // The loader caches each picture by the last 60 characters of its encoded URL; they must differ.
  const keys = flat.map(u => encodeURIComponent(u).slice(-60).replace(/[^A-Za-z0-9]/g, ""));
  if (new Set(keys).size !== keys.length) fail("two pictures would share the same cache file name");
}

if (errors.length) { console.error("words.json has problems:\n- " + errors.join("\n- ")); process.exit(1); }
console.log(`words.json OK: ${d.words.length} words, ${d.weeks.length} theme weeks, ${d.pictures.length} pictures`);
