const { JamBuddy } = require("./jam_buddy");

const randomizeButton = document.getElementById("randomize");
const giveUpButton = document.getElementById("quit");
const streakEl = document.getElementById("streak");
const notesText = document.getElementById("quitBody");
const resetButton = document.getElementById("reset");
const checkAnswerButton = document.getElementById("checkAnswer");
const answerInput = document.getElementById("answer");
const firstNote = document.querySelector(".first");
const secondNote = document.querySelector(".second");
const resultBody = document.querySelector(".modal-body");
const resultTitle = document.getElementById("resultTitle");
let buddy;
let userInput = document.getElementById("answer");
let streak = 0;

function setNotes(firstNote, secondNote, buddy) {
  buddy.randomizeCurrentNotes();
  firstNote.innerHTML = buddy.getCurrentNotes()[0];
  secondNote.innerHTML = buddy.getCurrentNotes()[1];
}

document.addEventListener("DOMContentLoaded", () => {
  buddy = new JamBuddy();
  setNotes(firstNote, secondNote, buddy);

  const answerInput = document.getElementById("answer");

  answerInput.addEventListener("input", (event) => {
    event.target.value;
  });

  randomizeButton.onclick = () => {
    setNotes(firstNote, secondNote, buddy);
  };

  resetButton.onclick = () => {
    setNotes(firstNote, secondNote, buddy);
  };

  function mixNotes(allNotes) {
    let mixed = [];
    for (let x = 0; x < allNotes.length; x++) {
      if (
        allNotes[x].endsWith("#") &&
        allNotes[x + 1] !== undefined &&
        allNotes[x + 1].endsWith("b")
      ) {
        mixed.push(`${allNotes[x]} | ${allNotes[x + 1]}`);
      } else if (allNotes[x].endsWith("b")) continue;
      else {
        mixed.push(allNotes[x]);
      }
    }
    return mixed;
  }

  function getCorrectNotes(buddy) {
    buddy.setCurrentNotes([firstNote.textContent, secondNote.textContent]);
    let current = buddy.getCurrentNotes();
    let notes = [];
    allNotes = mixNotes(buddy.allNotes);
    allNotes.forEach((note) => {
      let splitNote = note.split(" ");
      if (current.includes(splitNote[0])) {
        notes.push(
          `<span class="highlighted-note"><span class="green-note">${
            splitNote[0]
          }</span>${splitNote[2] ? " | " + splitNote[2] : ""}</span>`
        );
      } else if (current.includes(splitNote[2])) {
        notes.push(
          `<span class="highlighted-note">${
            splitNote[0]
          }<span class="green-note">${
            splitNote[2] ? " | " + splitNote[2] : ""
          }</span></span>`
        );
      } else {
        notes.push(
          `<span class="highlighted-note">${splitNote[0]}${
            splitNote[2] ? " | " + splitNote[2] : ""
          }</span>`
        );
      }
    });

    return `${notes.join(" - ")}<br><hr>`;
  }

  giveUpButton.onclick = () => {
    const selected = `<span class="highlighted-note">${firstNote.textContent} OR ${secondNote.textContent}</span> `;
    const midNotes = [];
    mixNotes(buddy.getMiddleNotes()[0]).forEach((note) => {
      midNotes.push(`<span class="highlighted-note">${note}</span>`);
    });
    const aroundNotes = [];
    mixNotes(buddy.getMiddleNotes()[1]).forEach((note) => {
      aroundNotes.push(`<span class="highlighted-note">${note}</span>`);
    });
    notesText.innerHTML = `${getCorrectNotes(
      buddy
    )}Answers: <span class="green-highlighted-note">${
      buddy.getAnswers()[0]
    }</span> OR <span class="green-highlighted-note">${
      buddy.getAnswers()[1]
    }</span><br><br>
    Between note ${firstNote.textContent} and ${secondNote.textContent} is: 
    <br>${midNotes.length > 0 ? `${selected} and ` : selected}${midNotes.join(
      " - "
    )} <br>
    Around note ${firstNote.textContent} and ${secondNote.textContent} is:
    <br>${
      aroundNotes.length > 0 ? `${selected} and ` : selected
    }${aroundNotes.join(" - ")}`;
  };

  checkAnswerButton.onclick = () => {
    let numAnswer = Number(userInput.value);
    buddy.setCurrentNotes([firstNote.textContent, secondNote.textContent]);
    if (userInput.value.length === 0) {
      resultTitle.innerHTML = "ERROR!";
      resultBody.innerHTML = "Answer cannot be empty";
    } else if (/[a-zA-Z]/.test(userInput.value)) {
      resultTitle.innerHTML = "ERROR!";
      resultBody.innerHTML = "Please enter a valid number";
    } else if (numAnswer > 11 || numAnswer < 1) {
      resultTitle.innerHTML = "ERROR!";
      resultBody.innerHTML = "answer has to be inclusively between 1 and 11";
    } else if (buddy.checkAnswer(numAnswer)) {
      streak += 1;
      resultTitle.innerHTML = "CORRECT!";
      resultBody.innerHTML = `Your answer is correct!<br>${getCorrectNotes(
        buddy
      )}<br>Answers: <span class="green-highlighted-note">${
        buddy.getAnswers()[0]
      }</span> OR <span class="green-highlighted-note">${
        buddy.getAnswers()[1]
      }</span><br><br>`;
      setNotes(firstNote, secondNote, buddy);
      answerInput.value = "";
    } else if (!buddy.checkAnswer(numAnswer)) {
      streak = 0;
      resultTitle.innerHTML = "INCORRECT";
      resultBody.innerHTML = "Your answer is incorrect, please try again";
    }
    streakEl.textContent = `Streak: ${streak}`;
  };
});
