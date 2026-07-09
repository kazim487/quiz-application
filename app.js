document.addEventListener("DOMContentLoaded", () => {

  // ---------- ELEMENTS ----------
  const loginSection = document.getElementById("loginSection");
  const quizSection = document.getElementById("quizSection");
  const resultSection = document.getElementById("resultSection");

  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginError = document.getElementById("loginError");

  const questionText = document.getElementById("questionText");
  const questionCounter = document.getElementById("questionCounter");
  const optionsContainer = document.getElementById("optionsContainer");
  const nextBtn = document.getElementById("nextBtn");
  const submitBtn = document.getElementById("submitBtn");

  const scoreText = document.getElementById("scoreText");
  const restartBtn = document.getElementById("restartBtn");

  // ---------- QUIZ DATA ----------
  const quizQuestions = [
    {
      question: "What does HTML stand for?",
      options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HyperText Marketing Language", "Hyper Text Markup Leveler"],
      answer: 1
    },
    {
      question: "Which tag is used to link CSS file in HTML?",
      options: ["<css>", "<style>", "<link>", "<script>"],
      answer: 2
    },
    {
      question: "Which one is a JavaScript data type?",
      options: ["String", "Boolean", "Number", "All of the above"],
      answer: 3
    },
    {
      question: "Which CSS property changes text color?",
      options: ["font-color", "text-color", "color", "background-color"],
      answer: 2
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      options: ["<!-- -->", "//", "**", "##"],
      answer: 1
    }
  ];

  let currentQuestion = 0;
  let selectedOption = null;
  let score = 0;

  // ---------- LOGIN ----------
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      loginError.textContent = "Please enter a valid email address.";
      return;
    }

    if (password.length < 4) {
      loginError.textContent = "Password must be at least 4 characters.";
      return;
    }

    loginError.textContent = "";
    loginSection.classList.add("hidden");
    quizSection.classList.remove("hidden");
    loadQuestion();
  });

  // ---------- LOAD QUESTION ----------
  function loadQuestion() {
    selectedOption = null;
    const q = quizQuestions[currentQuestion];

    questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
    questionText.textContent = q.question;
    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
      const div = document.createElement("div");
      div.classList.add("option");
      div.textContent = option;
      div.addEventListener("click", () => selectOption(div, index));
      optionsContainer.appendChild(div);
    });

    if (currentQuestion === quizQuestions.length - 1) {
      nextBtn.classList.add("hidden");
      submitBtn.classList.remove("hidden");
    } else {
      nextBtn.classList.remove("hidden");
      submitBtn.classList.add("hidden");
    }
  }

  // ---------- SELECT OPTION ----------
  function selectOption(div, index) {
    document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
    div.classList.add("selected");
    selectedOption = index;
  }

  // ---------- NEXT BUTTON ----------
  nextBtn.addEventListener("click", () => {
    checkAnswer();
    currentQuestion++;
    loadQuestion();
  });

  // ---------- SUBMIT BUTTON ----------
  submitBtn.addEventListener("click", () => {
    checkAnswer();
    showResult();
  });

  // ---------- CHECK ANSWER ----------
  function checkAnswer() {
    if (selectedOption === quizQuestions[currentQuestion].answer) {
      score++;
    }
  }

  // ---------- SHOW RESULT ----------
  function showResult() {
    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} out of ${quizQuestions.length}`;
  }

  // ---------- RESTART ----------
  restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    resultSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
    emailInput.value = "";
    passwordInput.value = "";
  });

});