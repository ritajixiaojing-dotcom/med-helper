const QUESTIONS = [
    {
        id: 1,
        title: "如果你要进行一次没有终点的旅行，你希望眼前的风景是：",
        options: [
            { id: "1A", image_url: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "在这片神秘的森林中，只有萤火虫与你为伴。", traits: {I: 2, N: 1} },
            { id: "1B", image_url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "阳光明媚的海滩，周围有欢笑的人群和海浪声。", traits: {E: 2, S: 1} },
            { id: "1C", image_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "寂静而孤高的雪山之巅，空气清冷而纯粹。", traits: {I: 1, T: 2} }
        ]
    },
    {
        id: 2,
        title: "闭上眼睛，哪种元素最能代表你内心的能量？",
        options: [
            { id: "2A", image_url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "水：包容、平静，却能在不经意间穿透岩石。", traits: {F: 2, I: 1} },
            { id: "2B", image_url: "https://images.unsplash.com/photo-1498843053639-170ff2122f35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "火：热烈、闪耀，能够点燃周围的一切。", traits: {E: 2, P: 1} },
            { id: "2C", image_url: "https://images.unsplash.com/photo-1515091943-9d5c0ad475af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "晶石：坚固、折射光芒，有着完美的理性结构。", traits: {T: 2, J: 1} }
        ]
    },
    {
        id: 3,
        title: "在一场奇幻梦境中，哪只动物向你走来并指引你前方？",
        options: [
            { id: "3A", image_url: "https://images.unsplash.com/photo-1549480017-d76466a4b8e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "凝视着你的夜枭，似乎看穿了所有的秘密。", traits: {N: 2, I: 1} },
            { id: "3B", image_url: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "向你飞奔而来的狗狗，眼中充满着无条件的信任。", traits: {F: 2, E: 1} },
            { id: "3C", image_url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", label: "在月光下轻盈漫步的黑猫，神秘而独立。", traits: {P: 2, N: 1} }
        ]
    }
];

const RESULTS = [
    {
        type: "吟游诗人 (The Bard)",
        condition: (t) => (t.E || 0) > (t.I || 0) && (t.F || 0) > (t.T || 0),
        description: "你就像一位热情的吟游诗人，用火一般的热情和如水般的包容感染着周围的人。你喜欢分享快乐，对生活充满好奇。无论是阳光下的海滩还是喧闹的人群，都是你展现魅力的舞台。",
        image_url: "https://images.unsplash.com/photo-1460337837775-8120e0350ec4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        type: "静谧守望者 (The Silent Sentinel)",
        condition: (t) => (t.I || 0) >= (t.E || 0) && (t.T || 0) > (t.F || 0),
        description: "你拥有如雪山般高冷、如晶石般理性的灵魂。你习惯在黑暗中独自思考，比起热闹的聚会，你更偏爱与自己的思想对话。你有看透事物本质的洞察力。",
        image_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        type: "梦境先知 (The Dream Oracle)",
        condition: (t) => (t.I || 0) >= (t.E || 0) && (t.N || 0) > (t.S || 0),
        description: "你是一位直觉敏锐的梦境先知。你常常沉浸在自己的内心世界中，感知着神秘的力量。相比于严谨的逻辑，你更相信你的直觉和那一瞬间的灵光乍现。",
        image_url: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        type: "自由探险家 (The Free Explorer)",
        condition: (t) => true,
        description: "你是一个不喜欢被定义的人，充满了多面性。你有炽热的一面，偶尔也能展现出静谧的冷光。整个世界对你来说都是一场有趣的冒险，你随时准备好拥抱新的变化。",
        image_url: "https://images.unsplash.com/photo-1476610287331-b711a62d4957?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

function calculateResult(answers) {
    const userTraits = {E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0};
    answers.forEach(ansId => {
        for(let q of QUESTIONS) {
            for(let opt of q.options) {
                if(opt.id === ansId) {
                    for(let trait in opt.traits) {
                        userTraits[trait] += opt.traits[trait];
                    }
                }
            }
        }
    });

    for(let res of RESULTS) {
        if(res.condition(userTraits)) {
            return {
                type: res.type,
                description: res.description,
                image_url: res.image_url
            };
        }
    }
    return null;
}

document.addEventListener('DOMContentLoaded', () => {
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
        }, 300);
    };

    // Initialize Quiz
    document.getElementById('start-btn').addEventListener('click', () => {
        currentQuestionIndex = 0;
        userAnswers = [];
        renderQuestion();
        showScreen('quiz');
    });

    const renderQuestion = () => {
        const q = QUESTIONS[currentQuestionIndex];
        document.getElementById('question-title').innerText = q.title;
        
        // Progress
        const progressPercent = ((currentQuestionIndex) / QUESTIONS.length) * 100;
        document.getElementById('progress-bar').style.width = `${progressPercent}%`;
        document.getElementById('progress-text').innerText = `${currentQuestionIndex + 1} / ${QUESTIONS.length}`;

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
        const grid = document.getElementById('options-grid');
        grid.style.pointerEvents = 'none';
        
        cardElement.style.borderColor = "var(--accent)";
        cardElement.style.transform = "scale(0.95)";

        setTimeout(() => {
            userAnswers.push(optionId);
            currentQuestionIndex++;
            grid.style.pointerEvents = 'all';
            
            if (currentQuestionIndex < QUESTIONS.length) {
                renderQuestion();
            } else {
                showResult();
            }
        }, 400); 
    };

    const showResult = () => {
        showScreen('loading');
        
        const resultData = calculateResult(userAnswers);
        
        // Render Result
        document.getElementById('result-type').innerText = resultData.type;
        document.getElementById('result-desc').innerText = resultData.description;
        document.getElementById('result-image').src = resultData.image_url;
        
        setTimeout(() => {
            showScreen('result');
        }, 1500); // Artificial analyzing delay
    };

    document.getElementById('restart-btn').addEventListener('click', () => {
        showScreen('landing');
    });
});
