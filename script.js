const questions = [
  {
    question: "What is the tallest building in the world?",
    answers: [
      { text: "Shanghai Tower", correct: false },
      { text: "Burj Khalifa", correct: true },
      { text: "One World Trade Center", correct: false },
      { text: "Petronas Towers", correct: false }
    ]
  },
  {
    question: "Which is the largest planet in our Solar System?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Saturn", correct: false },
      { text: "Neptune", correct: false }
    ]
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: [
      { text: "William Shakespeare", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "Mark Twain", correct: false },
      { text: "Jane Austen", correct: false }
    ]
  },
  {
    question: "What is the capital of Japan?",
    answers: [
      { text: "Beijing", correct: false },
      { text: "Seoul", correct: false },
      { text: "Tokyo", correct: true },
      { text: "Osaka", correct: false }
    ]
  },
  {
    question: "Which element has the chemical symbol 'O'?",
    answers: [
      { text: "Oxygen", correct: true },
      { text: "Osmium", correct: false },
      { text: "Oganesson", correct: false },
      { text: "Oxide", correct: false }
    ]
  },
  {
    question: "What is the fastest land animal?",
    answers: [
      { text: "Cheetah", correct: true },
      { text: "Lion", correct: false },
      { text: "Horse", correct: false },
      { text: "Gazelle", correct: false }
    ]
  },
  {
    question: "Which ocean is the largest?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false }
    ]
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Pablo Picasso", correct: false },
      { text: "Vincent van Gogh", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Claude Monet", correct: false }
    ]
  },
  {
    question: "What is the smallest prime number?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false }
    ]
  },
  {
    question: "Which country is known as the Land of the Rising Sun?",
    answers: [
      { text: "China", correct: false },
      { text: "Japan", correct: true },
      { text: "Thailand", correct: false },
      { text: "India", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const resultContainer = document.getElementById("result");
const reviewContainer = document.getElementById("review");

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  nextButton.style.display = "none";
  restartButton.style.display = "none";
  resultContainer.textContent = "";
  reviewContainer.style.display = "none";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(button, answer));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(button, answer) {
  const correct = answer.correct;
  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === questions[currentQuestionIndex].answers.find(a => a.correct).text) {
      btn.classList.add("correct");
    }
  });

  userAnswers.push({
    question: questions[currentQuestionIndex].question,
    selected: answer.text,
    correct: questions[currentQuestionIndex].answers.find(a => a.correct).text
  });

  nextButton.style.display = "block";
}

function showResult() {
  resetState();
  questionElement.textContent = "Quiz Completed!";
  const percentage = Math.round((score / questions.length) * 100);
  resultContainer.textContent = `Your Score: ${percentage}%`;
  reviewContainer.innerHTML = "<h3>Review Answers:</h3>";
  userAnswers.forEach((ans, index) => {
    reviewContainer.innerHTML += `<p><strong>Q${index + 1}: ${ans.question}</strong><br>
      Your answer: ${ans.selected}<br>
      Correct answer: ${ans.correct}</p>`;
  });
  reviewContainer.style.display = "block";
  restartButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", startQuiz);

startQuiz();