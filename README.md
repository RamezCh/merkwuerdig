# Merkwürdig

*merkwürdig* means strange, but it is made of *merken* (to remember) and *würdig* (worthy).

Learn German words with a picture, a sentence of your own, and the sound in your mouth. Free, no account, no key.

**Use it online:** <https://ramezch.github.io/merkwuerdig/>

## Run it

Clone or download this repository and open `index.html` in Chrome or Edge. There is nothing to install or build.
The online version can be installed as an app on a phone or computer and then opens without a connection. Adding words needs an internet connection; everything you have added works offline, apart from recordings.

## Keep your words in your own folder

In Chrome or Edge on Windows, Mac and Linux, choose **Settings → Your own folder**. After every change the app writes two files there: `merkwuerdig.json` with everything (cards, pictures, notes, progress) and `merkwuerdig-words.csv`, a table for Excel or Anki. When the app starts, it also reads what is in the folder. Choose a folder that OneDrive, Dropbox or iCloud syncs and you have the same words on several computers. For a card that exists twice the newer text and the newer progress win. A file that cannot be read is never overwritten.

## What it does

The home page (tap the name at the top) explains everything, including how to install the app and use your own AI. The app itself has four places:

- **Today:** your review and a search box.
- **Find words:** by level and topic, by place, or from your own text.
- **Practise:** review, grammar, idioms, listening challenge, pronunciation, word lab.
- **My words:** all your cards.

In detail:

- **Look up a word:** type a German or English word and the card fills itself: article, forms, IPA, a human recording, meanings, examples, idioms and, where there is one, a photo. Blue is *der*, red is *die*, green is *das*.
- **20,000 words:** the 20,000 most common German words with article, plural, meaning and sound, plus 247 words for living in Germany, Austria and Switzerland. Pick a level from A1 to C2, then tap the picture of a topic such as food, work or animals. Then sort twenty at a time: tap the ones you don’t know, and only those become cards.
- **Levels:** choose A1 to C2 yourself or let a short test find your level. When you have learned enough, twelve words and eight grammar questions decide whether you level up. This is not an official exam.
- **Grammar:** 36 short lessons from A1 to C2, from der/die/das to irony. Each shows the idea with coloured blocks, says how it should feel, and ends with six questions that explain every answer. Lessons you have done come back in the mixed practice. Every lesson can be read in English or German. They were written for this app and have not been checked by a teacher.
- **Idioms:** guess a Redewendung from a picture of its words, then see what people mean.
- **Only German, if you like:** switch the whole app to German in Settings, with menus, meanings and lessons.
- **Pictures from an image AI:** every card has a ready-made request for ChatGPT, Gemini or another image AI. Paste the finished picture straight onto the card.
- **Explained in English, German or both:** choose on your first visit or in Settings. German meanings come from the German Wiktionary, read live, or from a plain German sentence. English fills in where there is none.
- **Pronunciation:** every German sound on its own, with a recording, the mouth from the side and the front, and tips. Record yourself and the app measures the sound: for vowels it shows where your tongue and lips probably were and what to change, for hissing sounds how dark or sharp they are and whether your voice was on. 165 word pairs that differ in one sound (Kirche and Kirsche) train your ear and your mouth.
- **By place:** a phrasebook you can learn from. Twelve places (getting by, small talk, supermarket, out and about, offices and your flat, presentations, university and school, work, tech, doctor, working in medicine, gym), each with words, ready-made sentences and Redewendungen. Tap a line to hear it, add it to learn it. The search box finds these sentences too, in German or English. Eight sets of first words are there for beginners.
- **Say it:** side and front view of the mouth for every sound, and the whole word in motion. Record yourself and compare; the recording never leaves your browser.
- **Redewendungen:** a drawing of what the words literally say next to what they mean, with your own pictures and a plain version.
- **Phrases:** 30 to start with, each with plain German, tone and an example. Paste a list to add your own.
- **From your own text:** open a subtitle file or paste lines, copy the ready-made request into Claude, ChatGPT or another assistant, and paste its answer back. The app finds the cards, shows a preview, checks single words against Wiktionary and draws the pictures the AI describes. No key needed.
- **Word lab:** drag beginnings and endings onto words and watch the result. Missions, free play and a table of what you have discovered. Unknown mixes can be checked in Wiktionary. Plus two drag games: where a prefix goes in a sentence, and der/die/das.
- **Tap to look up:** tap any word in a phrase, example or definition to see what it means and turn it into a card, with that sentence as its first example.
- **Review:** spaced repetition. A new card is shown first, then asked: meaning, gaps, articles, word order, typing, listening. You meet 10 new cards a day (change it in Settings). One wrong letter gets a second try. A word you know returns after 1, 3, 7, 16, 35 and 90 days. A miss returns tomorrow and drops two steps. Cards you miss three times ask you for a memory trick and appear under **Difficult**.
- **Links out:** hear a word in real videos on [YouGlish](https://youglish.com), or open a sentence in Google Translate. Nothing is sent until you click.
- **Share to the app:** on Android, once installed, share text from any app to Merkwürdig and tap its words.
- **Check my grammar:** checks your sentence or a card's examples with [LanguageTool](https://languagetool.org). The text is sent there only when you press the button.
- **Your own AI, optional:** copy a prompt into any assistant and paste the answer back. AI text is marked.

## Your data

Cards are stored in your browser only. Use **Save a file** in Settings now and then: clearing browser data deletes them. Every device and browser keeps its own cards. To bring two together, save a backup on one (or use **Send to another device** on a phone) and choose **Open a file** in Settings on the other. For a card that exists on both, the newer text and the newer review progress win. Deleted cards are not tracked, so a card you deleted comes back if it is in the file.

## Sources

Levels are an estimate from how common a word is, not an official list. Topics were sorted by a script from the English meaning and checked by sampling, so a few words may sit in the wrong place.

- Words, forms and recordings: [German Wiktionary](https://de.wiktionary.org), CC BY-SA, read live when you add a word
- Photos: [Wikimedia Commons](https://commons.wikimedia.org), credited on each card; for nouns also the lead image of the German Wikipedia article
- Drawings: made for this app (`js/pictures.js`, `js/scenes.js`)
- Mouth positions: [Standard German phonology](https://en.wikipedia.org/wiki/Standard_German_phonology) (citing Kohler, Mangold and others) and [German Vowel Articulation](https://users.monash.edu.au/~ewilkins/textbook/CHAP09.PDF)

The mouth drawings are schematic. They show the right place and lip shape, not exact measurements, and no phonetician has checked them.

## Import format

The page **From your own text** writes the request for you. If you want to make a file yourself, this is what it reads:

```json
{"cards": [
  {"type": "phrase", "de": "Schon gut.", "en": "It's all right.", "plain": "Kein Problem.",
   "example": "Tut mir leid! Schon gut.", "gap": "gut", "tone": "colloquial", "memory": "",
   "picture": {"background": "orange", "items": [
     {"thing": "happy person", "at": 30, "on": "ground", "size": "medium"},
     {"text": "ok!", "at": 70, "on": "sky"}]}},
  {"type": "word", "de": "der Hauch", "en": "a breath, a hint", "example": "Du hast nicht den Hauch einer Chance."}
]}
```

`at` runs from 0 (left) to 100 (right), `on` is `ground`, `middle` or `sky`, and `size` is `small`, `medium` or `big`. The list of things is in `js/compose.js`. Unknown things are left out.

## Licence

Free for personal, educational and other non-commercial use under the [PolyForm Noncommercial License 1.0.0](LICENSE.md). Commercial use is not allowed without permission.

This covers the app itself: its code, drawings and exercises. Dictionary text from Wiktionary stays under [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/), and each photo and recording keeps its own licence.

## Files

`js/wiktionary.js` reads entries, `js/mouth.js` holds the sounds and drawings, `js/lab.js` the word lab's content, `js/scenes.js` its drawings, `js/bench.js` how it behaves, `js/phrases.js` the starter phrases, `js/sets.js` the first words, `js/lessons.js` the grammar lessons (the format is explained at the top) and `js/lessons-de.js` their German version, `js/learn.js` lessons, idioms and level checks, `js/home.js` the home page, `js/folder.js` saving to a folder, `js/i18n.js` and `js/de.js` the German version of all texts, `js/situations.js` the situations and `js/situation-scenes.js` their pictures, `js/import.js` the importer, `js/compose.js` drawings from descriptions, `js/idiom-art.js` the idiom pictures, `js/version.js` the version and its list of changes, `js/store.js` saves cards, `js/app.js` is the interface. Plain scripts, no build step.

## Tests and releases

`pip install -r tests/requirements.txt && playwright install chromium`, then `pytest tests`.

Every push to `main` runs the tests on GitHub. To release a new version, raise `VERSION` in `js/version.js` and add an entry to `CHANGES` there. When the tests pass, GitHub creates the release with its ZIP. Raise the version whenever a file of the app changes: installed copies only notice an update by its number.

Under Settings > Pages, set the source to "GitHub Actions". Then only versions that pass the tests go online.

## How the sound measurement works

`js/voice.js` finds the first two resonances of a vowel by linear prediction and compares them with published averages for Standard German ([Pätzold & Simpson 1997](https://blog.zhdk.ch/subtexte/files/2021/04/subtexte12.pdf), table 4 there). After **Set up my voice** the averages are stretched to fit three vowels of your own. For hissing sounds it compares the spectrum with the reference recording. It is a guide, not an examiner: a cheap microphone or background noise can move the result, and the mouth drawn from your voice is an estimate. Short stops like p and t are not measured, and for the soft sch in „Garage“ the voice is not checked. Recordings stay in memory on your device.

`js/trainer.js` is the page, `js/pairs.js` the word pairs and links to their recordings on Wikimedia Commons (mostly CC BY-SA, see each file there), `js/base.js` and `js/base/` the word base.

**Licence of the data:** the files in `js/base/` are CC BY-SA 4.0, see [js/base/README.md](js/base/README.md). Everything else is under the app’s licence.

## Where the mouth drawings come from

The anatomy and the tongue shapes follow tracings of MRI scans of German speech, chiefly [Birkholz 2013](https://pmc.ncbi.nlm.nih.gov/articles/PMC3628899), who shows aː, iː, uː and yː and the consonants b, d and g. The other sounds are placed between these after descriptions of Standard German. All are drawn by eye, simplified and not checked by a phonetician. People also differ.
