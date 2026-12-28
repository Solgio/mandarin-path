# Mandarin Path

Learn Mandarin Chinese from zero, in chapters that follow the HSK levels. It runs in the browser on phones, tablets and computers, can be installed, and works offline.

**Open the app: https://solgio.github.io/mandarin-path/**

## What it does

- **Theory and practice per chapter:** pronunciation, words, grammar, listening, speaking, writing (typing) and a checkpoint. 80% opens the next chapter.
- **Mixed exercises:** multiple choice, matching, sentence building, gap filling, dictation, typed pinyin, typed characters, speaking.
- **Stories:** each chapter has a short story made only of words taught so far. Tap a word for its pinyin and meaning, then answer a few questions.
- **Mistakes shape practice:** each error is saved with its cause (wrong tone, wrong sound, wrong order). It returns in the same session, in later chapters and in spaced review until it is answered correctly twice. Words you confuse become each other's wrong options.
- **Speaking check:** say a word or sentence and see which syllables were understood. Single syllables are checked for tone from the pitch of your voice.
- **Tone lab:** records a syllable and draws the pitch of your voice against the target tone, on the device.
- **Handwriting:** a separate section to write the words of each chapter with a finger, a pen or the mouse. Each stroke is checked for order, direction and shape: first tracing, then from memory. Words return when they are due.
- **Skip a level:** a test of 30 questions on a level you know already. With 80% its chapters, and those before it, count as passed.
- **“This looks wrong”:** mark an odd sentence or answer while you study. The Mistakes page lists all marks, ready to copy.
- **Progress page:** new words per week, reviews in the coming days, words and chapters per level, best mock test results, weakest areas.
- **Dictionary:** the words learned so far, searchable by characters, pinyin (with or without tones) or English. Each has example sentences and shows how well every skill is known.
- **Parts of a character:** new words and the dictionary show what a character is made of, for example 妈 from 女 (woman) and the sound of 马.
- **Listen without looking:** plays the words, sentences, conversations or stories of your chapters one after another, with or without English.
- **Mock HSK 1 to HSK 4 tests:** timed, with the same parts, number of questions and pass mark as the official sample papers in use since December 2026, writing sections included. In HSK 3 the free sentences at the end are replaced by putting words in order, which the app can mark; in HSK 4 you write freely and mark your own writing next to samples. All questions are original, and English descriptions stand in for the pictures. Each attempt draws different ones.
- **Character input without a Chinese keyboard:** type `wohenmang` and pick 我, 很, 忙.

Content so far: HSK 1 complete, with all 300 words of its word list in fourteen chapters, HSK 2 complete, with all 197 words in eleven chapters, HSK 3 complete, with all 499 words in 24 chapters, and HSK 4 complete, with all 997 words in 39 chapters. Every chapter has a story.

## Audio

Listening uses the Mandarin voice of the device, so quality varies. The Settings page explains how to add a voice on Android. The check of spoken words and sentences uses the browser's speech service, which usually sends the recording online.

## Progress

Progress is saved in the browser. Settings can save a backup, or sync devices through an unlisted gist in your own GitHub account. Sync is off until you add a token with the `gist` scope. The token stays in the browser and is never part of a backup. Devices merge: the newest answer to each exercise, the best score of each step, and all mistakes are kept.

## Development

Vite, React and TypeScript, with no backend.

```sh
npm install
npm run dev     # local server
npm run check   # types and tests
npm run build
```

Every push to `main` is checked and deployed to GitHub Pages.

| Folder | Contents |
| --- | --- |
| `src/content` | The course. One file per chapter |
| `src/engine` | Exercises, answer checking, memory and session building. No browser code |
| `src/lib` | Storage, speech and pitch detection |
| `src/ui` | Screens |

**To add a chapter**, write `src/content/ch89.ts` like the others, append it in `src/content/index.ts` and add its story to `src/content/stories4.ts`. Exercises are generated from it. The tests check that pinyin matches the HSK lists and that no sentence uses a word that has not been taught.

## Credits

Handwriting uses [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT). Its stroke data comes from [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) and is under the Arphic Public License, which is shipped with the app as `ARPHICPL.TXT`. The build includes only the characters of the course.

The explanations of characters come from the same project's dictionary, under the LGPL (see `src/content/character-parts.LICENSE`).

The HSK word lists and the character readings come from [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT, see `src/content/hsk1-list.LICENSE`). Its HSK 3 list was compared with three other copies of the official list, and 12 missing entries were added. Its HSK 4 list was compared in the same way, and 25 missing words were added.
