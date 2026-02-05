// Создание волшебных частичек
function createMagicParticles() {
    const container = document.getElementById('magicParticles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 3}s`;
        particle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
        particle.style.width = `${Math.random() * 10 + 5}px`;
        particle.style.height = particle.style.width;
        container.appendChild(particle);
    }
}

// Глобальные переменные
let magicUser = null;
let currentMagicTest = null;
let magicAnswers = [];
let currentQuestion = 0;

// Данные волшебных тестов
const magicTests = {
    mood: {
        id: 'mood',
        title: "🌈 Тест 'Радуга Настроений'",
        description: "Определи свои эмоции и научись ими управлять!",
        questions: [
            {
                text: "Когда я просыпаюсь утром, я обычно чувствую...",
                options: [
                    { text: "🦄 Бодрость и готовность к приключениям!", value: 0 },
                    { text: "🌸 Спокойствие и умиротворение", value: 1 },
                    { text: "🌧 Немного сонливости, но это проходит", value: 2 },
                    { text: "😔 Тяжесть и нежелание вставать", value: 3 }
                ]
            },
            {
                text: "На уроках я чаще всего чувствую...",
                options: [
                    { text: "🎯 Интерес и увлеченность", value: 0 },
                    { text: "📝 Сосредоточенность на заданиях", value: 1 },
                    { text: "⏰ Нетерпение, когда урок затягивается", value: 2 },
                    { text: "😴 Скуку и усталость", value: 3 }
                ]
            },
            {
                text: "Когда у меня что-то не получается, я...",
                options: [
                    { text: "✨ Пробую снова, как настоящий волшебник!", value: 0 },
                    { text: "🤔 Ищу другой способ решения", value: 1 },
                    { text: "😟 Расстраиваюсь, но потом беру себя в руки", value: 2 },
                    { text: "😞 Отчаиваюсь и бросаю попытки", value: 3 }
                ]
            }
        ],
        interpretScore: (score) => {
            if (score <= 3) return "🎉 Ты - Радужный Оптимист! Твоё настроение всегда на высоте!";
            if (score <= 6) return "🌟 Ты - Уравновешенный Волшебник! Ты умеешь управлять эмоциями!";
            if (score <= 9) return "🌙 Ты - Чувствительная Душа! Иногда тебе нужна поддержка!";
            return "💖 Ты - Искренний Мечтатель! Твои эмоции глубоки и важны!";
        }
    },
    unicorn: {
        id: 'unicorn',
        title: "🦄 Тест 'Поиск Внутреннего Единорога'",
        description: "Открой, какой волшебный единорог живет в твоем сердце!",
        questions: [
            {
                text: "Какое магическое умение ты хотел бы иметь?",
                options: [
                    { text: "🌈 Создавать радуги и свет", value: 0 },
                    { text: "✨ Освещать путь в темноте", value: 1 },
                    { text: "🌸 Выращивать волшебные цветы", value: 2 },
                    { text: "💫 Летать по ночному небу", value: 3 }
                ]
            },
            {
                text: "Какой твой любимый способ помогать другим?",
                options: [
                    { text: "🎨 Вдохновлять на творчество", value: 0 },
                    { text: "🤝 Поддерживать в трудную минуту", value: 1 },
                    { text: "🎯 Помогать достигать целей", value: 2 },
                    { text: "😄 Поднимать настроение", value: 3 }
                ]
            }
        ],
        interpretScore: (score) => {
            const unicorns = [
                { name: "🌈 Радужный Единорог", desc: "Ты приносишь радость и цвет в мир!" },
                { name: "✨ Сверкающий Единорог", desc: "Ты освещаешь путь тем, кто заблудился!" },
                { name: "🌸 Цветочный Единорог", desc: "Ты делаешь мир красивее и нежнее!" },
                { name: "🌟 Звездный Единорог", desc: "Ты вдохновляешь мечтать о великом!" }
            ];
            return unicorns[score % unicorns.length];
        }
    }
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    createMagicParticles();
    
    // Проверяем сохраненного пользователя
    const savedUser = localStorage.getItem('magicUnicornUser');
    if (savedUser) {
        magicUser = JSON.parse(savedUser);
        showMagicTests();
        updateUnicornBadge();
    }
    
    // Кнопка начала магии
    document.getElementById('startMagicBtn').addEventListener('click', openMagicPortal);
    
    // Обработчик формы
    document.getElementById('unicornForm').addEventListener('submit', registerMagicUser);
    
    // Закрытие портала при клике вне
    document.getElementById('unicornPortal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.style.display = 'none';
        }
    });
});

// Открыть волшебный портал
function openMagicPortal() {
    const portal = document.getElementById('unicornPortal');
    portal.style.display = 'flex';
    
    // Добавляем анимацию
    portal.style.animation = 'portalGlow 2s infinite alternate';
}

// Регистрация волшебного пользователя
function registerMagicUser(e) {
    e.preventDefault();
    
    const name = document.getElementById('unicornName').value.trim();
    const surname = document.getElementById('unicornSurname').value.trim();
    const grade = document.getElementById('unicornGrade').value;
    const letter = document.getElementById('unicornLetter').value.trim().toUpperCase();
    const birth = document.getElementById('unicornBirth').value;
    const unicornType = document.getElementById('unicornType').value;
    
    if (!name || !surname || !grade) {
        alert('✨ Пожалуйста, заполни обязательные поля волшебства!');
        return;
    }
    
    // Создаем волшебного пользователя
    magicUser = {
        magicName: name,
        magicSurname: surname,
        fullMagicName: `${name} "${getUnicornNickname()}" ${surname}`,
        magicGrade: letter ? `${grade}${letter}` : `${grade}`,
        unicornType: unicornType || 'rainbow',
        birthDate: birth,
        registrationDate: new Date().toLocaleDateString('ru-RU'),
        magicTests: [],
        unicornColor: getRandomUnicornColor()
    };
    
    // Сохраняем в localStorage
    localStorage.setItem('magicUnicornUser', JSON.stringify(magicUser));
    
    // Закрываем портал с анимацией
    const portal = document.getElementById('unicornPortal');
    portal.style.animation = 'none';
    setTimeout(() => {
        portal.style.display = 'none';
        showMagicTests();
        updateUnicornBadge();
        
        // Добавляем обработчики тестов
        document.querySelectorAll('.start-magic-test').forEach(btn => {
            btn.addEventListener('click', function() {
                const testId = this.dataset.test;
                startMagicTest(testId);
            });
        });
        
        // Показываем успешную регистрацию с анимацией
        showMagicConfetti();
    }, 500);
}

// Генерация волшебного никнейма
function getUnicornNickname() {
    const nicknames = [
        "Радужный", "Сверкающий", "Лунный", "Звездный", "Цветочный",
        "Волшебный", "Сияющий", "Блестящий", "Мерцающий", "Сказочный"
    ];
    return nicknames[Math.floor(Math.random() * nicknames.length)];
}

// Случайный цвет единорога
function getRandomUnicornColor() {
    const colors = [
        '#FFB6C1', '#FFD700', '#98FB98', '#87CEEB', 
        '#D8BFD8', '#FF69B4', '#9370DB', '#AFEEEE'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Показать магические тесты
function showMagicTests() {
    document.getElementById('magicTests').style.display = 'block';
    document.getElementById('magicAbout').style.display = 'block';
    document.getElementById('mainHero').style.display = 'none';
    
    // Анимация появления
    const testsSection = document.getElementById('magicTests');
    testsSection.style.opacity = '0';
    testsSection.style.transform = 'translateY(50px)';
    
    setTimeout(() => {
        testsSection.style.transition = 'all 1s ease';
        testsSection.style.opacity = '1';
        testsSection.style.transform = 'translateY(0)';
    }, 100);
}

// Обновить бейдж единорога
function updateUnicornBadge() {
    const badge = document.getElementById('unicornBadge');
    if (magicUser) {
        badge.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 1.5em;">🦄</span>
                <div>
                    <div style="font-weight: bold;">${magicUser.fullMagicName}</div>
                    <div style="font-size: 0.8em; opacity: 0.9;">${magicUser.magicGrade} класс</div>
                </div>
                <button onclick="magicLogout()" style="
                    background: rgba(255,255,255,0.3); 
                    border: none; 
                    color: white; 
                    padding: 5px 10px; 
                    border-radius: 15px; 
                    cursor: pointer; 
                    font-size: 0.8rem;
                    margin-left: 10px;
                ">
                    Выйти из магии
                </button>
            </div>
        `;
        badge.style.display = 'block';
    }
}

// Выход из магии
function magicLogout() {
    if (confirm('🦄 Ты уверен, что хочешь покинуть Единорожью Гавань?')) {
        localStorage.removeItem('magicUnicornUser');
        magicUser = null;
        document.getElementById('unicornBadge').style.display = 'none';
        document.getElementById('magicTests').style.display = 'none';
        document.getElementById('magicAbout').style.display = 'none';
        document.getElementById('mainHero').style.display = 'block';
        document.getElementById('testCastle').innerHTML = '';
        
        // Возвращаем кнопку
        document.getElementById('startMagicBtn').style.display = 'inline-block';
    }
}

// Начать волшебный тест
function startMagicTest(testId) {
    if (!magicUser) {
        openMagicPortal();
        return;
    }
    
    currentMagicTest = magicTests[testId];
    magicAnswers = [];
    currentQuestion = 0;
    
    renderMagicTest();
}

// Отобразить волшебный тест
function renderMagicTest() {
    if (!currentMagicTest || !magicUser) return;
    
    const container = document.getElementById('testCastle');
    const question = currentMagicTest.questions[currentQuestion];
    const progress = ((currentQuestion) / currentMagicTest.questions.length) * 100;
    
    let html = `
        <div class="test-container">
            <div class="test-header">
                <h2>${currentMagicTest.title}</h2>
                <p>${currentMagicTest.description}</p>
                <div class="user-rainbow">
                    🦄 Волшебник: ${magicUser.fullMagicName}, ${magicUser.magicGrade} класс
                </div>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
                <div style="font-size: 1.2rem; color: var(--twilight-purple);">
                    ✨ Вопрос ${currentQuestion + 1} из ${currentMagicTest.questions.length} ✨
                </div>
            </div>
            
            <div class="rainbow-progress">
                <div class="progress-fill" style="width: ${progress}%"></div>
            </div>
            
            <div class="unicorn-question">
                <div class="question-number">${currentQuestion + 1}</div>
                <div class="question-text">${question.text}</div>
                
                <div class="rainbow-options">
    `;
    
    question.options.forEach((option, index) => {
        const isChecked = magicAnswers[currentQuestion] === index ? 'checked' : '';
        html += `
            <label class="rainbow-option">
                <input type="radio" name="magicAnswer" value="${index}" ${isChecked} 
                       onchange="saveMagicAnswer(${index})">
                <span style="font-size: 1.1rem;">${option.text}</span>
            </label>
        `;
    });
    
    html += `
                </div>
            </div>
            
            <div style="display: flex; justify-content: space-between; margin-top: 50px;">
                <button class="magic-btn" onclick="prevMagicQuestion()" ${currentQuestion === 0 ? 'disabled' : ''}>
                    <i class="fas fa-arrow-left"></i>
                    Назад к волшебству
                </button>
                
                ${currentQuestion === currentMagicTest.questions.length - 1 
                    ? `<button class="magic-btn" onclick="finishMagicTest()" style="background: linear-gradient(45deg, var(--glitter-gold), var(--fairy-dust));">
                        <i class="fas fa-flag-checkered"></i>
                        Завершить Магию!
                       </button>`
                    : `<button class="magic-btn" onclick="nextMagicQuestion()">
                        <i class="fas fa-arrow-right"></i>
                        Далее по радуге
                       </button>`
                }
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    container.scrollIntoView({ behavior: 'smooth' });
}

// Сохранить волшебный ответ
function saveMagicAnswer(answerIndex) {
    magicAnswers[currentQuestion] = answerIndex;
}

// Следующий волшебный вопрос
function nextMagicQuestion() {
    if (magicAnswers[currentQuestion] === undefined) {
        alert('✨ Выбери волшебный ответ, чтобы продолжить!');
        return;
    }
    
    if (currentQuestion < currentMagicTest.questions.length - 1) {
        currentQuestion++;
        renderMagicTest();
    }
}

// Предыдущий волшебный вопрос
function prevMagicQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderMagicTest();
    }
}

// Завершить волшебный тест
function finishMagicTest() {
    if (magicAnswers[currentQuestion] === undefined) {
        alert('✨ Не забудь ответить на последний вопрос!');
        return;
    }
    
    // Проверяем пропущенные вопросы
    const unanswered = magicAnswers.filter(a => a === undefined).length;
    if (unanswered > 0) {
        if (!confirm(`✨ Ты пропустил ${unanswered} волшебных вопросов. Завершить тест?`)) {
            return;
        }
    }
    
    const score = calculateMagicScore();
    showMagicResults(score);
}

// Рассчитать магические баллы
function calculateMagicScore() {
    let totalScore = 0;
    currentMagicTest.questions.forEach((question, index) => {
        const answerIndex = magicAnswers[index];
        if (answerIndex !== undefined) {
            totalScore += question.options[answerIndex].value;
        }
    });
    return totalScore;
}

// Показать волшебные результаты
function showMagicResults(score) {
    const container = document.getElementById('testCastle');
    const interpretation = currentMagicTest.interpretScore(score);
    
    // Сохраняем результат
    if (magicUser) {
        magicUser.magicTests.push({
            testId: currentMagicTest.id,
            testName: currentMagicTest.title,
            score: score,
            date: new Date().toLocaleString('ru-RU'),
            interpretation: interpretation
        });
        localStorage.setItem('magicUnicornUser', JSON.stringify(magicUser));
    }
    
    let html = `
        <div class="magic-scroll">
            <h2 style="color: var(--twilight-purple); margin-bottom: 30px;">
                🎉 Твое Волшебное Откровение! 🎉
            </h2>
            
            <div class="user-rainbow" style="font-size: 1.3rem;">
                🦄 ${magicUser.fullMagicName}, ${magicUser.magicGrade} класс
            </div>
            
            <div style="margin: 40px 0;">
                <div style="font-size: 2rem; color: var(--fairy-dust);">
                    ${currentMagicTest.title}
                </div>
                <div style="color: #8a6a8a; margin-top: 10px;">
                    Дата прохождения: ${new Date().toLocaleDateString('ru-RU')}
                </div>
            </div>
            
            <div class="unicorn-score">
                ${score} магических баллов
            </div>
            
            <div class="result-rainbow">
                <h3 style="color: var(--twilight-purple); margin-bottom: 20px;">
                    <i class="fas fa-crystal-ball"></i>
                    Волшебная Расшифровка:
                </h3>
                <p style="font-size: 1.4rem; color: var(--fairy-dust); font-weight: bold;">
                    ${typeof interpretation === 'object' ? interpretation.name : interpretation}
                </p>
                <p style="margin-top: 20px; font-size: 1.1rem; line-height: 1.6;">
                    ${typeof interpretation === 'object' ? interpretation.desc : 
                    'Твой результат говорит о том, что ты уникальный и особенный волшебник!'}
                </p>
            </div>
            
            ${getMagicRecommendations(currentMagicTest.id, score)}
            
            <div style="margin-top: 50px;">
                <button class="magic-btn" onclick="document.getElementById('testCastle').innerHTML = ''; document.getElementById('magicTests').scrollIntoView({behavior: 'smooth'})">
                    <i class="fas fa-home"></i>
                    Вернуться в Гавань
                </button>
                
                <button class="magic-btn reset-magic" onclick="printMagicScroll()" style="margin-left: 20px;">
                    <i class="fas fa-scroll"></i>
                    Сохранить Свиток
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
    
    // Запускаем конфетти
    showMagicConfetti();
}

// Получить волшебные рекомендации
function getMagicRecommendations(testId, score) {
    const recommendations = {
        mood: {
            low: `
                <div style="background: rgba(152, 251, 152, 0.2); padding: 25px; border-radius: 15px; margin: 30px 0; border-left: 5px solid #98FB98;">
                    <h4 style="color: #2E8B57; margin-bottom: 15px;"><i class="fas fa-sun"></i> Рекомендации для Радужного Оптимиста:</h4>
                    <ul style="list-style: none; padding-left: 0;">
                        <li>🌟 Продолжай делиться своим позитивом с другими!</li>
                        <li>🌈 Твоя энергия вдохновляет окружающих</li>
                        <li>🦄 Помогай тем, кому нужна поддержка</li>
                    </ul>
                </div>
            `,
            medium: `
                <div style="background: rgba(173, 216, 230, 0.2); padding: 25px; border-radius: 15px; margin: 30px 0; border-left: 5px solid #87CEEB;">
                    <h4 style="color: #4682B4; margin-bottom: 15px;"><i class="fas fa-balance-scale"></i> Рекомендации для Уравновешенного Волшебника:</h4>
                    <ul style="list-style: none; padding-left: 0;">
                        <li>🧘 Практикуй дыхательные упражнения для баланса</li>
                        <li>📝 Веди дневник эмоций</li>
                        <li>🎨 Выражай чувства через творчество</li>
                    </ul>
                </div>
            `
        },
        unicorn: {
            all: `
                <div style="background: linear-gradient(45deg, rgba(255,182,193,0.1), rgba(216,191,216,0.1)); padding: 25px; border-radius: 15px; margin: 30px 0; border: 2px dashed var(--unicorn-pink);">
                    <h4 style="color: var(--twilight-purple); margin-bottom: 15px;"><i class="fas fa-wand-sparkles"></i> Как развивать свою единорожью сущность:</h4>
                    <ul style="list-style: none; padding-left: 0;">
                        <li>🦄 Рисуй своего единорога и его приключения</li>
                        <li>🌟 Ищи единорогов в обычных вещах</li>
                        <li>💫 Делись волшебством с друзьями</li>
                        <li>🌈 Создавай свой собственный магический ритуал</li>
                    </ul>
                </div>
            `
        }
    };
    
    if (testId === 'mood') {
        if (score <= 3) return recommendations.mood.low;
        if (score <= 6) return recommendations.mood.medium;
    }
    
    if (testId === 'unicorn') return recommendations.unicorn.all;
    
    return '';
}

// Печать магического свитка
function printMagicScroll() {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Волшебный Свиток - ${currentMagicTest.title}</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
                    body { 
                        font-family: 'Dancing Script', cursive; 
                        padding: 50px; 
                        background: #fff0f5;
                        text-align: center;
                    }
                    h1 { 
                        color: #ff69b4; 
                        font-size: 3rem; 
                        margin-bottom: 30px;
                    }
                    .scroll { 
                        background: url('https://i.imgur.com/Qq7HJyK.png');
                        background-size: cover;
                        padding: 100px 80px;
                        max-width: 800px;
                        margin: 0 auto;
                    }
                    .content {
                        background: rgba(255, 255, 255, 0.9);
                        padding: 40px;
                        border-radius: 20px;
                        border: 3px solid #ffb6c1;
                    }
                    .magic-score { 
                        font-size: 4rem; 
                        color: #9370db; 
                        margin: 30px 0;
                        font-weight: bold;
                    }
                    .unicorn { font-size: 3rem; }
                    .footer { 
                        margin-top: 50px; 
                        color: #888; 
                        font-size: 0.8rem;
                    }
                </style>
            </head>
            <body>
                <div class="scroll">
                    <div class="content">
                        <h1>🦄 Волшебный Свиток 🦄</h1>
                        <div class="unicorn">${magicUser.fullMagicName}</div>
                        <p>${magicUser.magicGrade} класс</p>
                        <hr style="border: 2px dashed #ffb6c1; margin: 30px 0;">
                        <h2>${currentMagicTest.title}</h2>
                        <div class="magic-score">${calculateMagicScore()} баллов</div>
                        <p style="font-size: 1.5rem;">${currentMagicTest.interpretScore(calculateMagicScore())}</p>
                        <div class="footer">
                            Единорожья Гавань • ${new Date().toLocaleDateString('ru-RU')}
                        </div>
                    </div>
                </div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Показать волшебное конфетти
function showMagicConfetti() {
    const container = document.getElementById('testCastle');
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.top = '0';
    confetti.style.left = '0';
    confetti.style.width = '100%';
    confetti.style.height = '100%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    const emojis = ['🦄', '🌈', '✨', '🌟', '🌸', '🎉', '💖', '🎊'];
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = '-50px';
        particle.style.fontSize = `${Math.random() * 30 + 20}px`;
        particle.style.opacity = '0.8';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        
        confetti.appendChild(particle);
        
        // Удаляем после анимации
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
    
    container.appendChild(confetti);
    
    // Добавляем стиль для анимации падения
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Удаляем конфетти через 5 секунд
    setTimeout(() => {
        confetti.remove();
        style.remove();
    }, 5000);
}

// Кнопка "Начать Волшебное Путешествие"
document.getElementById('startMagicBtn').addEventListener('click', function() {
    this.innerHTML = `
        <i class="fas fa-spinner fa-spin"></i>
        Открываю портал...
    `;
    this.disabled = true;
    
    setTimeout(() => {
        openMagicPortal();
        this.innerHTML = `
            <i class="fas fa-wand-sparkles"></i>
            Начать Волшебное Путешествие
            <i class="fas fa-rainbow"></i>
        `;
        this.disabled = false;
    }, 1500);
});