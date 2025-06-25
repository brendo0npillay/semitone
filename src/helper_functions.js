const errorMessages = {
  invalidNote: "Notes must be an array of valid strings",
  invalidNotesLength: "Can only select exactly two notes",
  nonexistentNotes: (notes) =>
    `Notes ${notes} don't exist, please input only valid notes. Valid notes are: A, A#, B, C, C#, D, D#, E, F, F#, G and G#.`,
  invalidNumber: "Please input a valid whole number",
};

function getNoteCount(notes, allNotes, direction = "forward", flatNotes) {
  let noteCounter = 0;
  if (flatNotes.hasOwnProperty(notes[0])) {
    notes[0] = flatNotes[notes[0]];
  }
  if (flatNotes.hasOwnProperty(notes[1])) {
    notes[1] = flatNotes[notes[1]];
  }
  let startingNote = allNotes.indexOf(notes[0]);

  while (allNotes[startingNote] !== notes[1]) {
    noteCounter++;
    startingNote =
      direction === "forward"
        ? (startingNote + 1) % allNotes.length
        : (startingNote - 1 + allNotes.length) % allNotes.length;
  }

  return noteCounter;
}

function validateNotes(newNotes, allNotes) {
  let upperCaseNotes = [];
  if (!Array.isArray(newNotes)) {
    throw new Error(errorMessages.invalidNote);
  }
  if (newNotes.length !== 2) {
    throw new Error(errorMessages.invalidNotesLength);
  }
  newNotes.forEach((note) =>
    upperCaseNotes.push(
      note.length === 2 && note.endsWith("b")
        ? note[0].toUpperCase() + note[1]
        : note.toUpperCase()
    )
  );
  newNotes = upperCaseNotes;
  if (!allNotes.includes(newNotes[0]) && !allNotes.includes(newNotes[1])) {
    throw new Error(errorMessages.nonexistentNotes(newNotes));
  }
  if (!allNotes.includes(newNotes[0])) {
    throw new Error(errorMessages.nonexistentNotes(newNotes[0]));
  }
  if (!allNotes.includes(newNotes[1])) {
    throw new Error(errorMessages.nonexistentNotes(newNotes[1]));
  }
  return newNotes;
}

function validateAnswer(answer) {
  if (typeof answer !== "number") {
    throw new Error(errorMessages.invalidNumber);
  }
}

module.exports = {
  validateNotes,
  validateAnswer,
  errorMessages,
  getNoteCount,
};
