const readline = require('readline');

const questions = [
  {
    question: "What is the normal range for adult blood pressure?",
    options: ["a) 90/60 - 120/80 mmHg", "b) 140/90 - 160/100 mmHg", "c) 80/50 - 100/60 mmHg", "d) 130/85 - 150/95 mmHg"],
    answer: "a"
  },
  {
    question: "Which vein is most commonly used for IV insertion in adults?",
    options: ["a) Jugular vein", "b) Femoral vein", "c) Cephalic vein", "d) Subclavian vein"],
    answer: "c"
  },
  {
    question: "What does the abbreviation 'NPO' mean?",
    options: ["a) No pulse oximetry", "b) Nothing by mouth", "c) New patient order", "d) Nurse practitioner only"],
    answer: "b"
  },
  {
    question: "What is the normal adult respiratory rate at rest?",
    options: ["a) 8-10 breaths/min", "b) 12-20 breaths/min", "c) 22-30 breaths/min", "d) 30-40 breaths/min"],
    answer: "b"
  },
  {
    question: "Which position is best for a patient experiencing dyspnea?",
    options: ["a) Supine", "b) Prone", "c) Fowler's position", "d) Trendelenburg"],
    answer: "c"
  },
  {
    question: "What is the antidote for heparin overdose?",
    options: ["a) Vitamin K", "b) Protamine sulfate", "c) Naloxone", "d) Flumazenil"],
    answer: "b"
  },
  {
    question: "Which electrolyte imbalance causes peaked T waves on an ECG?",
    options: ["a) Hypokalemia", "b) Hypercalcemia", "c) Hyperkalemia", "d) Hyponatremia"],
    answer: "c"
  },
  {
    question: "What is the first action when a patient falls?",
    options: ["a) Call the doctor", "b) File an incident report", "c) Assess the patient for injury", "d) Help them back to bed"],
    answer: "c"
  },
  {
    question: "Normal blood glucose range for a fasting adult is:",
    options: ["a) 50-70 mg/dL", "b) 70-100 mg/dL", "c) 100-140 mg/dL", "d) 140-180 mg/dL"],
    answer: "b"
  },
  {
    question: "Which cranial nerve is assessed using the gag reflex?",
    options: ["a) Cranial nerve V", "b) Cranial nerve VII", "c) Cranial nerve IX", "d) Cranial nerve XII"],
    answer: "c"
  }
];

let score = 0;
let currentQuestion = 0;
let timer = null;
let timeLeft = 60;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function startGame() {
  console.log("\nNURSING TRIVIA QUIZ\n");
  displayQuestion();
}

function displayQuestion() {
  if (currentQuestion >= questions.length) {
    endGame();
    return;
  }

  const q = questions[currentQuestion];
  timeLeft = 60;

  console.log(`Question ${currentQuestion + 1}: ${q.question}\n`);

  q.options.forEach((option) => {
    console.log(option);
  });

  startTimer();
  askForAnswer();
}

function startTimer() {
  // Show timer on its own line above the prompt
  process.stdout.write(`Time: ${timeLeft}s\n`);
  timer = setInterval(() => {
    timeLeft--;

    // Move up to the timer line, clear it, and rewrite the countdown
    readline.moveCursor(process.stdout, 0, -1);
    readline.clearLine(process.stdout, 0);
    readline.cursorTo(process.stdout, 0);
    process.stdout.write(`Time: ${timeLeft}s\n`);

    // Redraw the prompt/input line so it stays intact
    rl.prompt(true);

    if (timeLeft <= 0) {
      clearInterval(timer);
      console.log("Time's up! Answer: " + questions[currentQuestion].answer);
      currentQuestion++;
      setTimeout(displayQuestion, 1500);
    }
  }, 1000);
}

function askForAnswer() {
  rl.setPrompt("Answer (a/b/c/d): ");
  rl.prompt();
  rl.once("line", (userAnswer) => {
    clearInterval(timer);
    checkAnswer(userAnswer.toLowerCase().trim());
  });
}

function checkAnswer(userAnswer) {
  const q = questions[currentQuestion];

  if (!["a", "b", "c", "d"].includes(userAnswer)) {
    console.log("Invalid. Enter a, b, c, or d.");
    startTimer();
    askForAnswer();
    return;
  }

  if (userAnswer === q.answer) {
    console.log("Correct!\n");
    score++;
  } else {
    console.log("Incorrect. Answer: " + q.answer + "\n");
  }

  currentQuestion++;
  setTimeout(displayQuestion, 1500);
}

function endGame() {
  const percentage = (score / questions.length * 100).toFixed(0);
  console.log("GAME OVER");
  console.log(`Score: ${percentage}%\n`);
  rl.close();
}

startGame();
