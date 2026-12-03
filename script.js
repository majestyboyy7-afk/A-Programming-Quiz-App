// Each question stores its text and four possible answers.
const questions = [
  {
    question: 'What does the "H" in HTML stand for?',
    answers: [
      { text: "A. Home", correct: false },
      { text: "B. Hyper", correct: true },
      { text: "C. Highlight", correct: false },
      { text: "D. High", correct: false }
    ]
  },

  {
    question: "2**5 in programming means?",
    answers: [
      { text: "A. 2 x 5", correct: false },
      { text: "B. 2 >= 5", correct: false },
      { text: "C. 2^5", correct: true },
      { text: "D. 2 / 5", correct: false }
    ]
  },

  {
    question: "CSS is used for...?",
    answers: [
      { text: "A. Styling", correct: true },
      { text: "B. Inserting image", correct: false },
      { text: "C. All of the above", correct: false },
      { text: "D. None of the above", correct: false }
    ]
  },

  {
    question: "Which language makes a website interactive?",
    answers: [
      { text: "CSS", correct: false },
      { text: "HTML", correct: false },
      { text: "JavaScript", correct: true },
      { text: "SQL", correct: false }
    ]
  },

  {
    question: "Which symbol is used for strict equality in JavaScript?",
    answers: [
      { text: "=", correct: false },
      { text: "==", correct: false },
      { text: "===", correct: true },
      { text: "!=", correct: false }
    ]
  }
];

const quizScreen = document.querySelector("#quiz-screen");
const resultsScreen = document.querySelector("#results-screen");
const questionCount = document.querySelector("#question-count");
const progressPercent = document.querySelector("#progress-percent");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const questionKicker = document.querySelector("#question-kicker");
const questionText = document.querySelector("#question-text");
const answerList = document.querySelector("#answer-list");
const answerFeedback = document.querySelector("#answer-feedback");
const nextButton = document.querySelector("#next-button");
const restartButton = document.querySelector("#restart-button");

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let currentAnswers = [];

// Mixes a copied answer list so the original questions stay unchanged.
function shuffleAnswers(answers) {
  const shuffledAnswers = [...answers];

  for (let index = shuffledAnswers.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledAnswers[index], shuffledAnswers[randomIndex]] = [
      shuffledAnswers[randomIndex],
      shuffledAnswers[index]
    ];
  }

  return shuffledAnswers;
}

// Shows the current question, its answer choices, and quiz progress.
function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  currentAnswers = shuffleAnswers(currentQuestion.answers);
  selectedAnswer = null;

  questionCount.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionKicker.textContent = `QUESTION ${String(currentQuestionIndex + 1).padStart(2, "0")}`;
  questionText.textContent = currentQuestion.question;

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressPercent.textContent = `${progress}% complete`;
  progressFill.style.width = `${progress}%`;
  progressTrack.setAttribute("aria-valuemax", questions.length);
  progressTrack.setAttribute("aria-valuenow", currentQuestionIndex + 1);

  answerList.innerHTML = "";
  currentAnswers.forEach((answer, index) => {
    const option = document.createElement("button");
    option.className = "answer-option";
    option.type = "button";
    option.setAttribute("aria-pressed", "false");
    option.dataset.answerIndex = index;
    option.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span><span>${answer.text}</span>`;
    option.addEventListener("click", chooseAnswer);
    answerList.append(option);
  });

  answerFeedback.textContent = "";
  answerFeedback.className = "answer-feedback";
  nextButton.disabled = true;
  nextButton.innerHTML = 'Next question <span class="button-arrow" aria-hidden="true">→</span>';
}

// Locks in one answer and gives immediate feedback.
function chooseAnswer(event) {
  if (selectedAnswer !== null) {
    return;
  }

  selectedAnswer = Number(event.currentTarget.dataset.answerIndex);
  const chosenOption = currentAnswers[selectedAnswer];
  const options = answerList.querySelectorAll(".answer-option");

  options.forEach((option, index) => {
    option.disabled = true;
    option.setAttribute("aria-pressed", String(index === selectedAnswer));

    if (currentAnswers[index].correct) {
      option.classList.add("is-answer");
    }
  });

  if (chosenOption.correct) {
    score += 1;
    answerFeedback.textContent = "That's right! Great job.";
    answerFeedback.classList.add("is-correct");
    options[selectedAnswer].classList.add("is-correct");
  } else {
    answerFeedback.textContent = "Not quite — the correct answer is highlighted.";
    answerFeedback.classList.add("is-incorrect");
    options[selectedAnswer].classList.add("is-incorrect");
  }

  nextButton.disabled = false;
  if (currentQuestionIndex === questions.length - 1) {
    nextButton.innerHTML = 'See your results <span class="button-arrow" aria-hidden="true">→</span>';
  }
}

// Moves to the next question or displays the final score.
function goToNextQuestion() {
  if (selectedAnswer === null) {
    return;
  }

  currentQuestionIndex += 1;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// Calculates and displays the score summary and a friendly message.
function showResults() {
  const percentage = Math.round((score / questions.length) * 100);
  const incorrectAnswers = questions.length - score;
  let message = "Every quiz is a chance to learn something new. Give it another go!";
  let title = "Keep that curiosity!";

  if (percentage === 100) {
    title = "Perfect score!";
    message = "Incredible work — you got every question right!";
  } else if (percentage >= 60) {
    title = "Nicely done!";
    message = "You know your stuff. A few more questions and you might ace it!";
  }

  document.querySelector("#result-title").textContent = title;
  document.querySelector("#result-message").textContent = message;
  document.querySelector("#score-percent").textContent = `${percentage}%`;
  document.querySelector("#correct-count").textContent = score;
  document.querySelector("#incorrect-count").textContent = incorrectAnswers;

  quizScreen.hidden = true;
  resultsScreen.hidden = false;
}

// Resets the score and starts a fresh round.
function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultsScreen.hidden = true;
  quizScreen.hidden = false;
  showQuestion();
}

nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);

showQuestion();