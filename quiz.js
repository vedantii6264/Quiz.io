// BACKGROUND PARTICLES ENGINE
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function initParticles() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for(let i=0; i<80; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5
        });
    }
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#D4AF37';
    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if(p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if(p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fill();
    });
    requestAnimationFrame(drawParticles);
}

// MOUSE GLOW EFFECT
const glow = document.getElementById('glow');
window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// CORE QUIZ LOGIC
const quizData = [
    { question: "Which protocol forms the core foundation of data communication for the WWW?", options: ["FTP", "HTTP", "SMTP", "SSH"], correct: 1 },
    { question: "In modern CSS, which property allows elements to span multiple columns effectively?", options: ["column-gap", "column-count", "grid-area", "flex-wrap"], correct: 1 },
    { question: "Which JavaScript method is primarily used for logging diagnostic info?", options: ["console.print()", "console.write()", "console.log()", "console.output()"], correct: 2 },
    { question: "What does DOM stand for in programmatic web manipulation?", options: ["Data Object Model", "Document Object Model", "Direct Object Management", "Digital Optimal Module"], correct: 1 },
    { question: "Which CSS Flexbox property defines alignment along the main axis?", options: ["align-items", "justify-content", "flex-direction", "align-content"], correct: 1 }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

function showPage(pageId) {
    document.querySelectorAll('.page-view').forEach(p => {
        p.classList.remove('active');
        p.style.display = 'none';
    });
    const activePage = document.getElementById(pageId);
    activePage.style.display = 'flex';
    setTimeout(() => activePage.classList.add('active'), 10);
    
    if (pageId === 'view-quiz') {
        resetState();
        loadQuestion();
    } else if (pageId === 'view-result') {
        animateResults();
    }
}

function resetState() {
    currentQuestionIndex = 0;
    score = 0;
    selectedOption = null;
}

function loadQuestion() {
    const data = quizData[currentQuestionIndex];
    selectedOption = null;
    document.getElementById('next-btn').disabled = true;
    
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    document.getElementById('question-counter').innerText = `Question ${currentQuestionIndex + 1}/5`;
    document.getElementById('progress-text').innerText = `${Math.round(progress)}%`;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    
    const quizBox = document.getElementById('quiz-box');
    quizBox.classList.remove('fade-in');
    void quizBox.offsetWidth;
    quizBox.classList.add('fade-in');

    document.getElementById('question-text').innerText = data.question;
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    data.options.forEach((option, index) => {
        const btn = document.createElement('div');
        btn.className = 'option-card p-6 md:p-8 rounded-3xl flex items-center gap-6 text-base md:text-xl font-medium cursor-pointer';
        btn.innerHTML = `
            <div class="flex-shrink-0 w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center font-bold text-sm bg-white/5">
                ${String.fromCharCode(65 + index)}
            </div>
            <span>${option}</span>
        `;
        btn.onclick = () => {
            selectedOption = index;
            document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
            btn.classList.add('selected');
            document.getElementById('next-btn').disabled = false;
        };
        container.appendChild(btn);
    });
}

function handleNext() {
    if (selectedOption === quizData[currentQuestionIndex].correct) score++;
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showPage('view-result');
    }
}

function animateResults() {
    const total = quizData.length;
    const accuracy = Math.round((score / total) * 100);
    document.getElementById('accuracy-val').innerText = accuracy + '%';
    
    const statusEl = document.getElementById('status-val');
    if (accuracy >= 80) {
        statusEl.innerText = 'ELITE';
        statusEl.style.color = '#10B981';
    } else if (accuracy >= 60) {
        statusEl.innerText = 'PRO';
        statusEl.style.color = '#D4AF37';
    } else {
        statusEl.innerText = 'RETRY';
        statusEl.style.color = '#B11226';
    }

    let count = 0;
    const scoreDisplay = document.getElementById('score-val');
    const interval = setInterval(() => {
        if (count >= score) {
            scoreDisplay.innerText = score;
            clearInterval(interval);
        } else {
            count++;
            scoreDisplay.innerText = count;
        }
    }, 200);
}

function resetQuiz() {
    showPage('view-quiz');
}

window.onload = () => {
    initParticles();
    drawParticles();
};

window.onresize = initParticles;