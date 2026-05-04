/* =============================================================
   BigPlanetarium – quiz.js
   Description: Interactive space knowledge quiz for explore.html.
   Accessibility:
     - aria-live regions announce question/feedback changes
     - Buttons disabled after answering (no accidental re-clicks)
     - Progress bar updated with aria-valuenow
     - Score announced via polite live region
   ============================================================= */

(function () {
  "use strict";

  /* ---- Quiz data ---- */
  var questions = [
    {
      q:       "What is the largest planet in our Solar System?",
      answers: ["Saturn", "Jupiter", "Uranus", "Neptune"],
      correct: 1,                       // index of correct answer
      explain: "Jupiter is the largest planet, so massive it could fit all other planets inside it!"
    },
    {
      q:       "How many moons does Mars have?",
      answers: ["0", "1", "2", "4"],
      correct: 2,
      explain: "Mars has two small moons: Phobos and Deimos."
    },
    {
      q:       "Which planet is known as the 'Red Planet'?",
      answers: ["Venus", "Mercury", "Jupiter", "Mars"],
      correct: 3,
      explain: "Mars gets its reddish colour from iron oxide (rust) on its surface."
    },
    {
      q:       "Approximately how long does light from the Sun take to reach Earth?",
      answers: ["8 minutes", "8 seconds", "8 hours", "1 day"],
      correct: 0,
      explain: "Sunlight takes about 8 minutes and 20 seconds to travel 150 million km to Earth."
    },
    {
      q:       "What is at the centre of the Milky Way?",
      answers: [
        "A neutron star",
        "A supermassive black hole",
        "The Sun",
        "A nebula"
      ],
      correct: 1,
      explain: "Sagittarius A* is a supermassive black hole with a mass ~4 million times that of the Sun."
    }
  ];

  /* ---- DOM references ---- */
  var questionEl   = document.getElementById("quizQuestion");
  var answersEl    = document.getElementById("quizAnswers");
  var feedbackEl   = document.getElementById("quizFeedback");
  var nextBtn      = document.getElementById("quizNextBtn");
  var restartBtn   = document.getElementById("quizRestartBtn");
  var scoreEl      = document.getElementById("quizScore");
  var progressBar  = document.getElementById("quizProgressBar");
  var progressText = document.getElementById("quizProgressText");

  // Exit if quiz elements don't exist (page isn't explore.html)
  if (!questionEl) return;

  /* ---- State ---- */
  var current    = 0;
  var score      = 0;
  var answered   = false;

  /* ---- Functions ---- */

  // Render the current question and answer buttons
  function renderQuestion() {
    var item = questions[current];
    answered = false;

    // Update progress bar
    var pct = Math.round((current / questions.length) * 100);
    progressBar.style.width    = pct + "%";
    progressBar.setAttribute("aria-valuenow", pct);
    progressText.textContent   = "Question " + (current + 1) + " of " + questions.length;

    // Set question text (announced by aria-live on the element)
    questionEl.textContent = item.q;

    // Clear previous answers and feedback
    answersEl.innerHTML    = "";
    feedbackEl.textContent = "";

    // Hide next/restart buttons
    nextBtn.hidden    = true;
    restartBtn.hidden = true;
    scoreEl.hidden    = true;

    // Create answer buttons
    item.answers.forEach(function (answer, idx) {
      var btn = document.createElement("button");
      btn.className   = "quiz-answer-btn";
      btn.textContent = answer;
      // Each button has a unique accessible label
      btn.setAttribute("aria-label", "Answer: " + answer);
      btn.addEventListener("click", function () {
        handleAnswer(idx, btn, item);
      });
      answersEl.appendChild(btn);
    });
  }

  // Handle user's answer selection
  function handleAnswer(selectedIdx, selectedBtn, item) {
    if (answered) return; // Prevent answering twice
    answered = true;

    var isCorrect = selectedIdx === item.correct;

    // Disable all buttons after answering
    var allBtns = answersEl.querySelectorAll(".quiz-answer-btn");
    allBtns.forEach(function (b) {
      b.disabled = true;
    });

    // Highlight correct and incorrect
    allBtns[item.correct].classList.add("correct");
    if (!isCorrect) {
      selectedBtn.classList.add("incorrect");
    }

    // Update score
    if (isCorrect) {
      score++;
      feedbackEl.textContent = "✅ Correct! " + item.explain;
      feedbackEl.style.color = "#2ecc71";
    } else {
      feedbackEl.textContent = "❌ Not quite. " + item.explain;
      feedbackEl.style.color = "#e74c3c";
    }

    // Show next or finish button
    if (current < questions.length - 1) {
      nextBtn.hidden = false;
    } else {
      showScore();
    }
  }

  // Show final score
  function showScore() {
    // Update progress bar to 100%
    progressBar.style.width = "100%";
    progressBar.setAttribute("aria-valuenow", 100);
    progressText.textContent = "Quiz complete!";

    // Build score message
    var pct     = Math.round((score / questions.length) * 100);
    var message = "";
    if (pct === 100)          { message = "🏆 Perfect score! You're a space expert!"; }
    else if (pct >= 80)       { message = "🚀 Excellent! Almost perfect!"; }
    else if (pct >= 60)       { message = "⭐ Good effort! Keep exploring!"; }
    else                      { message = "🌙 Keep learning — space is vast!"; }

    scoreEl.innerHTML =
      "<p class='quiz-score-number'>" + score + " / " + questions.length + "</p>" +
      "<p>" + message + "</p>";

    scoreEl.hidden    = false;
    nextBtn.hidden    = true;
    restartBtn.hidden = false;
  }

  // Restart the quiz from the beginning
  function restartQuiz() {
    current  = 0;
    score    = 0;
    answered = false;
    renderQuestion();
  }

  /* ---- Event listeners ---- */
  nextBtn.addEventListener("click", function () {
    current++;
    renderQuestion();
  });

  restartBtn.addEventListener("click", restartQuiz);

  /* ---- Start quiz ---- */
  renderQuestion();

})();