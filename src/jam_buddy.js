const {
  validateNotes,
  validateAnswer,
  getNoteCount,
} = require("./helper_functions");

class JamBuddy {
  constructor() {
    (this.allNotes = [
      "A",
      "A#",
      "Bb",
      "B",
      "C",
      "C#",
      "Db",
      "D",
      "D#",
      "Eb",
      "E",
      "F",
      "F#",
      "Gb",
      "G",
      "G#",
      "Ab",
    ]),
      (this.notes = []),
      (this.flats = {
        Bb: "A#",
        Db: "C#",
        Eb: "D#",
        Gb: "F#",
        Ab: "G#",
      }),
      (this.enharmonicPairs = {
        "A#": "Bb",
        Bb: "A#",
        "C#": "Db",
        Db: "C#",
        "D#": "Eb",
        Eb: "D#",
        "F#": "Gb",
        Gb: "F#",
        "G#": "Ab",
        Ab: "G#",
      });
  }
  setCurrentNotes(newNotes) {
    newNotes = validateNotes(newNotes, this.allNotes);
    this.notes = newNotes;
  }

  getCurrentNotes() {
    return this.notes;
  }

  getMiddleNotes() {
    const first =
      this.allNotes.indexOf(this.notes[0]) >
      this.allNotes.indexOf(this.notes[1])
        ? this.allNotes.indexOf(this.notes[1])
        : this.allNotes.indexOf(this.notes[0]);
    const second =
      first === this.allNotes.indexOf(this.notes[0])
        ? this.allNotes.indexOf(this.notes[1])
        : this.allNotes.indexOf(this.notes[0]);

    const middle = [];
    const around = [];

    this.allNotes.forEach((note) => {
      if (
        this.allNotes.indexOf(note) > first &&
        this.allNotes.indexOf(note) < second &&
        this.enharmonicPairs[this.notes[0]] !== note &&
        this.enharmonicPairs[this.notes[1]] !== note
      ) {
        middle.push(note);
      } else if (
        this.allNotes.indexOf(note) !== first &&
        this.allNotes.indexOf(note) !== second &&
        this.enharmonicPairs[this.notes[0]] !== note &&
        this.enharmonicPairs[this.notes[1]] !== note
      ) {
        around.push(note);
      }
    });

    return [middle, around];
  }

  getRandomNumbers() {
    return Math.floor(Math.random() * 17);
  }

  getTwoRandomNotes(allNotes) {
    let firstRandom = this.getRandomNumbers();
    let secondRandom;
    do {
      secondRandom = this.getRandomNumbers();
    } while (
      firstRandom === secondRandom ||
      (this.enharmonicPairs[allNotes[firstRandom]] &&
        this.enharmonicPairs[allNotes[firstRandom]] === allNotes[secondRandom])
    );

    return [allNotes[firstRandom], allNotes[secondRandom]];
  }

  randomizeCurrentNotes() {
    this.setCurrentNotes(this.getTwoRandomNotes(this.allNotes));
  }

  getAnswers() {
    const notesNoFlats = this.allNotes.filter((note) => !note.includes("b"));
    const forwardCount = getNoteCount(
      this.getCurrentNotes(),
      notesNoFlats,
      "forward",
      this.flats
    );
    const backwardCount = getNoteCount(
      this.getCurrentNotes(),
      notesNoFlats,
      "backwards",
      this.flats
    );

    return [forwardCount, backwardCount];
  }

  checkAnswer(answer) {
    validateAnswer(answer);
    const [forwardCount, backwardCount] = this.getAnswers();
    return answer === forwardCount || answer === backwardCount;
  }
}

module.exports = { JamBuddy };
