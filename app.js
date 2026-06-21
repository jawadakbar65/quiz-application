// 10 Technical JavaScript Questions
const quizData = [
    {
        question: "Which keyword is used to declare a block-scoped variable in JavaScript?",
        options: ["var", "let", "constant", "define"],
        correct: 1
    },
    {
        question: "Which of the following is the strict equality operator?",
        options: ["=", "==", "===", "!=="],
        correct: 2
    },
    {
        question: "Which method is used to add a new element to the end of an array?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        correct: 1
    },
    {
        question: "What is the correct file extension for JavaScript files?",
        options: [".java", ".javascript", ".js", ".script"],
        correct: 2
    },
    {
        question: "How do you write a multi-line comment in JavaScript?",
        options: ["// comment", "/* comment */", "<!-- comment -->", "** comment **"],
        correct: 1
    },
    {
        question: "What is the output of 'typeof NaN' in JavaScript?",
        options: ["undefined", "object", "string", "number"],
        correct: 3
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Object Mode", "Document Oriented Media", "Digital Object Model"],
        correct: 0
    },
    {
        question: "Which loop is guaranteed to execute at least once?",
        options: ["for loop", "while loop", "do...while loop", "foreach loop"],
        correct: 2
    },
    {
        question: "How can you completely clear all data from the browser's local storage?",
        options: ["localStorage.clear()", "localStorage.removeItem()", "localStorage.delete()", "localStorage.reset()"],
        correct: 0
    },
    {
        question: "Which built-in method parses a string representation of JSON data into an object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"],
        correct: 1
    }
];

// DOM Element Selectors
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const qCountText = document.getElementById("q-count");
const timeLeftText = document.getElementById("time-left");
const progressLine = document.getElementById("progress-line");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("next-btn");
const scoreDetails = document.getElementById("score-details");
const percentageText = document.getElementById("percentage-text");

let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
const totalTime = 15; // 15 seconds per question
let timeLeft = totalTime;

// Start Quiz Session
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

// Display Question and Options
function showQuestion() {
    resetState();
    let currentQuestion = quizData[currentQuestionIndex];
    
    qCountText.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    questionText.innerText = currentQuestion.question;
    
    // Update Progress Bar UI
    progressLine.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;

    // Render Option Buttons
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("div");
        button.innerText = option;
        button.classList.add("option");
        button.addEventListener("click", () => selectOption(button, index));
        optionsBox.appendChild(button);
    });

    startTimer();
}

// Clear old intervals and states
function resetState() {
    clearInterval(timerInterval);
    timeLeft = totalTime;
    timeLeftText.innerText = timeLeft;
    nextBtn.classList.add("hidden");
    optionsBox.innerHTML = "";
}

// Countdown handler
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftText.innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeOutAction(); // Handle scenario if user answers nothing
        }
    }, 1000);
}

// Handle User Answer Pick
function selectOption(selectedBtn, index) {
    clearInterval(timerInterval); // Lock time
    let correctIndex = quizData[currentQuestionIndex].correct;

    // Increment backend score if selection matches, but do not show right/wrong colors to user
    if (index === correctIndex) {
        score++;
    }

    // Visually highlight only the clicked choice as "selected"
    selectedBtn.classList.add("selected");

    // Block clicking other options
    Array.from(optionsBox.children).forEach(button => {
        button.classList.add("disabled");
    });

    nextBtn.classList.remove("hidden");
}

// Auto transition flow if time runs out
function timeOutAction() {
    // Lock choices down
    Array.from(optionsBox.children).forEach(button => {
        button.classList.add("disabled");
    });
    nextBtn.classList.remove("hidden");
}

// Next Button Handler
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Final Scoreboard calculations
function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    let percentage = (score / quizData.length) * 100;
    
    scoreDetails.innerText = `You answered ${score} out of ${quizData.length} questions correctly.`;
    percentageText.innerText = `${percentage}%`;
}

// Bootstrap Initialization
window.onload = startQuiz;