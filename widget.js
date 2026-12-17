// Edo Word of the Day — main widget code for Scriptable.
// The loader ("Edo Word of the Day" in Scriptable) downloads this file and data/words.json
// from GitHub once a day, so a change pushed here reaches every phone within a day.
//
// module.exports(data, opts) returns a ListWidget.
//   data: the parsed data/words.json
//   opts: { family: "small" | "medium" | "large" | "extraLarge", theme: string, offset: number, picture: Image | null, now: Date }

const THEMES = {
  red:   { bg: ["#8E1426", "#4A0A14"], ink: "#FBF1E6" },
  dark:  { bg: ["#1C1612", "#1C1612"], ink: "#F4E9DA" },
  bronze:{ bg: ["#5A3A12", "#2E1E0A"], ink: "#FBEBD2" },
  blue:  { bg: ["#123A5C", "#0B2236"], ink: "#EAF2FA" },
  green: { bg: ["#1E4D2B", "#0F2A17"], ink: "#EAF6EC" },
};

const DAY = 86400000;

function dayNumber(d) {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY;
}

function startDay(data) {
  const [y, m, d] = data.start.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / DAY;
}

function pick(list, n) {
  return list[((n % list.length) + list.length) % list.length];
}

// The word for a date, plus any skips the person made today.
function todayIndex(data, now, offset) {
  return dayNumber(now) - startDay(data) + (offset || 0);
}

function themeOf(name) {
  const key = String(name || "").trim().toLowerCase();
  if (THEMES[key]) return THEMES[key];
  if (/^#?[0-9a-f]{6}$/.test(key)) {
    const hex = key.startsWith("#") ? key : "#" + key;
    return { bg: [hex, hex], ink: "#FFFFFF" };
  }
  return THEMES.red;
}

module.exports = async function build(data, opts) {
  const now = opts.now || new Date();
  const n = todayIndex(data, now, opts.offset);
  const w = pick(data.words, n);
  const pic = pick(data.pictures, n);
  const cat = data.categories[w[3]] || "";
  const short = w[2].split(";")[0];
  const th = themeOf(opts.theme);

  const INK = new Color(th.ink);
  const SOFT = new Color(th.ink, 0.72);
  const BEAD = new Color("#FF8F6B");

  const text = (stack, s, size, o = {}) => {
    const t = stack.addText(s);
    t.font = o.bold ? Font.boldRoundedSystemFont(size) : Font.regularRoundedSystemFont(size);
    t.textColor = o.color || INK;
    t.lineLimit = o.lines || 1;
    if (o.min) t.minimumScaleFactor = o.min;
    return t;
  };

  const wd = new ListWidget();
  wd.backgroundColor = Color.dynamic(new Color(th.bg[0]), new Color(th.bg[1]));
  wd.setPadding(16, 16, 16, 16);
  wd.refreshAfterDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 1);

  const skipped = opts.offset ? " · +" + opts.offset : "";

  if (opts.family === "small") {
    const top = wd.addStack();
    text(top, "Edo word" + skipped, 13, { color: SOFT });
    top.addSpacer();
    const dot = top.addText("●");
    dot.font = Font.systemFont(9);
    dot.textColor = BEAD;
    wd.addSpacer(8);
    text(wd, w[0], 22, { bold: true, min: 0.6 });
    wd.addSpacer(2);
    if (w[1]) text(wd, w[1], 13, { color: SOFT, min: 0.7 });
    wd.addSpacer(6);
    text(wd, short, 15, { lines: 2, min: 0.8 });
    wd.addSpacer();
    text(wd, cat, 12, { color: SOFT });
    return wd;
  }

  const img = opts.picture;

  if (opts.family === "medium") {
    const row = wd.addStack();
    row.layoutHorizontally();
    const left = row.addStack();
    left.layoutVertically();
    text(left, "Edo · " + cat + skipped, 13, { color: SOFT });
    left.addSpacer(4);
    text(left, w[0], 28, { bold: true, min: 0.6 });
    if (w[1]) text(left, w[1], 15, { color: SOFT, min: 0.7 });
    left.addSpacer(4);
    text(left, short, 15, { lines: 2, min: 0.8 });
    left.addSpacer();
    if (img) {
      row.addSpacer(12);
      const right = row.addStack();
      right.layoutVertically();
      text(right, pic[1], 12, { color: SOFT, min: 0.7 });
      right.addSpacer(4);
      const im = right.addImage(img);
      im.imageSize = new Size(124, 96);
      im.cornerRadius = 12;
      im.applyFillingContentMode();
    }
    row.addSpacer(); // keep the content against the left edge instead of centered
    return wd;
  }

  // large and extra large
  text(wd, "Edo word of the day · " + cat + skipped, 13, { color: SOFT });
  wd.addSpacer(8);
  text(wd, w[0], 34, { bold: true, min: 0.6 });
  if (w[1]) text(wd, "Say it: " + w[1], 17, { color: SOFT });
  wd.addSpacer(4);
  text(wd, w[2], 15, { lines: 3, min: 0.8 });
  wd.addSpacer(12);
  if (img) {
    const im = wd.addImage(img);
    im.imageSize = new Size(310, 150);
    im.cornerRadius = 14;
    im.applyFillingContentMode();
    wd.addSpacer(4);
    text(wd, pic[1] + " · Benin Kingdom", 12, { color: SOFT });
  }
  wd.addSpacer();
  text(wd, "ẹ as in bet · ọ as in law · kh as in loch · ´ high, ` low tone", 11, { color: SOFT, min: 0.7 });
  return wd;
};

module.exports.pictureFor = function (data, now, offset) {
  return pick(data.pictures, todayIndex(data, now || new Date(), offset));
};
