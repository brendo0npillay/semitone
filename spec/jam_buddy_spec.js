const { JamBuddy } = require("../src/jam_buddy");
const { errorMessages } = require("../src/helper_functions");

describe("JamBuddy class", () => {
  let buddy;
  beforeEach(() => {
    buddy = new JamBuddy();
  });
  describe("Constructor", () => {
    it("Should contain all notes in the JamBuddy instance", () => {
      expect(buddy.allNotes).toEqual([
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
      ]);
    });
  });

  describe("currentNotes Method", () => {
    it("Should accept lower case notes", () => {
      buddy.setCurrentNotes(["a", "c#"]);
      expect(buddy.getCurrentNotes()).toEqual(["A", "C#"]);
    });

    it("Should throw an error if setCurrentNotes method is called with wrong data types", () => {
      expect(() => buddy.setCurrentNotes(21)).toThrowError(
        errorMessages.invalidNote
      );
    });

    it("Should throw an error if setCurrentNotes method is called with more or less than two notes", () => {
      expect(() => buddy.setCurrentNotes(["A", "C", "C#"])).toThrowError(
        errorMessages.invalidNotesLength
      );
    });

    it("Should throw an error if setCurrentNotes method is called with non-existent notes", () => {
      expect(() => buddy.setCurrentNotes(["Z", "S"])).toThrowError(
        errorMessages.nonexistentNotes(["Z", "S"])
      );
    });

    it("Should be able to set custom notes", () => {
      buddy.setCurrentNotes(["B", "C#"]);
      expect(buddy.getCurrentNotes()).toEqual(["B", "C#"]);
    });

    it("Should be able to set current notes as flats", () => {
      buddy.setCurrentNotes(["B", "Eb"]);
      expect(buddy.getCurrentNotes()).toEqual(["B", "Eb"]);
    });
  });

  describe("randomizeCurrentNotes method", () => {
    it("Should return two random values when randomize method is called", () => {
      spyOn(Math, "random").and.returnValues(0.1, 0.5);

      buddy.randomizeCurrentNotes();

      expect(buddy.getCurrentNotes()).toEqual(["A#", "D#"]);
    });

    it("Should include flats in the randomized notes", () => {
      spyOn(Math, "random").and.returnValues(0.1, 9 / 17);

      buddy.randomizeCurrentNotes();

      expect(buddy.getCurrentNotes()).toEqual(["A#", "Eb"]);
    });

    it("Should not select the same randomized notes", () => {
      spyOn(Math, "random").and.returnValues(0.3, 0.3, 0.5);

      buddy.randomizeCurrentNotes();

      expect(buddy.getCurrentNotes()).toEqual(["C#", "D#"]);
    });

    it("Should get randomized notes only from all notes array", () => {
      buddy.randomizeCurrentNotes();

      const [note1, note2] = buddy.getCurrentNotes();

      expect(buddy.allNotes).toContain(note1);
      expect(buddy.allNotes).toContain(note2);
    });
  });

  describe("checkAnswer method", () => {
    it("Should return true when checkAnswer number is correct", () => {
      buddy.setCurrentNotes(["C", "F"]);

      expect(buddy.checkAnswer(5)).toBe(true);
      expect(buddy.checkAnswer(7)).toBe(true);
    });

    it("Should support the use of flat notes", () => {
      buddy.setCurrentNotes(["A", "Gb"]);

      expect(buddy.checkAnswer(3)).toBe(true);
      expect(buddy.checkAnswer(9)).toBe(true);
    });

    it("Should throw an error if checkAnswer is called with wrong data type", () => {
      expect(() => buddy.checkAnswer(true)).toThrowError(
        errorMessages.invalidNumber
      );
    });
  });
});
