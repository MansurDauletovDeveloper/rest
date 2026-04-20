function resetColors(quizId) {
    document.querySelectorAll(`#${quizId} input[type="radio"]`).forEach(el => {
        el.parentElement.style.color = '';
        el.parentElement.style.fontWeight = '';
        el.parentElement.style.textShadow = '';
    });
}

function checkVocabQuiz() {
    const gaps = [];
    for(let i=1; i<=10; i++) {
        const el = document.getElementById(`v_gap${i}`);
        if(el) {
            gaps.push(el.value.trim().toLowerCase());
            el.style.color = '';
            el.style.borderBottomColor = '';
        }
    }

    const answers = [
        'syntax', 'variable', 'compile', 'debug', 'algorithm', 
        'framework', 'database', 'api', 'backend', 'frontend'
    ];

    let score = 0;
    for(let i=0; i<10; i++) {
        const el = document.getElementById(`v_gap${i+1}`);
        if(el && gaps[i] === answers[i]) {
            score++;
            el.style.color = '#00FF66';
            el.style.borderBottomColor = '#00FF66';
        } else if(el) {
            el.style.color = '#FF00E6';
            el.style.borderBottomColor = '#FF00E6';
        }
    }

    const resultText = document.getElementById('vocab-quiz-result');
    if (score === 10) {
        resultText.style.color = '#00FF66';
        resultText.innerHTML = `> LEXICON VERIFIED: 100% [ ${score}/10 ]`;
    } else {
        resultText.style.color = '#FF00E6';
        resultText.innerHTML = `> ERROR: ONLY ${score}/10 LEXICON MATCHES.`;
    }
}

function checkVideoQuiz() {
    resetColors('video-quiz');
    const correctAnswers = {
        vid_q1: 'b',
        vid_q2: 'a',
        vid_q3: 'b',
        vid_q4: 'true',
        vid_q5: 'true',
        vid_q6: 'false',
        vid_q7: 'false',
        vid_q8: 'a',
        vid_q9: 'false',
        vid_q10: 'true'
    };

    let score = 0;
    let total = Object.keys(correctAnswers).length;

    for (let key in correctAnswers) {
        // Find checked button specifically inside video-quiz by exact name
        const selected = document.querySelector(`#video-quiz input[name="${key}"]:checked`);
        if (selected && selected.value === correctAnswers[key]) {
            score++;
            selected.parentElement.style.color = '#00FF66';
            selected.parentElement.style.fontWeight = 'bold';
            selected.parentElement.style.textShadow = '0 0 10px #00FF66';
        } else if (selected && selected.value !== correctAnswers[key]) {
            selected.parentElement.style.color = '#FF00E6';
        }
    }

    const resultText = document.getElementById('video-quiz-result');
    if (score === total) {
        resultText.style.color = '#00FF66';
        resultText.innerHTML = `> ANALYSIS COMPLETE: 100% ACCURACY [ ${score}/${total} ]`;
    } else {
        resultText.style.color = '#FF00E6';
        resultText.innerHTML = `> ANALYSIS FAILED: ${score}/${total}.`;
    }
}

function checkReadingQuiz() {
    resetColors('reading-quiz');
    const correctAnswers = {
        read_q1: 'false',
        read_q2: 'true',
        read_q3: 'ng',
        read_q4: 'true',
        read_q5: 'false',
        read_q6: 'false',
        read_q7: 'true',
        read_q8: 'ng',
        read_q9: 'ng',
        read_q10: 'false'
    };

    let score = 0;
    let total = Object.keys(correctAnswers).length;

    for (let key in correctAnswers) {
        const selected = document.querySelector(`#reading-quiz input[name="${key}"]:checked`);
        if (selected && selected.value === correctAnswers[key]) {
            score++;
            selected.parentElement.style.color = '#00FF66';
            selected.parentElement.style.fontWeight = 'bold';
            selected.parentElement.style.textShadow = '0 0 10px #00FF66';
        } else if (selected && selected.value !== correctAnswers[key]) {
            selected.parentElement.style.color = '#FF00E6';
        }
    }

    const resultText = document.getElementById('reading-quiz-result');
    if (score === total) {
        resultText.style.color = '#00FF66';
        resultText.innerHTML = `> DECRYPTION COMPLETE: 100% ACCURACY [ ${score}/${total} ]`;
    } else {
        resultText.style.color = '#FF00E6';
        resultText.innerHTML = `> DECRYPTION FAILED: ${score}/${total}.`;
    }
}

function checkSynthesisQuiz() {
    const gaps = [];
    for(let i=1; i<=10; i++) {
        const el = document.getElementById(`c_gap${i}`);
        gaps.push(el.value.trim().toLowerCase());
        el.style.color = '';
        el.style.borderBottomColor = '';
    }

    const answers = [
        'frontend', 'backend', 'api', 'database', 'debug',
        'algorithm', 'syntax', 'variable', 'compile', 'framework'
    ];

    let score = 0;
    for(let i=0; i<10; i++) {
        const el = document.getElementById(`c_gap${i+1}`);
        if(gaps[i] === answers[i]) {
            score++;
            el.style.color = '#00FF66';
            el.style.borderBottomColor = '#00FF66';
        } else {
            el.style.color = '#FF00E6';
            el.style.borderBottomColor = '#FF00E6';
        }
    }

    const resultText = document.getElementById('synthesis-quiz-result');
    if (score === 10) {
        resultText.style.color = '#00FF66';
        resultText.innerHTML = `> RESTORATION COMPLETE: ALL FRAGMENTS RECOVERED [ ${score}/10 ]`;
    } else {
        resultText.style.color = '#FF00E6';
        resultText.innerHTML = `> RESTORATION ERROR: ONLY ${score}/10 FRAGMENTS MATCH.`;
    }
}

// Smooth scrolling and matrix hover effect on nav
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});
