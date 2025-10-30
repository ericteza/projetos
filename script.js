// Elementos do DOM
const startButton = document.getElementById('startButton');
const mainContent = document.querySelector('.main-content');
let questionPage, finalPage;

// Função para criar a página de pergunta
function createQuestionPage() {
    const questionHTML = `
        <div class="question-page active">
            <h1 class="question-title">dudinha xexecuda, você quer namorar comigo?</h1>
            <div class="options-container">
                <button id="yesButton" class="option-button yes-button">Sim <span class="heart">♥</span></button>
                <button id="noButton" class="option-button no-button">Não</button>
                <button id="disgustButton" class="option-button disgust-button">Que nojo</button>
            </div>
        </div>
    `;
    
    mainContent.innerHTML = questionHTML;
    questionPage = document.querySelector('.question-page');
    
    // Adicionar event listeners
    setupQuestionPageEvents();
}

// Função para criar a página final
function createFinalPage() {
    const finalHTML = `
        <div class="final-page active">
            <div class="final-content">
                <h2 class="final-message">Agora você é do Eric! <span class="heart">♥</span></h2>
                <div class="photos-grid">
                    <img src="foto1.jpg" alt="Foto 1" class="grid-photo">
                    <img src="foto2.jpg" alt="Foto 2" class="grid-photo">
                </div>
                <button id="backButton" class="back-button">Voltar</button>
            </div>
        </div>
    `;
    
    mainContent.innerHTML = finalHTML;
    finalPage = document.querySelector('.final-page');
    
    // Adicionar event listener para o botão de voltar
    const backButton = document.getElementById('backButton');
    backButton.addEventListener('click', () => {
        createQuestionPage();
    });
}

// Função para configurar eventos da página de pergunta
function setupQuestionPageEvents() {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const disgustButton = document.getElementById('disgustButton');
    
    // Botão Sim - funcionalidade normal
    yesButton.addEventListener('click', () => {
        createFinalPage();
    });
    
    // Botões Não e Que nojo - funcionalidade de fuga
    [noButton, disgustButton].forEach(button => {
        button.addEventListener('mouseenter', () => {
            moveButtonRandomly(button);
        });
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            moveButtonRandomly(button);
        });
    });
}

// Função para mover botão aleatoriamente
function moveButtonRandomly(button) {
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Calcular posições aleatórias dentro do container
    const maxX = containerRect.width - buttonRect.width;
    const maxY = containerRect.height - buttonRect.height;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Aplicar posição absoluta e mover o botão
    button.style.position = 'absolute';
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    button.style.zIndex = '1000';
    
    // Adicionar classe de animação
    button.classList.add('fleeing');
    
    // Remover a classe após a animação
    setTimeout(() => {
        button.classList.remove('fleeing');
    }, 100);
}

// Event listener para o botão inicial
startButton.addEventListener('click', () => {
    createQuestionPage();
});

// Função para adicionar efeitos visuais extras
function addVisualEffects() {
    // Adicionar partículas de coração flutuantes
    setInterval(() => {
        if (questionPage && questionPage.classList.contains('active')) {
            createFloatingHeart();
        }
    }, 2000);
}

// Função para criar corações flutuantes
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '♥';
    heart.style.position = 'absolute';
    heart.style.color = '#ff6b6b';
    heart.style.fontSize = '20px';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = '100vh';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1';
    heart.style.animation = 'floatUp 3s linear forwards';
    
    document.body.appendChild(heart);
    
    // Remover o coração após a animação
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 3000);
}

// Adicionar CSS para animação de corações flutuantes
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Inicializar efeitos visuais
addVisualEffects();

// Função para adicionar confetes quando clicar em "Sim"
function addConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.zIndex = '9999';
            confetti.style.borderRadius = '50%';
            confetti.style.animation = 'confettiFall 3s linear forwards';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 50);
    }
}

// Adicionar CSS para animação de confetes
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Modificar a função createFinalPage para incluir confetes
const originalCreateFinalPage = createFinalPage;
createFinalPage = function() {
    originalCreateFinalPage();
    addConfetti();
};
