// Edo Word of the Day — loader v4. Install this once in Scriptable; you never need to reinstall it.
// Once a day it downloads the latest widget code and word list from GitHub,
// keeps the last copy that worked, and draws the widget with it.
//
// Widget settings (touch and hold the widget > Edit Widget > Parameter):
//   red (default), dark, bronze, blue, green, or a color like #123A5C
// One new word every day at midnight, the same word for everyone.
// Tap ▶︎ in Scriptable to download the latest version from GitHub right away.

const SOURCE = "https://raw.githubusercontent.com/Aghatise-owen/edo-word-of-the-day/main/";

const fm = FileManager.local();
const dir = fm.joinPath(fm.documentsDirectory(), "edo-word-of-the-day");
if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
const file = name => fm.joinPath(dir, name);
const todayKey = new Date().toDateString();
// Run by hand in the app (not by the widget): always fetch the newest files.
const FORCE = !config.runsInWidget;

function readJSON(name, fallback) {
  const p = file(name);
  if (!fm.fileExists(p)) return fallback;
  try {
    const value = JSON.parse(fm.readString(p));
    return value == null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

// Download a file at most once a day; keep the old copy if the new one fails its check.
async function refresh(remote, local, check) {
  const stamp = readJSON("checked.json", {}) || {};
  if (!FORCE && stamp[local] === todayKey && fm.fileExists(file(local))) return;
  try {
    const req = new Request(SOURCE + remote + "?day=" + encodeURIComponent(todayKey));
    req.timeoutInterval = 15;
    const body = await req.loadString();
    if (req.response && req.response.statusCode === 200 && (await check(body))) {
      fm.writeString(file(local), body);
      stamp[local] = todayKey;
      fm.writeString(file("checked.json"), JSON.stringify(stamp));
    }
  } catch (e) {
    // offline or GitHub unreachable: keep using the saved copy
  }
}

await refresh("data/words.json", "words.json", async body => {
  const d = JSON.parse(body);
  return Array.isArray(d.words) && d.words.length > 0 && Array.isArray(d.pictures) && typeof d.start === "string";
});

await refresh("widget.js", "widget.js", async body => {
  // try the new code in a test file before trusting it
  fm.writeString(file("widget-test.js"), body);
  const m = importModule(file("widget-test.js"));
  return typeof m === "function";
});

const data = readJSON("words.json", null);
let widget;
if (!data || !fm.fileExists(file("widget.js"))) {
  widget = new ListWidget();
  widget.backgroundColor = new Color("#8E1426");
  const t = widget.addText("Connect to the internet once to load your Edo word.");
  t.textColor = new Color("#FBF1E6");
  t.font = Font.mediumRoundedSystemFont(14);
} else {
  const build = importModule(file("widget.js"));
  const family = config.widgetFamily || "medium";
  let picture = null;
  if (family !== "small" && build.pictureFor) {
    const pic = build.pictureFor(data, new Date());
    const name = "pic-" + encodeURIComponent(pic[0]).slice(-60).replace(/[^A-Za-z0-9]/g, "") + ".jpg";
    if (fm.fileExists(file(name))) picture = fm.readImage(file(name));
    else {
      try {
        const req = new Request(pic[0]);
        req.headers = { "User-Agent": "EdoWordOfTheDay/1.0 (Scriptable widget)" };
        picture = await req.loadImage();
        fm.writeImage(file(name), picture);
      } catch (e) { picture = null; }
    }
  }
  widget = await build(data, { family, theme: args && args.widgetParameter, picture, now: new Date() });
}

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  await widget.presentMedium();
}
Script.complete();
