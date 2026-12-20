// ====================
// CONFIGURATION
// ====================

// Messages personnalisables pour chaque écran
const MESSAGES = {
    message1: "Depuis que je t'ai rencontrée, ma vie a changé...",
    message2: "Chaque moment passé avec toi est un cadeau précieux.",
    message3: "Et aujourd'hui, j'ai une question très importante à te poser..."
};

// Textes alternatifs pour le bouton NON
const NO_BUTTON_TEXTS = [
    "Réfléchis bien 🥺",
    "Mauvais bouton 😏",
    "Vraiment ? 🤔",
    "Essaie encore ! 💔",
    "Sérieusement ? 😅",
    "Tu es sûre ? 😢",
    "Pas ce bouton ! 🙅",
    "L'autre est mieux 😊",
    "Allez, sois gentille 💕",
    "Regarde le rose ! 🌸"
];

// Questions du Quiz sur le couple (PERSONNALISABLE)
const QUIZ_QUESTIONS = [
    {
        question: "Où nous sommes-nous rencontrés pour la première fois ?",
        options: ["Au café", "Au parc", "À l'école", "En ligne"],
        correct: 2
    },
    {
        question: "Combien de fleurs je t'ai offert ?",
        options: ["3", "6", "12", "24"],
        correct: 1
    },
    {
        question: "Quelle est la dernière activité qu'on a faite ensemble ?",
        options: ["Un cinéma", "Une promenade", "Un dîner au restaurant", "Un match"],
        correct: 2
    }
];

// ====================
// VARIABLES GLOBALES
// ====================

let girlName = "ma chérie";
let noAttempts = 0;
let yesButtonScale = 1;

// Variables Quiz
let currentQuizQuestion = 0;
let quizScore = 0;

// ====================
// INITIALISATION
// ====================

document.addEventListener('DOMContentLoaded', () => {
    // Récupérer le prénom depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const nameParam = urlParams.get('nom');
    if (nameParam) {
        girlName = nameParam;
        document.getElementById('girl-name').textContent = girlName;
    }

    // Initialiser les écrans de messages avec effet machine à écrire
    initMessageScreens();

    // Initialiser les boutons de navigation
    initNavigationButtons();

    // Initialiser le bouton de démarrage
    document.getElementById('btn-start').addEventListener('click', () => {
        showScreen('screen-message-1');
    });

    // Initialiser le bouton pour démarrer le quiz
    document.getElementById('btn-start-quiz').addEventListener('click', () => {
        startQuiz();
    });

    // Initialiser les boutons OUI et NON
    initQuestionButtons();
});

// ====================
// EFFET MACHINE À ÉCRIRE
// ====================

function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

function initMessageScreens() {
    typeWriter(document.getElementById('message-1'), MESSAGES.message1);
    typeWriter(document.getElementById('message-2'), MESSAGES.message2);
    typeWriter(document.getElementById('message-3'), MESSAGES.message3);
}

// ====================
// NAVIGATION ENTRE ÉCRANS
// ====================

function showScreen(screenId) {
    // Cacher tous les écrans
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Afficher l'écran demandé
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');

        // Si c'est un écran de message, relancer l'animation machine à écrire
        if (screenId.startsWith('screen-message')) {
            const messageId = screenId.replace('screen-', 'message-');
            const messageElement = document.getElementById(messageId);
            const messageKey = messageId.replace('-', '');
            typeWriter(messageElement, MESSAGES[messageKey]);
        }
    }
}

function initNavigationButtons() {
    document.querySelectorAll('.btn-continue').forEach(button => {
        button.addEventListener('click', () => {
            const nextScreen = button.getAttribute('data-next');
            showScreen(nextScreen);
        });
    });
}

// ====================
// BOUTONS OUI ET NON
// ====================

function initQuestionButtons() {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');

    // Bouton OUI
    btnYes.addEventListener('click', () => {
        saveResponse('yes');
        showCelebration();
    });

    // Bouton NON - Fuit au survol (desktop)
    btnNo.addEventListener('mouseenter', () => {
        moveNoButton(btnNo);
    });

    // Bouton NON - Fuit au toucher (mobile)
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveNoButton(btnNo);
    });

    // Bouton NON - Fuit au focus clavier
    btnNo.addEventListener('focus', () => {
        moveNoButton(btnNo);
    });

    // Bouton NON - Fuit au clic
    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton(btnNo);
    });
}

function moveNoButton(btnNo) {
    noAttempts++;

    // Changer le texte du bouton
    const randomText = NO_BUTTON_TEXTS[Math.floor(Math.random() * NO_BUTTON_TEXTS.length)];
    btnNo.textContent = randomText;

    // Grossir le bouton OUI
    const btnYes = document.getElementById('btn-yes');
    yesButtonScale += 0.1;
    btnYes.style.transform = `scale(${yesButtonScale})`;

    // Déplacer le bouton NON à une position aléatoire
    const container = document.querySelector('.card-question');
    const containerRect = container.getBoundingClientRect();

    const maxX = containerRect.width - btnNo.offsetWidth - 20;
    const maxY = containerRect.height - btnNo.offsetHeight - 20;

    const randomX = Math.max(10, Math.random() * maxX);
    const randomY = Math.max(10, Math.random() * maxY);

    // Appliquer le positionnement absolu seulement après la première tentative
    btnNo.style.position = 'absolute';
    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
    btnNo.style.zIndex = '10';
}

// ====================
// CÉLÉBRATION & CONFETTIS
// ====================

function showCelebration() {
    showScreen('screen-celebration');
    startConfetti();
    
    // Jouer une musique optionnelle (commentée par défaut)
    // const audio = new Audio('votre-musique.mp3');
    // audio.play();
}

function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#ff6b9d', '#ff8fb3', '#ffe0e9', '#ff4757', '#ff6348', '#c44569'];
    
    // Créer les confettis
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(piece => {
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
            ctx.restore();
            
            piece.y += piece.speedY;
            piece.x += piece.speedX;
            piece.rotation += piece.rotationSpeed;
            
            // Réinitialiser si sort de l'écran
            if (piece.y > canvas.height) {
                piece.y = -piece.size;
                piece.x = Math.random() * canvas.width;
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Redimensionner le canvas si la fenêtre change
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ====================
// QUIZ SUR LE COUPLE
// ====================

function startQuiz() {
    currentQuizQuestion = 0;
    quizScore = 0;
    showScreen('screen-quiz');
    displayQuizQuestion();
}

function displayQuizQuestion() {
    const question = QUIZ_QUESTIONS[currentQuizQuestion];
    const totalQuestions = QUIZ_QUESTIONS.length;

    // Mettre à jour la progression
    document.getElementById('quiz-progress-text').textContent = `Question ${currentQuizQuestion + 1}/${totalQuestions}`;
    document.getElementById('quiz-progress-bar').style.width = `${((currentQuizQuestion + 1) / totalQuestions) * 100}%`;

    // Afficher la question
    document.getElementById('quiz-question-text').textContent = question.question;

    // Afficher les options
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'quiz-option';
        button.textContent = option;
        button.addEventListener('click', () => handleQuizAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function handleQuizAnswer(selectedIndex, buttonElement) {
    const question = QUIZ_QUESTIONS[currentQuizQuestion];
    const allOptions = document.querySelectorAll('.quiz-option');

    // Désactiver tous les boutons
    allOptions.forEach(opt => opt.disabled = true);

    if (selectedIndex === question.correct) {
        buttonElement.classList.add('correct');
        quizScore++;
    } else {
        buttonElement.classList.add('wrong');
        // Montrer la bonne réponse
        allOptions[question.correct].classList.add('correct');
    }

    // Passer à la question suivante après un délai
    setTimeout(() => {
        currentQuizQuestion++;

        if (currentQuizQuestion < QUIZ_QUESTIONS.length) {
            displayQuizQuestion();
        } else {
            showQuizResult();
        }
    }, 1500);
}

function showQuizResult() {
    const totalQuestions = QUIZ_QUESTIONS.length;
    const percentage = (quizScore / totalQuestions) * 100;

    let title, message, buttonText, nextScreen;

    if (percentage === 100) {
        // Toutes les réponses correctes - continuer vers la question finale
        title = "Parfait ! 🎉";
        message = "Tu connais tout de notre histoire ! Je t'aime encore plus ! 💕";
        buttonText = "Continuer →";
        nextScreen = "screen-question";
    } else {
        // Pas toutes les réponses correctes - doit refaire le quiz
        title = "Oh non ! 😢";
        message = `Tu as ${quizScore}/${totalQuestions} bonnes réponses. Réfléchis encore un peu... tu dois tout savoir sur nous ! 💕`;
        buttonText = "Réessayer 🔄";
        nextScreen = "screen-quiz-intro";
    }

    document.getElementById('quiz-result-title').textContent = title;
    document.getElementById('quiz-result-score').textContent = `${quizScore}/${totalQuestions} bonnes réponses`;
    document.getElementById('quiz-result-message').textContent = message;

    // Modifier le bouton pour rediriger vers le bon écran
    const continueButton = document.querySelector('#screen-quiz-result .btn-continue');
    continueButton.textContent = buttonText;
    continueButton.setAttribute('data-next', nextScreen);

    showScreen('screen-quiz-result');
}

// ====================
// SAUVEGARDE DANS SUPABASE
// ====================

async function saveResponse(response) {
    try {
        const responseUrl = '/.netlify/functions/save-response';
        
        const data = {
            prenom: girlName,
            reponse: response,
            tentatives_non: noAttempts
        };
        
        await fetch(responseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        console.log('Réponse sauvegardée avec succès');
    } catch (error) {
        console.error('Erreur lors de la sauvegarde:', error);
        // Ne pas bloquer l'expérience si la sauvegarde échoue
    }
}
