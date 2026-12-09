// quiz.js - Star Wars trivia web app

const questions = [
  {
    q: "What planet did Luke Skywalker grow up on?",
    options: ["Naboo", "Tatooine", "Hoth", "Endor"],
    answer: 1,
    fact: "Luke grew up on his aunt and uncle's moisture farm on Tatooine."
  },
  {
    q: "What is the name of Han Solo's ship?",
    options: ["Slave I", "Ghost", "Millennium Falcon", "Tantive IV"],
    answer: 2,
    fact: "The Millennium Falcon made the Kessel Run in less than 12 parsecs."
  },
  {
    q: "Who trained Obi-Wan Kenobi as a Jedi?",
    options: ["Yoda", "Mace Windu", "Count Dooku", "Qui-Gon Jinn"],
    answer: 3,
    fact: "Qui-Gon Jinn was Obi-Wan's master in The Phantom Menace."
  },
  {
    q: "What color is Mace Windu's lightsaber?",
    options: ["Purple", "Blue", "Green", "Yellow"],
    answer: 0,
    fact: "Mace Windu carries one of the few purple lightsabers in the films."
  },
  {
    q: "On which ice planet does The Empire Strikes Back open?",
    options: ["Ilum", "Starkiller Base", "Hoth", "Crait"],
    answer: 2,
    fact: "The Rebels' Echo Base was hidden on Hoth."
  },
  {
    q: "Where does Luke go to train with Yoda?",
    options: ["Dagobah", "Kashyyyk", "Ahch-To", "Coruscant"],
    answer: 0,
    fact: "Yoda lived in exile in the swamps of Dagobah."
  },
  {
    q: "In what year was the original Star Wars released in theaters?",
    options: ["1975", "1977", "1980", "1983"],
    answer: 1,
    fact: "Star Wars premiered in May 1977."
  },
  {
    q: "Who composed the music for the Star Wars films?",
    options: ["Hans Zimmer", "James Horner", "Howard Shore", "John Williams"],
    answer: 3,
    fact: "John Williams scored all nine films of the Skywalker saga."
  },
  {
    q: "Which Mon Calamari admiral famously warns \"It's a trap!\"?",
    options: ["Admiral Piett", "Admiral Ackbar", "Admiral Holdo", "Admiral Thrawn"],
    answer: 1,
    fact: "Admiral Ackbar led the Rebel fleet at the Battle of Endor."
  },
  {
    q: "What was Darth Vader's name before he fell to the dark side?",
    options: ["Ben Solo", "Ezra Bridger", "Anakin Skywalker", "Cal Kestis"],
    answer: 2,
    fact: "Anakin Skywalker was Luke and Leia's father."
  }
];

const ranks = [
  { min: 10, title: "Jedi Grand Master", msg: "Flawless. Yoda would be proud." },
  { min: 8, title: "Jedi Master", msg: "Impressive. Most impressive." },
  { min: 6, title: "Jedi Knight", msg: "Strong with the Force you are. A little more training and you'll be a master." },
  { min: 4, title: "Padawan", msg: "You've got potential. Time for a movie marathon." },
  { min: 0, title: "Youngling", msg: "Every Jedi starts somewhere. Rewatch the original trilogy and try again." }
];

// Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const progressFill = document.getElementById("progress-fill");
const bestScoreEl = document.getElementById("best-score");

let order = [];
let current = 0;
let score = 0;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getBest() {
  try {
    return Number(localStorage.getItem("swQuizBest")) || 0;
  } catch (e) {
    return 0;
  }
}

function saveBest(value) {
  try {
    if (value > getBest()) localStorage.setItem("swQuizBest", String(value));
  } catch (e) {
    // Storage not available; ignore.
  }
}

function showBest() {
  const best = getBest();
  bestScoreEl.textContent = best > 0 ? "Your best score: " + best + " / " + questions.length : "";
}

function show(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function startQuiz() {
  order = shuffle(questions);
  current = 0;
  score = 0;
  show(quizScreen);
  renderQuestion();
}

function renderQuestion() {
  const item = order[current];
  progressText.textContent = "Question " + (current + 1) + " of " + order.length;
  scoreText.textContent = "Score: " + score;
  progressFill.style.width = (current / order.length) * 100 + "%";
  questionText.textContent = item.q;
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
  answersEl.innerHTML = "";

  item.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = option;
    btn.addEventListener("click", () => chooseAnswer(index, btn));
    answersEl.appendChild(btn);
  });
}

function chooseAnswer(index, btn) {
  const item = order[current];
  const buttons = answersEl.querySelectorAll(".answer");
  buttons.forEach(b => (b.disabled = true));

  if (index === item.answer) {
    score++;
    btn.classList.add("correct");
    feedbackEl.textContent = "Correct! " + item.fact;
  } else {
    btn.classList.add("wrong");
    buttons[item.answer].classList.add("correct");
    feedbackEl.textContent = "Not quite. " + item.fact;
  }

  scoreText.textContent = "Score: " + score;
  nextBtn.textContent = current === order.length - 1 ? "See My Rank" : "Next";
  nextBtn.classList.remove("hidden");
  nextBtn.focus();
}

function nextQuestion() {
  current++;
  if (current < order.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  progressFill.style.width = "100%";
  const rank = ranks.find(r => score >= r.min);
  document.getElementById("rank-title").textContent = rank.title;
  document.getElementById("final-score").textContent = "You scored " + score + " out of " + order.length;
  document.getElementById("rank-message").textContent = rank.msg;
  saveBest(score);
  show(resultScreen);
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => {
  showBest();
  startQuiz();
});

showBest();

// Twinkling star background
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  stars = Array.from({ length: 180 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.2,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.005
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach(s => {
    s.phase += s.speed;
    const alpha = 0.4 + Math.sin(s.phase) * 0.4;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, " + alpha + ")";
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawStars();
