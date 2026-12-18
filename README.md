# Edo Word of the Day

Learn one Edo (Ẹ̀dó) word every day, right on your iPhone Home Screen, with a daily picture of Benin: the city, its artifacts, its history and its culture.

**Works on any iPhone with iOS 14 or later. Free. Takes about 3 minutes.**

---

## Set it up (one time)

### 1. Get the free Scriptable app
Download **Scriptable** from the App Store: https://apps.apple.com/app/scriptable/id1405459188

### 2. Copy the widget code
Open this link on your iPhone in **Safari**:

👉 **https://raw.githubusercontent.com/Aghatise-owen/edo-word-of-the-day/main/loader/Edo%20Word%20of%20the%20Day.js**

You'll see a page of code. Touch and hold the text, tap **Select All**, then tap **Copy**.

### 3. Paste it into Scriptable
1. Open **Scriptable** and tap **+** (top right).
2. Tap the empty page and **Paste**.
3. Tap the title at the top and rename the script to exactly: **Edo Word of the Day**
4. Tap **▶︎** (bottom right). After a moment you'll see today's Edo word. That means it works!
5. Tap **Done**.

### 4. Add it to your Home Screen
1. Go to your Home Screen. **Touch and hold** an empty spot until the apps wiggle.
2. Tap **+** (top left), search **Scriptable**, swipe to the **medium** size, and tap **Add Widget**.
3. The new widget is blank. **Touch and hold it** (don't tap) and choose **Edit Widget**.
4. **Script** → choose **Edo Word of the Day**.
5. Tap outside the box. Done!

You only do this once. New words, pictures and design updates arrive by themselves.

---

## Using it

- **One new word every day** at midnight. Everyone gets the same word on the same day.
- **A new theme every Sunday**, like Greetings, Family, Numbers or Palace titles. All 7 words that week fit the theme, shown at the top of the widget.
- iPhone decides exactly when widgets redraw, so the new word can take a little while after midnight to appear. To see it right away, open Scriptable and tap **▶︎** on **Edo Word of the Day**.
- **Sizes:** small, medium (recommended) and large all work. Add more than one if you like.

## Change the color

The default is **coral-bead red**, the red of the Benin royal court. To pick another:

1. Touch and hold the widget and choose **Edit Widget**.
2. Tap **Parameter** and type one of these:

| Type this | Color |
| --- | --- |
| *(leave empty)* or `red` | coral-bead red (default) |
| `bronze` | Benin bronze |
| `dark` | near black |
| `blue` | deep blue |
| `green` | deep green |
| `#123A5C` | any color code you like |

3. Tap outside the box. The widget redraws with the new color.

## Something not working?

- **"Connect to the internet once to load your Edo word."** Turn on Wi-Fi or data and tap **▶︎** in Scriptable once.
- **The widget says "Select script".** Touch and hold it, choose **Edit Widget**, and pick **Edo Word of the Day** as the Script.
- **Still showing yesterday's word.** Open Scriptable and tap **▶︎** on **Edo Word of the Day**. If the Home Screen still hasn't changed, touch and hold the widget, choose **Edit Widget**, and pick the script again.

---

## How it works (for the curious)

| File | What it is |
| --- | --- |
| `loader/Edo Word of the Day.js` | The small script people install. Once a day it downloads the two files below, tests new code before using it, and keeps the last working copy for when there is no internet. |
| `widget.js` | The widget's design. A change here reaches every phone within a day. |
| `data/words.json` | The words, the weekly themes and the pictures. Weeks run Sunday to Saturday from `weekStart`; `weeks[k].days` lists that week's 7 words (indexes into `words`, Sunday first). After the last week the themes start again. Everyone sees the same word on the same day. |

To add a theme: append its words to `words` (`[word, tones, meaning, category]`), then append `{"theme": "...", "days": [7 indexes]}` to `weeks`. Always add at the end, so past and current weeks stay the same.

Before pushing a change to `data/words.json`, run `node tools/check-data.js`. It checks that the themes, words and pictures fit together the way the widget and older installs expect.

## Sources

- Words and tone transcriptions: Rebecca N. Agheyisi, *An Ẹdo-English Dictionary* (1986), digital edition by the Centre for Edo Studies.
- "Ù rú èsé" (thank you): Alex G. Igbineweka, *Teach Yourself Edo Language*.
- Pictures (Wikimedia Commons). They rotate daily: City, Artifact, History, Culture.
  - Artifacts: Metropolitan Museum of Art open access (public domain / CC0).
  - History, public domain: Jacob van Meurs, *View of the city of Benin* (1668); *Marcia del re di Benin* (1765, BEIC); *Houses in Benin* (Jakob van der Schley, 1700s); Cyril Punch, ancestral shrine of the royal palace (1891).
  - Coral beads: Alvy Bih, *Queen Mother of Benin Kingdom* (CC BY 4.0); cliff1066, Edo ivory figure (CC BY 2.0); bronze head with coral-bead headdress (Internet Archive Book Images, no known restrictions).
  - City and Culture, all CC BY-SA 4.0: BMCommunications (King's Square warrior statue; Oba at court statue), Kelechukwu Ajoku (the Oba's palace), MediaMOF (gate to the Oba's palace; palace archway), TheOreva (Benin City street), DipoTayo (statue of Aruan of Udo), Faithfulness Opadeji (Benin–Lagos road), GodwinPaya (drummer statue), Ighophua (kola nuts), Busbusmedia (bridal attire and okuku; bride in coral beads), Chidex02 (men's coral beads), Ngozi scholar Okafor (attire of the Oba's wives), Frankincense Diala (coral bead regalia), Kaizenify (Edo wedding attire), Sasu Photography Studio (bride with coral fan).

Edo speakers: corrections are welcome. Open an issue or a pull request.
