# Edo Word of the Day

A daily Edo (Ẹ̀dó) word on your iPhone Home Screen, with a picture from the history of the Benin Kingdom. Built as a [Scriptable](https://scriptable.app) widget, so it runs on iOS 14 and later.

## Install (once)

1. Install **Scriptable** (free) from the App Store.
2. Open `loader/Edo Word of the Day.js`, copy all of it, and paste it into a new script in Scriptable named **Edo Word of the Day**.
3. Add a Scriptable widget to your Home Screen (small, medium or large), tap **Edit Widget**, and choose **Edo Word of the Day** as the script.

You never need to reinstall: the loader downloads the latest word list and widget code from this repository once a day.

## Use it

- **New word every day** at midnight. Everyone sees the same word on the same day.
- **Tap the widget** to see the next word. It goes back to today's word at midnight.
- **Change the color:** Edit Widget > Parameter, then type `red`, `dark`, `bronze`, `blue`, `green`, or a hex color such as `#123A5C`.

## How it works

| File | What it is |
| --- | --- |
| `loader/Edo Word of the Day.js` | The small script people install. Downloads the two files below at most once a day, tests new code before using it, and keeps the last working copy for when there is no internet. |
| `widget.js` | The widget's design. Change it here and every phone picks it up within a day. |
| `data/words.json` | The words and pictures. Today's word is `words[(days since start) mod count]`. |

To add words, append them to `words` in `data/words.json` (`[word, tones, meaning, category]`). Appending keeps everyone's past days the same; inserting in the middle shifts later days.

## Sources

- Words and tone transcriptions: Rebecca N. Agheyisi, *An Ẹdo-English Dictionary* (1986), digital edition by the Centre for Edo Studies.
- "Ù rú èsé" (thank you): Alex G. Igbineweka, *Teach Yourself Edo Language*.
- Pictures: public domain and CC0 images on Wikimedia Commons (Metropolitan Museum of Art open access photos, and Olfert Dapper's 1668 engraving of Benin City).

Corrections from Edo speakers are welcome: open an issue or a pull request.
