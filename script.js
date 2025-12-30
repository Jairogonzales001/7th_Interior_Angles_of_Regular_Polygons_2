// Interior Angles of Regular Polygons - Part 2
// Interactive lesson for MA.8.GR.1.6

// State management
let currentPhase = 1;
let exercisesCompleted = 0;
let independentScore = 0;
let independentAnswered = 0;
const totalIndependent = 10;

// Correct answers for independent practice
const independentAnswers = {
    1: 60,    // Equilateral triangle: 180/3 = 60°
    2: 90,    // Square: 360/4 = 90°
    3: 140,   // Nonagon (9): 1260/9 = 140°
    4: 150,   // 12-sided: 1800/12 = 150°
    5: 156,   // 15-sided: 2340/15 = 156°
    6: 160,   // 18-sided: 2880/18 = 160°
    7: 6,     // Each angle 120° → 6 sides (hexagon)
    8: 8,     // Each angle 135° → 8 sides (octagon)
    9: 10,    // Each angle 144° → 10 sides (decagon)
    10: 15    // Each angle 156° → 15 sides
};

// Problem descriptions for print results
const problemDescriptions = {
    1: "Equilateral triangle - each angle",
    2: "Square - each angle",
    3: "Regular nonagon (9) - each angle",
    4: "Regular 12-sided - each angle",
    5: "Regular 15-sided - each angle",
    6: "Regular 18-sided - each angle",
    7: "Each angle 120° - how many sides?",
    8: "Each angle 135° - how many sides?",
    9: "Each angle 144° - how many sides?",
    10: "Each angle 156° - how many sides?"
};

// Track student answers for printing
let studentAnswers = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEnterKeyListeners();
});

// Setup Enter key listeners for all input fields
function setupEnterKeyListeners() {
    // Guided Practice - Exercise 1
    document.getElementById('ex1-sum').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex1();
    });
    document.getElementById('ex1-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex1();
    });

    // Guided Practice - Exercise 2
    document.getElementById('ex2-sum').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex2();
    });
    document.getElementById('ex2-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex2();
    });

    // Guided Practice - Exercise 3
    document.getElementById('ex3-sum').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex3();
    });
    document.getElementById('ex3-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex3();
    });

    // Guided Practice - Exercise 4
    document.getElementById('ex4-sum').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep1Ex4();
    });
    document.getElementById('ex4-each').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkStep2Ex4();
    });

    // Independent Practice
    for (let i = 1; i <= 10; i++) {
        document.getElementById(`ind${i}-input`).addEventListener('keypress', function(e) {
            if (e.key === 'Enter') checkIndependent(i);
        });
    }
}

// Navigation functions
function nextPhase() {
    if (currentPhase < 5) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('completed');

        currentPhase++;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update final scores when entering phase 5
        if (currentPhase === 5) {
            updateFinalScores();
        }
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        document.getElementById(`phase${currentPhase}`).classList.remove('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.remove('active');

        currentPhase--;

        document.getElementById(`phase${currentPhase}`).classList.add('active');
        document.querySelector(`.phase-dot[data-phase="${currentPhase}"]`).classList.add('active');

        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function updateProgress() {
    const progress = ((currentPhase - 1) / 4) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${Math.round(progress)}%`;
}

// ========== Exercise 1: Regular Pentagon ==========
function checkStep1Ex1() {
    const input = document.getElementById('ex1-sum');
    const result = document.getElementById('ex1-result1');
    const step1 = document.getElementById('ex1-step1');
    const step2 = document.getElementById('ex1-step2');

    if (parseInt(input.value) === 540) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex1-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex1() {
    const input = document.getElementById('ex1-each');
    const result = document.getElementById('ex1-result2');
    const step2 = document.getElementById('ex1-step2');
    const step3 = document.getElementById('ex1-step3');

    if (parseInt(input.value) === 108) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 2: Regular Hexagon ==========
function checkStep1Ex2() {
    const input = document.getElementById('ex2-sum');
    const result = document.getElementById('ex2-result1');
    const step1 = document.getElementById('ex2-step1');
    const step2 = document.getElementById('ex2-step2');

    if (parseInt(input.value) === 720) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex2-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex2() {
    const input = document.getElementById('ex2-each');
    const result = document.getElementById('ex2-result2');
    const step2 = document.getElementById('ex2-step2');
    const step3 = document.getElementById('ex2-step3');

    if (parseInt(input.value) === 120) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 3: Regular Octagon ==========
function checkStep1Ex3() {
    const input = document.getElementById('ex3-sum');
    const result = document.getElementById('ex3-result1');
    const step1 = document.getElementById('ex3-step1');
    const step2 = document.getElementById('ex3-step2');

    if (parseInt(input.value) === 1080) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex3-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex3() {
    const input = document.getElementById('ex3-each');
    const result = document.getElementById('ex3-result2');
    const step2 = document.getElementById('ex3-step2');
    const step3 = document.getElementById('ex3-step3');

    if (parseInt(input.value) === 135) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// ========== Exercise 4: Regular Decagon ==========
function checkStep1Ex4() {
    const input = document.getElementById('ex4-sum');
    const result = document.getElementById('ex4-result1');
    const step1 = document.getElementById('ex4-step1');
    const step2 = document.getElementById('ex4-step2');

    if (parseInt(input.value) === 1440) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step1.classList.add('completed');
        step1.classList.remove('active');
        step2.classList.remove('hidden');
        step2.classList.add('visible', 'active');
        input.disabled = true;
        document.getElementById('ex4-each').focus();
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

function checkStep2Ex4() {
    const input = document.getElementById('ex4-each');
    const result = document.getElementById('ex4-result2');
    const step2 = document.getElementById('ex4-step2');
    const step3 = document.getElementById('ex4-step3');

    if (parseInt(input.value) === 144) {
        result.textContent = 'Correct!';
        result.className = 'result-badge correct';
        step2.classList.add('completed');
        step2.classList.remove('active');
        step3.classList.remove('hidden');
        step3.classList.add('visible', 'active');
        input.disabled = true;
    } else {
        result.textContent = 'Try again';
        result.className = 'result-badge incorrect';
        input.focus();
    }
}

// Complete exercise and move to next
function completeExercise(exerciseNum) {
    exercisesCompleted++;

    if (exerciseNum < 4) {
        document.getElementById(`exercise${exerciseNum}`).style.display = 'none';
        document.getElementById(`exercise${exerciseNum + 1}`).style.display = 'block';
    } else {
        // All exercises completed - enable continue button
        document.getElementById('phase3Next').disabled = false;
    }
}

// ========== Independent Practice ==========
function checkIndependent(problemNum) {
    const input = document.getElementById(`ind${problemNum}-input`);
    const result = document.getElementById(`ind${problemNum}-result`);
    const submitBtn = input.parentElement.querySelector('.submit-btn');

    if (input.disabled) return;

    const userAnswer = parseInt(input.value);
    const correctAnswer = independentAnswers[problemNum];

    studentAnswers[problemNum] = {
        answer: userAnswer,
        correct: userAnswer === correctAnswer,
        correctAnswer: correctAnswer
    };

    if (userAnswer === correctAnswer) {
        result.textContent = '✓';
        result.style.color = '#10b981';
        independentScore++;
    } else {
        result.textContent = '✗';
        result.style.color = '#ef4444';
    }

    input.disabled = true;
    submitBtn.disabled = true;
    independentAnswered++;

    // Update score display
    document.getElementById('independentScore').textContent = independentScore;

    // Check if all problems are completed
    if (independentAnswered === totalIndependent) {
        showFinalScore();
    }
}

function showFinalScore() {
    const finalScoreDiv = document.getElementById('finalScore');
    const finalScoreNumber = document.getElementById('finalScoreNumber');

    finalScoreNumber.textContent = `${independentScore}/${totalIndependent}`;
    finalScoreDiv.style.display = 'block';
    document.getElementById('phase4Next').disabled = false;
}

function updateFinalScores() {
    document.getElementById('finalIndScore').textContent = `${independentScore}/${totalIndependent}`;
    const overallScore = 4 + independentScore;
    document.getElementById('overallScore').textContent = `${overallScore}/14`;
}

// ========== Print Functions ==========
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    document.body.classList.remove('printing-worksheet');
}

function printResults() {
    // Populate print results
    const resultsContainer = document.getElementById('printIndependentResults');
    resultsContainer.innerHTML = '';

    for (let i = 1; i <= totalIndependent; i++) {
        const answer = studentAnswers[i];
        const div = document.createElement('div');
        div.className = `result-item ${answer && answer.correct ? 'correct' : 'incorrect'}`;

        if (answer) {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Your answer: ${answer.answer} ${answer.correct ? '✓' : '✗ (Correct: ' + answer.correctAnswer + ')'}</span>
            `;
        } else {
            div.innerHTML = `
                <span>${i}. ${problemDescriptions[i]}</span>
                <span>Not answered</span>
            `;
        }

        resultsContainer.appendChild(div);
    }

    const overallScore = 4 + independentScore;
    const percentage = Math.round((overallScore / 14) * 100);

    document.getElementById('printFinalScore').textContent = `${overallScore}/14`;
    document.getElementById('printPercentage').textContent = `${percentage}%`;

    document.body.classList.remove('printing-worksheet');
    window.print();
}

function restartLesson() {
    // Reset state
    currentPhase = 1;
    exercisesCompleted = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};

    // Reset UI - phases
    document.querySelectorAll('.content-card').forEach(card => card.classList.remove('active'));
    document.getElementById('phase1').classList.add('active');

    // Reset phase dots
    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index === 0) dot.classList.add('active');
    });

    // Reset exercises
    for (let i = 1; i <= 4; i++) {
        const exercise = document.getElementById(`exercise${i}`);
        exercise.style.display = i === 1 ? 'block' : 'none';

        // Reset steps
        for (let j = 1; j <= 3; j++) {
            const step = document.getElementById(`ex${i}-step${j}`);
            if (step) {
                step.classList.remove('completed', 'active');
                if (j === 1) {
                    step.classList.remove('hidden');
                    step.classList.add('visible', 'active');
                } else {
                    step.classList.add('hidden');
                    step.classList.remove('visible');
                }
            }
        }

        // Reset inputs
        const sumInput = document.getElementById(`ex${i}-sum`);
        const eachInput = document.getElementById(`ex${i}-each`);
        if (sumInput) {
            sumInput.value = '';
            sumInput.disabled = false;
        }
        if (eachInput) {
            eachInput.value = '';
            eachInput.disabled = false;
        }

        // Reset result badges
        const result1 = document.getElementById(`ex${i}-result1`);
        const result2 = document.getElementById(`ex${i}-result2`);
        if (result1) {
            result1.textContent = '';
            result1.className = 'result-badge';
        }
        if (result2) {
            result2.textContent = '';
            result2.className = 'result-badge';
        }
    }

    // Reset independent practice
    for (let i = 1; i <= totalIndependent; i++) {
        const input = document.getElementById(`ind${i}-input`);
        const result = document.getElementById(`ind${i}-result`);
        const submitBtn = input.parentElement.querySelector('.submit-btn');

        input.value = '';
        input.disabled = false;
        result.textContent = '';
        submitBtn.disabled = false;
    }

    // Reset scores and buttons
    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    // Reset progress
    updateProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
}
