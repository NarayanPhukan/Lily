// Quiz Questions - Customize these with your own questions!
const questions = [
    {
        question: "What is 5 + 3?",
        answers: ["7", "8", "9", "10"],
        correct: 1 // Index of correct answer (0-based)
    },
    {
        question: "What is the capital of France?",
        answers: ["London", "Paris", "Berlin", "Madrid"],
        correct: 1
    },
    {
        question: "What is 12 × 2?",
        answers: ["20", "22", "24", "26"],
        correct: 2
    },
    {
        question: "What is the largest planet in our solar system?",
        answers: ["Saturn", "Mars", "Jupiter", "Neptune"],
        correct: 2
    },
    {
        question: "What is 100 ÷ 5?",
        answers: ["15", "20", "25", "30"],
        correct: 1
    },
    {
        question: "What is the smallest prime number?",
        answers: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "What color do you get when you mix red and blue?",
        answers: ["Purple", "Orange", "Pink", "Brown"],
        correct: 0
    },
    {
        question: "What is 7 × 8?",
        answers: ["54", "56", "58", "60"],
        correct: 1
    },
    {
        question: "How many continents are there?",
        answers: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What is the square root of 64?",
        answers: ["6", "7", "8", "9"],
        correct: 2
    }
];

let currentQuestion = 0;
let selectedAnswer = null;

function startQuiz() {
    showScreen('quizScreen');
    loadQuestion();
}

function loadQuestion() {
    const question = questions[currentQuestion];
    document.getElementById('questionNum').textContent = currentQuestion + 1;
    document.getElementById('questionText').textContent = question.question;
    
    const answersContainer = document.getElementById('answersContainer');
    answersContainer.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.onclick = () => selectAnswer(index);
        answersContainer.appendChild(btn);
    });
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    selectedAnswer = null;
    document.getElementById('nextBtn').disabled = true;
}

function selectAnswer(index) {
    selectedAnswer = index;
    
    // Update button styles
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach((btn, idx) => {
        btn.classList.remove('selected');
        if (idx === index) {
            btn.classList.add('selected');
        }
    });
    
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    const question = questions[currentQuestion];
    
    if (selectedAnswer === question.correct) {
        // Correct answer
        currentQuestion++;
        
        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            // All questions answered correctly - play video in fullscreen
            const fullscreenContainer = document.createElement('div');
            fullscreenContainer.style.position = 'fixed';
            fullscreenContainer.style.top = '0';
            fullscreenContainer.style.left = '0';
            fullscreenContainer.style.width = '100%';
            fullscreenContainer.style.height = '100%';
            fullscreenContainer.style.zIndex = '99999';
            fullscreenContainer.style.backgroundColor = '#000';
            fullscreenContainer.style.display = 'flex';
            fullscreenContainer.style.alignItems = 'center';
            fullscreenContainer.style.justifyContent = 'center';
            fullscreenContainer.style.overflow = 'hidden';
            
            const fullscreenVideo = document.createElement('video');
            fullscreenVideo.src = 'black_bg.mp4';
            fullscreenVideo.style.width = '100%';
            fullscreenVideo.style.height = '100%';
            fullscreenVideo.style.objectFit = 'cover';
            fullscreenVideo.muted = true;
            fullscreenVideo.autoplay = true;
            
            fullscreenContainer.appendChild(fullscreenVideo);
            document.body.appendChild(fullscreenContainer);
            document.body.style.overflow = 'hidden';
            
            // Auto-exit fullscreen when video ends
            fullscreenVideo.addEventListener('ended', () => {
                fullscreenContainer.remove();
                document.body.style.overflow = 'auto';
                showScreen('resultScreen');
            });
        }
    } else {
        // Wrong answer
        showScreen('wrongScreen');
        document.getElementById('wrongMessage').textContent = 
            `That's not correct. The answer is: ${question.answers[question.correct]}`;
    }
}

function retryQuestion() {
    showScreen('quizScreen');
    selectedAnswer = null;
    document.getElementById('nextBtn').disabled = true;
    
    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));
}

function showScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // Show selected screen
    document.getElementById(screenId).classList.add('active');
}
