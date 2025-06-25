const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");
const { JamBuddy } = require("../src/jam_buddy");

const html = fs.readFileSync(path.resolve(__dirname, "../index.html"), "utf8");

describe("JamBuddy UI", () => {
  let dom;
  let document;
  let elements;
  let buddy;

  const testNotes = ["A", "C#"];

  const selectors = (document) => ({
    firstNote: document.querySelector(".first"),
    secondNote: document.querySelector(".second"),
    answerInput: document.getElementById("answer"),
    answerButton: document.getElementById("checkAnswer"),
    randomizeButton: document.getElementById("randomize"),
    resultBody: document.getElementById("resultBody"),
    resultHead: document.getElementById("resultTitle"),
    streakEl: document.getElementById("streak"),
    giveUpButton: document.getElementById("quit"),
    giveUpBody: document.getElementById("quitBody"),
    restartButton: document.getElementById("reset"),
  });

  beforeEach(() => {
    dom = new JSDOM(html, {
      runScripts: "dangerously",
    });

    document = dom.window.document;
    elements = selectors(document);
    buddy = new JamBuddy();

    const bundle = fs.readFileSync(
      path.resolve(__dirname, "../dist/bundle.js"),
      "utf8"
    );

    const scriptEl = document.createElement("script");
    scriptEl.textContent = bundle;
    document.body.appendChild(scriptEl);

    const event = new dom.window.Event("DOMContentLoaded", {
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
  });

  it("Should correctly render the text elements on the page", () => {
    expect(document.querySelector("h1").textContent).toBe("JAM BUDDY");
    expect(document.querySelector("label").textContent).toBe("Input Answer");
    expect(elements.answerButton.textContent).toBe("Check answer");
    expect(elements.randomizeButton.textContent).toBe("Randomize Notes");
  });

  it("Should display two random notes on page load", () => {
    expect(buddy.allNotes).toContain(elements.firstNote.textContent);
    expect(buddy.allNotes).toContain(elements.secondNote.textContent);
  });

  it("Should display error if check answer button is clicked with an empty input", () => {
    elements.answerInput.value = "";
    elements.answerButton.click();
    expect(elements.resultHead.textContent).toBe("ERROR!");
    expect(elements.resultBody.textContent).toBe("Answer cannot be empty");
  });

  it("Should display an error if input is not a number and check answer button is clicked", () => {
    elements.answerInput.value = "abc";
    elements.answerButton.click();
    expect(elements.resultHead.textContent).toBe("ERROR!");
    expect(elements.resultBody.textContent).toBe("Please enter a valid number");
  });

  it("Should display correct answer if answer is correct", () => {
    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;
    elements.answerInput.value = "4";
    elements.answerButton.click();
    expect(elements.resultHead.textContent).toBe("CORRECT!");
    expect(elements.resultBody.textContent).toContain(
      "Your answer is correct!"
    );
  });

  it("Should display incorrect if an answer is incorrect", () => {
    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;
    elements.answerInput.value = "1";
    elements.answerButton.click();
    expect(elements.resultHead.textContent).toBe("INCORRECT");
    expect(elements.resultBody.textContent).toBe(
      "Your answer is incorrect, please try again"
    );
  });

  it("Should display an error if answer is out of range", () => {
    elements.answerInput.value = 15;
    elements.answerButton.click();
    expect(elements.resultHead.textContent).toBe("ERROR!");
    expect(elements.resultBody.textContent).toBe(
      "answer has to be inclusively between 1 and 11"
    );
  });

  it("Should randomize notes when randomize button is clicked", () => {
    const initialFirstNote = elements.firstNote.textContent;
    const initialSecondNote = elements.secondNote.textContent;

    let notesChanged = false;

    for (let x = 0; x < 10; x++) {
      elements.randomizeButton.click();
      let newFirstNote = elements.firstNote.textContent;
      let newSecondNote = elements.secondNote.textContent;

      if (
        newFirstNote !== initialFirstNote &&
        newSecondNote !== initialSecondNote
      ) {
        notesChanged = true;
        break;
      }
    }

    expect(notesChanged).toBe(true);
  });

  it("Should correctly update the streak", () => {
    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;

    elements.answerInput.value = "4";
    elements.answerButton.click();
    expect(elements.streakEl.textContent).toBe("Streak: 1");

    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;

    elements.answerInput.value = "8";
    elements.answerButton.click();
    expect(elements.streakEl.textContent).toBe("Streak: 2");

    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;

    elements.answerInput.value = "1";
    elements.answerButton.click();
    expect(elements.streakEl.textContent).toBe("Streak: 0");
  });

  it("Should display the answers if give up is clicked", () => {
    [elements.firstNote.textContent, elements.secondNote.textContent] =
      testNotes;
    elements.giveUpButton.click();
    expect(elements.giveUpBody.textContent).toContain("4 OR 8");
  });

  it("Should randomize selected notes when restart button is clicked", () => {
    const initialFirstNote = elements.firstNote.textContent;
    const initialSecondNote = elements.secondNote.textContent;

    do {
      elements.restartButton.click();
    } while (
      elements.firstNote.textContent === initialFirstNote ||
      elements.secondNote.textContent === initialSecondNote
    );

    expect(elements.firstNote.textContent).not.toBe(initialFirstNote);
    expect(elements.secondNote.textContent).not.toBe(initialSecondNote);
  });
});