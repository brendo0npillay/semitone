# Jam Buddy: Semitone Trainer

A browser game for practising intervals. It shows two random notes, and you work out how many semitones apart they are.

Project brief: http://syllabus.africacode.net/projects/semitone-challenge/basic-algorithm/

## How to play

1. Two notes appear on screen.
2. Count the semitones from one to the other and enter a number from 1 to 11. Either direction counts, so for C and F both **5** and **7** are correct.
3. Click **Check answer**. Correct answers build your streak and load new notes. A wrong answer resets the streak.

**Randomize Notes** gives you a new pair. **Give Up** shows the answers and the notes between and around your pair.

## Requirements

- Node.js 18 or later
- npm
- A web browser with an internet connection (Bootstrap loads from a CDN)

## Getting started

Clone or download the project, then from its root folder run:

```bash
npm install
npx webpack
```

Then open `index.html` in your browser.

Run `npx webpack` again after changing anything in `src/`, because the page loads `dist/bundle.js`.

## Using the class in code

```js
const { JamBuddy } = require("./src/jam_buddy");

const buddy = new JamBuddy();
buddy.setCurrentNotes(["C", "F"]);

buddy.getAnswers();    // [5, 7]
buddy.checkAnswer(5);  // true
```

Valid notes are A, A#, B, C, C#, D, D#, E, F, F#, G and G#, plus the flats Bb, Db, Eb, Gb and Ab.

## Testing

Tests use [Jasmine](https://jasmine.github.io/), with [jsdom](https://github.com/jsdom/jsdom) for the UI. The UI tests run against `dist/bundle.js`, so build first.

```bash
npx webpack
npm test
```

## Project structure

```
index.html            # Page markup
styles/styles.css     # Styling
src/
  jam_buddy.js        # JamBuddy class (game logic)
  jam_buddy_ui.js     # DOM handling
  helper_functions.js # Validation and semitone counting
spec/                 # Tests
dist/bundle.js        # Webpack output
webpack.config.js
```

## License

ISC
