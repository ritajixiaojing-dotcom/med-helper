document.addEventListener('DOMContentLoaded', () => {
    // State
    let questions = [];
    let currentQuestionIndex = 0;
    let userAnswers = [];

    // DOM Elements
    const screens = {
        landing: document.getElementById('landing-screen'),
        quiz: document.getElementById('quiz-screen'),
        loading: document.getElementById('loading-screen'),
        result: document.getElementById('result-screen')
    };
    
    // Switch Screen Utility
    const showScreen = (screenName) => {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
            screen.classList.add('hidden');
        });
        
        setTimeout(() => {
            const activeScreen = screens[screenName];
            activeScreen.classList.remove('hidden');
            activeScreen.classList.add('active');
        }, 300); // Wait for fade out
    };

    // Initialize Quiz
    document.getElementById('start-btn').addEventListener('click', async () => {
        const btn = document.getElementById('start-btn');
        const originalText = btn.innerText;
        btn.innerText = "加载中...";
        btn.disabled = true;

        try {
            const res = await fetch('/api/questions');
            const data = await res.json();
            questions = data.questions;
            
            if(questions.length > 0) {
                currentQuestionIndex = 0;
                userAnswers = [];
                renderQuestion();
                showScreen('quiz');
            }
        } catch (error) {
            console.error("Failed to load questions", error);
            alert("网络干扰，请刷新重试。");
        } finally {
            btn.innerText = originalText;
            btn.disabled = false;
        }
    });

    const renderQuestion = () => {
        const q = questions[currentQuestionIndex];
        document.getElementById('question-title').innerText = q.title;
        
        // Progress
        const progressPercent = ((currentQuestionIndex) / questions.length) * 100;
        document.getElementById('progress-bar').style.width = `${progressPercent}%`;
        document.getElementById('progress-text').innerText = `${currentQuestionIndex + 1} / ${questions.length}`;

        // Options
        const grid = document.getElementById('options-grid');
        grid.innerHTML = '';
        
        q.options.forEach(opt => {
            const card = document.createElement('div');
            card.className = 'option-card';
            card.innerHTML = `
                <img src="${opt.image_url}" class="option-image" alt="${opt.label}">
                <div class="option-label">${opt.label}</div>
            `;
            
            card.addEventListener('click', () => handleOptionSelect(opt.id, card));
            grid.appendChild(card);
        });
    };

    const handleOptionSelect = (optionId, cardElement) => {
        // Prevent multiple clicks
        const grid = document.getElementById('options-grid');
        grid.style.pointerEvents = 'none';
        
        // Add visual feedback
        cardElement.style.borderColor = "var(--accent)";
        cardElement.style.transform = "scale(0.95)";

        setTimeout(() => {
            userAnswers.push(optionId);
            currentQuestionIndex++;
            grid.style.pointerEvents = 'all';
            
            if (currentQuestionIndex < questions.length) {
                renderQuestion();
            } else {
                fetchResult();
            }
        }, 400); // smooth tiny delay
    };

    const fetchResult = async () => {
        showScreen('loading');
        
        try {
            const res = await fetch('/api/result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ answers: userAnswers })
            });
            const resultData = await res.json();
            
            // Render Result
            document.getElementById('result-type').innerText = resultData.type;
            document.getElementById('result-desc').innerText = resultData.description;
            document.getElementById('result-image').src = resultData.image_url;
            
            setTimeout(() => {
                showScreen('result');
            }, 1500); // Artificial delay to make it feel like "analyzing"
            
        } catch (error) {
            console.error("Failed to fetch result", error);
            alert("读取潜意识失败，请重试。");
            showScreen('landing');
        }
    };

    document.getElementById('restart-btn').addEventListener('click', () => {
        showScreen('landing');
    });
});
