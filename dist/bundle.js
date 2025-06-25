/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/helper_functions.js":
/*!*********************************!*\
  !*** ./src/helper_functions.js ***!
  \*********************************/
/***/ ((module) => {

eval("const errorMessages = {\r\n  invalidNote: \"Notes must be an array of valid strings\",\r\n  invalidNotesLength: \"Can only select exactly two notes\",\r\n  nonexistentNotes: (notes) =>\r\n    `Notes ${notes} don't exist, please input only valid notes. Valid notes are: A, A#, B, C, C#, D, D#, E, F, F#, G and G#.`,\r\n  invalidNumber: \"Please input a valid whole number\",\r\n};\r\n\r\nfunction getNoteCount(notes, allNotes, direction = \"forward\", flatNotes) {\r\n  let noteCounter = 0;\r\n  if (flatNotes.hasOwnProperty(notes[0])) {\r\n    notes[0] = flatNotes[notes[0]];\r\n  }\r\n  if (flatNotes.hasOwnProperty(notes[1])) {\r\n    notes[1] = flatNotes[notes[1]];\r\n  }\r\n  let startingNote = allNotes.indexOf(notes[0]);\r\n\r\n  while (allNotes[startingNote] !== notes[1]) {\r\n    noteCounter++;\r\n    startingNote =\r\n      direction === \"forward\"\r\n        ? (startingNote + 1) % allNotes.length\r\n        : (startingNote - 1 + allNotes.length) % allNotes.length;\r\n  }\r\n\r\n  return noteCounter;\r\n}\r\n\r\nfunction validateNotes(newNotes, allNotes) {\r\n  let upperCaseNotes = [];\r\n  if (!Array.isArray(newNotes)) {\r\n    throw new Error(errorMessages.invalidNote);\r\n  }\r\n  if (newNotes.length !== 2) {\r\n    throw new Error(errorMessages.invalidNotesLength);\r\n  }\r\n  newNotes.forEach((note) =>\r\n    upperCaseNotes.push(\r\n      note.length === 2 && note.endsWith(\"b\")\r\n        ? note[0].toUpperCase() + note[1]\r\n        : note.toUpperCase()\r\n    )\r\n  );\r\n  newNotes = upperCaseNotes;\r\n  if (!allNotes.includes(newNotes[0]) && !allNotes.includes(newNotes[1])) {\r\n    throw new Error(errorMessages.nonexistentNotes(newNotes));\r\n  }\r\n  if (!allNotes.includes(newNotes[0])) {\r\n    throw new Error(errorMessages.nonexistentNotes(newNotes[0]));\r\n  }\r\n  if (!allNotes.includes(newNotes[1])) {\r\n    throw new Error(errorMessages.nonexistentNotes(newNotes[1]));\r\n  }\r\n  return newNotes;\r\n}\r\n\r\nfunction validateAnswer(answer) {\r\n  if (typeof answer !== \"number\") {\r\n    throw new Error(errorMessages.invalidNumber);\r\n  }\r\n}\r\n\r\nmodule.exports = {\r\n  validateNotes,\r\n  validateAnswer,\r\n  errorMessages,\r\n  getNoteCount,\r\n};\r\n\n\n//# sourceURL=webpack://brendon-pillay-199-semitone-difference-basic-algorithm-javascript/./src/helper_functions.js?");

/***/ }),

/***/ "./src/jam_buddy.js":
/*!**************************!*\
  !*** ./src/jam_buddy.js ***!
  \**************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("const {\r\n  validateNotes,\r\n  validateAnswer,\r\n  getNoteCount,\r\n} = __webpack_require__(/*! ./helper_functions */ \"./src/helper_functions.js\");\r\n\r\nclass JamBuddy {\r\n  constructor() {\r\n    (this.allNotes = [\r\n      \"A\",\r\n      \"A#\",\r\n      \"Bb\",\r\n      \"B\",\r\n      \"C\",\r\n      \"C#\",\r\n      \"Db\",\r\n      \"D\",\r\n      \"D#\",\r\n      \"Eb\",\r\n      \"E\",\r\n      \"F\",\r\n      \"F#\",\r\n      \"Gb\",\r\n      \"G\",\r\n      \"G#\",\r\n      \"Ab\",\r\n    ]),\r\n      (this.notes = []),\r\n      (this.flats = {\r\n        Bb: \"A#\",\r\n        Db: \"C#\",\r\n        Eb: \"D#\",\r\n        Gb: \"F#\",\r\n        Ab: \"G#\",\r\n      }),\r\n      (this.enharmonicPairs = {\r\n        \"A#\": \"Bb\",\r\n        Bb: \"A#\",\r\n        \"C#\": \"Db\",\r\n        Db: \"C#\",\r\n        \"D#\": \"Eb\",\r\n        Eb: \"D#\",\r\n        \"F#\": \"Gb\",\r\n        Gb: \"F#\",\r\n        \"G#\": \"Ab\",\r\n        Ab: \"G#\",\r\n      });\r\n  }\r\n  setCurrentNotes(newNotes) {\r\n    newNotes = validateNotes(newNotes, this.allNotes);\r\n    this.notes = newNotes;\r\n  }\r\n\r\n  getCurrentNotes() {\r\n    return this.notes;\r\n  }\r\n\r\n  getMiddleNotes() {\r\n    const first =\r\n      this.allNotes.indexOf(this.notes[0]) >\r\n      this.allNotes.indexOf(this.notes[1])\r\n        ? this.allNotes.indexOf(this.notes[1])\r\n        : this.allNotes.indexOf(this.notes[0]);\r\n    const second =\r\n      first === this.allNotes.indexOf(this.notes[0])\r\n        ? this.allNotes.indexOf(this.notes[1])\r\n        : this.allNotes.indexOf(this.notes[0]);\r\n\r\n    const middle = [];\r\n    const around = [];\r\n\r\n    this.allNotes.forEach((note) => {\r\n      if (\r\n        this.allNotes.indexOf(note) > first &&\r\n        this.allNotes.indexOf(note) < second &&\r\n        this.enharmonicPairs[this.notes[0]] !== note &&\r\n        this.enharmonicPairs[this.notes[1]] !== note\r\n      ) {\r\n        middle.push(note);\r\n      } else if (\r\n        this.allNotes.indexOf(note) !== first &&\r\n        this.allNotes.indexOf(note) !== second &&\r\n        this.enharmonicPairs[this.notes[0]] !== note &&\r\n        this.enharmonicPairs[this.notes[1]] !== note\r\n      ) {\r\n        around.push(note);\r\n      }\r\n    });\r\n\r\n    return [middle, around];\r\n  }\r\n\r\n  getRandomNumbers() {\r\n    return Math.floor(Math.random() * 17);\r\n  }\r\n\r\n  getTwoRandomNotes(allNotes) {\r\n    let firstRandom = this.getRandomNumbers();\r\n    let secondRandom;\r\n    do {\r\n      secondRandom = this.getRandomNumbers();\r\n    } while (\r\n      firstRandom === secondRandom ||\r\n      (this.enharmonicPairs[allNotes[firstRandom]] &&\r\n        this.enharmonicPairs[allNotes[firstRandom]] === allNotes[secondRandom])\r\n    );\r\n\r\n    return [allNotes[firstRandom], allNotes[secondRandom]];\r\n  }\r\n\r\n  randomizeCurrentNotes() {\r\n    this.setCurrentNotes(this.getTwoRandomNotes(this.allNotes));\r\n  }\r\n\r\n  getAnswers() {\r\n    const notesNoFlats = this.allNotes.filter((note) => !note.includes(\"b\"));\r\n    const forwardCount = getNoteCount(\r\n      this.getCurrentNotes(),\r\n      notesNoFlats,\r\n      \"forward\",\r\n      this.flats\r\n    );\r\n    const backwardCount = getNoteCount(\r\n      this.getCurrentNotes(),\r\n      notesNoFlats,\r\n      \"backwards\",\r\n      this.flats\r\n    );\r\n\r\n    return [forwardCount, backwardCount];\r\n  }\r\n\r\n  checkAnswer(answer) {\r\n    validateAnswer(answer);\r\n    const [forwardCount, backwardCount] = this.getAnswers();\r\n    return answer === forwardCount || answer === backwardCount;\r\n  }\r\n}\r\n\r\nmodule.exports = { JamBuddy };\r\n\n\n//# sourceURL=webpack://brendon-pillay-199-semitone-difference-basic-algorithm-javascript/./src/jam_buddy.js?");

/***/ }),

/***/ "./src/jam_buddy_ui.js":
/*!*****************************!*\
  !*** ./src/jam_buddy_ui.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("const { JamBuddy } = __webpack_require__(/*! ./jam_buddy */ \"./src/jam_buddy.js\");\r\n\r\nconst randomizeButton = document.getElementById(\"randomize\");\r\nconst giveUpButton = document.getElementById(\"quit\");\r\nconst streakEl = document.getElementById(\"streak\");\r\nconst notesText = document.getElementById(\"quitBody\");\r\nconst resetButton = document.getElementById(\"reset\");\r\nconst checkAnswerButton = document.getElementById(\"checkAnswer\");\r\nconst answerInput = document.getElementById(\"answer\");\r\nconst firstNote = document.querySelector(\".first\");\r\nconst secondNote = document.querySelector(\".second\");\r\nconst resultBody = document.querySelector(\".modal-body\");\r\nconst resultTitle = document.getElementById(\"resultTitle\");\r\nlet buddy;\r\nlet userInput = document.getElementById(\"answer\");\r\nlet streak = 0;\r\n\r\nfunction setNotes(firstNote, secondNote, buddy) {\r\n  buddy.randomizeCurrentNotes();\r\n  firstNote.innerHTML = buddy.getCurrentNotes()[0];\r\n  secondNote.innerHTML = buddy.getCurrentNotes()[1];\r\n}\r\n\r\ndocument.addEventListener(\"DOMContentLoaded\", () => {\r\n  buddy = new JamBuddy();\r\n  setNotes(firstNote, secondNote, buddy);\r\n\r\n  const answerInput = document.getElementById(\"answer\");\r\n\r\n  answerInput.addEventListener(\"input\", (event) => {\r\n    event.target.value;\r\n  });\r\n\r\n  randomizeButton.onclick = () => {\r\n    setNotes(firstNote, secondNote, buddy);\r\n  };\r\n\r\n  resetButton.onclick = () => {\r\n    setNotes(firstNote, secondNote, buddy);\r\n  };\r\n\r\n  function mixNotes(allNotes) {\r\n    let mixed = [];\r\n    for (let x = 0; x < allNotes.length; x++) {\r\n      if (\r\n        allNotes[x].endsWith(\"#\") &&\r\n        allNotes[x + 1] !== undefined &&\r\n        allNotes[x + 1].endsWith(\"b\")\r\n      ) {\r\n        mixed.push(`${allNotes[x]} | ${allNotes[x + 1]}`);\r\n      } else if (allNotes[x].endsWith(\"b\")) continue;\r\n      else {\r\n        mixed.push(allNotes[x]);\r\n      }\r\n    }\r\n    return mixed;\r\n  }\r\n\r\n  function getCorrectNotes(buddy) {\r\n    buddy.setCurrentNotes([firstNote.textContent, secondNote.textContent]);\r\n    let current = buddy.getCurrentNotes();\r\n    let notes = [];\r\n    allNotes = mixNotes(buddy.allNotes);\r\n    allNotes.forEach((note) => {\r\n      let splitNote = note.split(\" \");\r\n      if (current.includes(splitNote[0])) {\r\n        notes.push(\r\n          `<span class=\"highlighted-note\"><span class=\"green-note\">${\r\n            splitNote[0]\r\n          }</span>${splitNote[2] ? \" | \" + splitNote[2] : \"\"}</span>`\r\n        );\r\n      } else if (current.includes(splitNote[2])) {\r\n        notes.push(\r\n          `<span class=\"highlighted-note\">${\r\n            splitNote[0]\r\n          }<span class=\"green-note\">${\r\n            splitNote[2] ? \" | \" + splitNote[2] : \"\"\r\n          }</span></span>`\r\n        );\r\n      } else {\r\n        notes.push(\r\n          `<span class=\"highlighted-note\">${splitNote[0]}${\r\n            splitNote[2] ? \" | \" + splitNote[2] : \"\"\r\n          }</span>`\r\n        );\r\n      }\r\n    });\r\n\r\n    return `${notes.join(\" - \")}<br><hr>`;\r\n  }\r\n\r\n  giveUpButton.onclick = () => {\r\n    const selected = `<span class=\"highlighted-note\">${firstNote.textContent} OR ${secondNote.textContent}</span> `;\r\n    const midNotes = [];\r\n    mixNotes(buddy.getMiddleNotes()[0]).forEach((note) => {\r\n      midNotes.push(`<span class=\"highlighted-note\">${note}</span>`);\r\n    });\r\n    const aroundNotes = [];\r\n    mixNotes(buddy.getMiddleNotes()[1]).forEach((note) => {\r\n      aroundNotes.push(`<span class=\"highlighted-note\">${note}</span>`);\r\n    });\r\n    notesText.innerHTML = `${getCorrectNotes(\r\n      buddy\r\n    )}Answers: <span class=\"green-highlighted-note\">${\r\n      buddy.getAnswers()[0]\r\n    }</span> OR <span class=\"green-highlighted-note\">${\r\n      buddy.getAnswers()[1]\r\n    }</span><br><br>\r\n    Between note ${firstNote.textContent} and ${secondNote.textContent} is: \r\n    <br>${midNotes.length > 0 ? `${selected} and ` : selected}${midNotes.join(\r\n      \" - \"\r\n    )} <br>\r\n    Around note ${firstNote.textContent} and ${secondNote.textContent} is:\r\n    <br>${\r\n      aroundNotes.length > 0 ? `${selected} and ` : selected\r\n    }${aroundNotes.join(\" - \")}`;\r\n  };\r\n\r\n  checkAnswerButton.onclick = () => {\r\n    let numAnswer = Number(userInput.value);\r\n    buddy.setCurrentNotes([firstNote.textContent, secondNote.textContent]);\r\n    if (userInput.value.length === 0) {\r\n      resultTitle.innerHTML = \"ERROR!\";\r\n      resultBody.innerHTML = \"Answer cannot be empty\";\r\n    } else if (/[a-zA-Z]/.test(userInput.value)) {\r\n      resultTitle.innerHTML = \"ERROR!\";\r\n      resultBody.innerHTML = \"Please enter a valid number\";\r\n    } else if (numAnswer > 11 || numAnswer < 1) {\r\n      resultTitle.innerHTML = \"ERROR!\";\r\n      resultBody.innerHTML = \"answer has to be inclusively between 1 and 11\";\r\n    } else if (buddy.checkAnswer(numAnswer)) {\r\n      streak += 1;\r\n      resultTitle.innerHTML = \"CORRECT!\";\r\n      resultBody.innerHTML = `Your answer is correct!<br>${getCorrectNotes(\r\n        buddy\r\n      )}<br>Answers: <span class=\"green-highlighted-note\">${\r\n        buddy.getAnswers()[0]\r\n      }</span> OR <span class=\"green-highlighted-note\">${\r\n        buddy.getAnswers()[1]\r\n      }</span><br><br>`;\r\n      setNotes(firstNote, secondNote, buddy);\r\n      answerInput.value = \"\";\r\n    } else if (!buddy.checkAnswer(numAnswer)) {\r\n      streak = 0;\r\n      resultTitle.innerHTML = \"INCORRECT\";\r\n      resultBody.innerHTML = \"Your answer is incorrect, please try again\";\r\n    }\r\n    streakEl.textContent = `Streak: ${streak}`;\r\n  };\r\n});\r\n\n\n//# sourceURL=webpack://brendon-pillay-199-semitone-difference-basic-algorithm-javascript/./src/jam_buddy_ui.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/jam_buddy_ui.js");
/******/ 	
/******/ })()
;