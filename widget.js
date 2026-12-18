// Edo Word of the Day — main widget code for Scriptable.
// The loader ("Edo Word of the Day" in Scriptable) downloads this file and data/words.json
// from GitHub once a day, so a change pushed here reaches every phone within a day.
//
// module.exports(data, opts) returns a ListWidget.
//   data: the parsed data/words.json
//   opts: { family: "small" | "medium" | "large" | "extraLarge", theme: string, picture: Image | null, now: Date }
//
// Everyone sees the same single word each day. There is no skipping ahead: opts.offset,
// which older loaders (v3 and earlier) still pass after a tap on the widget, is ignored.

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

function dayOf(text) {
  const [y, m, d] = text.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / DAY;
}

// Days since data.start: drives the picture, and the word when there are no weekly themes.
function todayIndex(data, now) {
  return dayNumber(now) - startDay(data);
}

// Today's word and its label: one per day, the same for everyone.
// With weekly themes (data.weeks), weeks run Sunday to Saturday from data.weekStart and
// each week lists 7 word indexes, Sunday first. After the last week it starts again.
function today(data, now) {
  if (Array.isArray(data.weeks) && data.weeks.length && data.weekStart) {
    const d = dayNumber(now) - dayOf(data.weekStart);
    if (d >= 0) {
      const week = pick(data.weeks, Math.floor(d / 7));
      const i = week && week.days && week.days[d % 7];
      if (data.words[i]) return { w: data.words[i], label: week.theme };
    }
  }
  const w = pick(data.words, todayIndex(data, now));
  return { w, label: (data.categories || {})[w[3]] || "" };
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
  const { w, label: cat } = today(data, now);
  const pic = pictureOf(data, now);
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

  if (opts.family === "small") {
    const top = wd.addStack();
    text(top, "Edo word", 13, { color: SOFT });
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
    text(wd, cat, 12, { color: SOFT, min: 0.7 });
    return wd;
  }

  const img = opts.picture;

  if (opts.family === "medium") {
    // Word on the left edge, picture on the right edge, filling the whole widget.
    wd.setPadding(14, 16, 14, 14);
    const row = wd.addStack();
    row.layoutHorizontally();
    row.topAlignContent();
    const left = row.addStack();
    left.layoutVertically();
    text(left, "Edo · " + cat, 13, { color: SOFT, min: 0.7 });
    left.addSpacer(6);
    text(left, w[0], 30, { bold: true, min: 0.55 });
    left.addSpacer(2);
    if (w[1]) text(left, w[1], 15, { color: SOFT, min: 0.7 });
    left.addSpacer(6);
    text(left, short, 16, { lines: 2, min: 0.8 });
    left.addSpacer();
    row.addSpacer(); // pushes the word to the left edge and the picture to the right edge
    if (img) {
      const right = row.addStack();
      right.layoutVertically();
      const im = right.addImage(img);
      im.imageSize = new Size(146, 106);
      im.cornerRadius = 14;
      im.applyFillingContentMode();
      right.addSpacer(4);
      text(right, pic[1], 11, { color: SOFT, min: 0.7 });
    }
    return wd;
  }

  // large and extra large
  text(wd, "Edo word of the day · " + cat, 13, { color: SOFT, min: 0.7 });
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
    text(wd, pic[1], 12, { color: SOFT, min: 0.7 });
  }
  wd.addSpacer();
  text(wd, "ẹ as in bet · ọ as in law · kh as in loch · ´ high, ` low tone", 11, { color: SOFT, min: 0.7 });
  return wd;
};

// Today's picture. With picture sets, the kind rotates every day (City, Artifact, History, Culture)
// and each kind steps through its own pictures. Returns [url, "Kind · caption"].
function pictureOf(data, now) {
  const n = todayIndex(data, now);
  const order = data.pictureOrder, sets = data.pictureSets;
  if (Array.isArray(order) && order.length && sets) {
    const kind = pick(order, n);
    const list = sets[kind];
    if (Array.isArray(list) && list.length) {
      const p = pick(list, Math.floor(n / order.length));
      return [p[0], kind + " · " + p[1]];
    }
  }
  return pick(data.pictures, n);
}

module.exports.pictureFor = function (data, now) {
  return pictureOf(data, now || new Date());
};
