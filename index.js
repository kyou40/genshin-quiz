const QUESTION = [
  {
    question:
      "Before the rise of the Seven, King Remus ruled over Fontaine(Remuria). What was the name of the magical substance he used tobind the souls of his people to immortal golems?",
    options: ["Hydro Element", "Ichor", "Primordial Water", "Arkhium"],
    correct: 1,
  },
  {
    question: "What location is being shown in this image?",
    image: "assets\\Wadi Al-Majuj.png",
    options: [
      "Qusayr Al-Inkhida'",
      "Wadi Al-Majuj",
      "The Sands of Al-Azif",
      "Dar al-Shifa",
    ],
    correct: 1,
  },
  {
    question:
      "Which of these names was NOT a title or identity used by theWanderer (Scaramouche) during his time in Inazuma or theFatui?",
    options: [
      "The Kuronushi",
      "The Balladeer",
      "Kunikuzushi",
      "The Kabukimono",
    ],
    correct: 0,
  },
  {
    question:
      "Which of the 'Five Sinners' of Khaenri'ah was known as the'Visionary' and was responsible for witnessing the prophecy of thekingdom's fall?",
    options: ["Hroptatyr", "Surtalogi", "Rhinedottir", "Vedrfolnir"],
    correct: 3,
  },
  {
    question:
      "According to the history of the Yakshas in Liyue, which Yaksha was the only one besides Xiao (Alatus) whose fate remains officially 'missing' rather than confirmed dead?",
    options: ["Indarias", "Pervases", "Bosacius", "Menogias"],
    correct: 2, // Bosacius
  },
  {
    question:
      "In the Enkanomiya lore, the entity known as 'Kairos' or 'The Unwavering Voice' is a name used to refer to which primordial shade?",
    options: ["Egeria", "Asmoday", "Phanes", "Istaroth"],
    correct: 3, // Istaroth
  },
  {
    question:
      "According to Elemental Gauge Theory, how many 'Gauge Units' (U) are applied by Nahida's Tri-Karma Purification upon triggering an Elemental Reaction?",
    options: ["2.0U", "0.5U", "1.0U", "1.5U"],
    correct: 3,
  },
  {
    question:
      "In a 'Freeze' reaction, which mechanic determines the duration of the Frozen status on an enemy?",
    options: [
      "The total sum of all gauge units",
      "The lower of the two applied gauges",
      "The level difference between characters",
      "The higher of the two applied gauges",
    ],
    correct: 1,
  },
  {
    question:
      "In Elemental Gauge Theory, when an 'Aura' and a 'Trigger' element meet, what is the standard multiplier applied to the 'Trigger' unit to calculate the actual gauge reduction?",
    options: ["1.0x", "1.25x", "2.0x", "0.8x"],
    correct: 2, // 2.0x
  },
  {
    question:
      "In the context of Internal Cooldown (ICD), if a character follows the 'Standard ICD' rule, what is the exact mechanism that triggers an elemental application reset?",
    options: [
      "2.5 seconds or 2 hits",
      "5.0 seconds or 3 hits",
      "3.0 seconds or 5 hits",
      "2.5 seconds or 3 hits",
    ],
    correct: 3, // 2.5 seconds or 3 hits
  },
];

let current = 0;
let score = 0;
let answered = false;

const quiz = document.getElementById("quiz");
const qCount = document.getElementById("q-count");
const qText = document.getElementById("q-text");
const qOptions = document.getElementById("q-options");
const nextBtn = document.getElementById("nextBtn");
const results = document.getElementById("results");
const scoreNum = document.getElementById("scoreNum");
const qImage = document.getElementById("q-image");
const intro = document.getElementById("intro");

function loadQuestion() {
  answered = false;
  const q = QUESTION[current];
  qCount.textContent = `Question ${current + 1} of ${QUESTION.length}`;
  qText.textContent = q.question;
  nextBtn.classList.remove("show");

  if (q.image) {
    qImage.src = q.image;
    qImage.alt = q.question;
    qImage.style.display = "block";
  } else {
    qImage.removeAttribute("src");
    qImage.style.display = "none";
  }

  qOptions.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.innerHTML = `<span class='opt-ltr'>${letters[i]}. </span><span>${opt}</span>`;
    btn.addEventListener("click", () => checkAnswer(i));
    btn.className = "option";
    qOptions.appendChild(btn);
  });
}

function checkAnswer(i) {
  if (answered) return;
  answered = true;
  const q = QUESTION[current];
  const buttons = qOptions.querySelectorAll(".option");

  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (idx === q.correct) {
      b.classList.add("correct");
    } else if (idx === i) {
      b.classList.add("wrong");
    } else {
      b.classList.add("fade");
    }
  });
  if (i === q.correct) score++;

  nextBtn.classList.add("show");
  nextBtn.textContent =
    current === QUESTION.length - 1 ? "See results" : "Continue";
}

function nextQuestion() {
  current++;
  if (current >= QUESTION.length) {
    showResults();
  } else {
    loadQuestion();
  }
}

function showResults() {
  quiz.classList.remove("show");
  quiz.classList.add("hide");
  results.classList.add("show");

  scoreNum.textContent = `${score}/${QUESTION.length}`;
}

function restart() {
  current = 0;
  score = 0;
  quiz.classList.remove("hide");
  quiz.classList.add("show");
  results.classList.add("hide");
  loadQuestion();
}
function startQuiz() {
  intro.classList.add("hide");
  quiz.classList.remove("hide");
  quiz.classList.add("show");
  loadQuestion();
}
nextBtn.addEventListener("click", () => nextQuestion());
document
  .getElementById("restartBtn")
  .addEventListener("click", () => restart());
loadQuestion();
document
  .getElementById("startBtn")
  .addEventListener("click", () => startQuiz());
