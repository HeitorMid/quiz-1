const questions = [
    {
        question: "qual é o nome do protagonista de dragon ball?",
        answers: [
            { id: 1, text: "gohan", correct:false},
            { id: 2, text: "goku", correct: true},
            { id: 3, text: "vegeta", correct:false},
            { id: 4, text: "piccolo", correct:false},

        ],
    },
    {
        question: "qual a raça do vegeta?",
        answers: [
            { id: 1, text: "anjo", correct:false},
            { id: 2, text: "humano", correct: false},
            { id: 3, text: "sayajin", correct:true},
            { id: 4, text: "android", correct:false},

        ],
    },
    {
        question: "Quem é o principal vilão na saga de Freeza? ",
        answers: [
            { id: 1, text: "cell", correct:false},
            { id: 2, text: "majin buu", correct: false},
            { id: 3, text: "vegeta", correct:false},
            { id: 4, text: "freeza", correct:true},

        ],
    },
    {
        question: "Qual é a forma final de Frieza, após sua transformação? ",
        answers: [
            { id: 1, text: "terceira forma", correct:false},
            { id: 2, text: "primeira forma", correct: false},
            { id: 3, text: "golden freeza", correct:false},
            { id: 4, text: "freeza black", correct:true},

        ],
    },
    {
        question: " Qual é a técnica de Goku que envolve a concentração de energia em suas mãos e a libera em forma de rajada? ",
        answers: [
            { id: 1, text: "kamehameha", correct:true},
            { id: 2, text: "destructo disk", correct:false},
            { id: 3, text: "genki-dama", correct:false},
            { id: 4, text: "final flash", correct:false},

        ],
    },
    {
        question: "Qual é o planeta natal de Vegeta? ",
        answers: [
            { id: 1, text: "marte", correct:false},
            { id: 2, text: "terra", correct:false},
            { id: 3, text: "namek", correct:false},
            { id: 4, text: "planeta vegeta", correct:true},

        ],
    },
    {
        question: "Quem é o mentor de Gohan durante sua infância? ",
        answers: [
            { id: 1, text: "mestre kame", correct:false},
            { id: 2, text: "piccolo", correct: true},
            { id: 3, text: "whis", correct:false},
            { id: 4, text: "kami-sama", correct:false},

        ],
    },
    {
        question: "Qual é o nome da fusão metamoro entre Goku e Vegeta? ",
        answers: [
            { id: 1, text: "trunks", correct:false},
            { id: 2, text: "gogeta", correct: true},
            { id: 3, text: "vegetto", correct:false},
            { id: 4, text: "gotenks", correct:false},

        ],
    },
    {
        question: "Qual é o nome do filho mais novo de Goku? ",
        answers: [
            { id: 1, text: "goten", correct:true},
            { id: 2, text: "krillin", correct: false},
            { id: 3, text: "maicon", correct:false},
            { id: 4, text: "gohan", correct:false},

        ],
    },
    {
        question: "Quem é o príncipe dos Saiyajins?",
        answers: [
            { id: 1, text: "bardock", correct:false},
            { id: 2, text: "rei vegeta", correct: false},
            { id: 3, text: "vegeta", correct:true},
            { id: 4, text: "nappa", correct:false},

        ],
    },
    {
        question: " Qual a transformação mais forte de goku?",
        answers: [
            { id: 1, text: "super sayajin blue", correct:false},
            { id: 2, text: "super sayajin god", correct: false},
            { id: 3, text: "instinto superior", correct:true},
            { id: 4, text: "super sayajin 5", correct:false},

        ],
    },
    {
        question: " Qual a técnica mais icônica de Piccolo? ",
        answers: [
            { id: 1, text: "assimilação", correct:false},
            { id: 2, text: "teletransporte", correct: false},
            { id: 3, text: "explosão especial", correct:false},
            { id: 4, text: "makankosappo", correct:true},

        ],
    },
    {
        question: "Goku vs Naruto, quem ganharia?",
        answers: [
            { id: 1, text: "goku, com dificuldades", correct:false},
            { id: 2, text: "goku, com facilidade", correct: true},
            { id: 3, text: "naruto, ele claramente é mais forte", correct:false},
            { id: 4, text: "naruto, mas seria uma luta dificil", correct:false},

        ],
    },
    {
        question: "quantas transformações goku tem ?",
        answers: [
            { id: 1, text: "14", correct:false},
            { id: 2, text: "11", correct: true},
            { id: 3, text: "8", correct:false},
            { id: 4, text: "2", correct:false},

        ],
    },
    {
        question: " Quem matou o Kuririn pela a primeira vez?",
        answers: [
            { id: 1, text: "freeza", correct:false},
            { id: 2, text: "majin buu", correct: false},
            { id: 3, text: "tamborine", correct:true},
            { id: 4, text: "piccolo", correct:false},
        ],
    },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);

    button.dataset.id = answer.id;

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();