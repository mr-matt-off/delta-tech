// 1. Criar o Canvas de Partículas dinamicamente (Partículas mais agressivas)
const canvas = document.createElement('canvas');
canvas.id = 'particles-canvas';
document.body.prepend(canvas);
const ctx = canvas.getContext('2d');

let particles = [];
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 4 + 1; // Partículas um pouco maiores
        this.speedX = Math.random() * 2 - 1; // Velocidade maior
        this.speedY = Math.random() * 2 - 1; // Velocidade maior
        this.color = 'rgba(108, 92, 231, 0.5)'; // Cor mais visível
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    // Menos partículas para maior clareza de movimento
    for (let i = 0; i < 40; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
initParticles();
animate();

// 2. Lógica do Botão, Timer de Ansiedade e Card
const btn = document.getElementById('bnt');
const menuContent = document.querySelector('.menu');

btn.addEventListener('click', () => {
    // Esconde o botão e textos iniciais
    btn.style.display = 'none';
    document.querySelector('h1').style.display = 'none';
    document.querySelector('h2').style.display = 'none';
    document.querySelector('p').style.display = 'none';
    
    // Cria o elemento do timer
    let timeLeft = 10;
    const timerDisplay = document.createElement('div');
    timerDisplay.id = 'timer';
    timerDisplay.style.display = 'block';
    timerDisplay.innerText = timeLeft;
    menuContent.appendChild(timerDisplay);

    const countdown = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;

        // Muda a cor do timer conforme o tempo diminui
        if (timeLeft <= 5 && timeLeft > 2) {
            timerDisplay.style.color = '#a29bfe'; // Roxo claro
        } else if (timeLeft <= 2) {
            timerDisplay.style.color = '#e74c3c'; // Vermelho
        }

        if (timeLeft <= 0) {
            clearInterval(countdown);
            timerDisplay.style.display = 'none';
            showChallengeCard();
        }
    }, 1000);
});

function showChallengeCard() {
    const cardHTML = `
        <div class="card" style="display: block;">
            <h3 style="color: #5548c7; text-transform: uppercase;">Desafie-se com a Flá!</h3>
            <p style="margin-bottom: 20px;">Você provou ter persistência. Agora é hora de agir no universo Delta.</p>
            <a href="https://desafios-da-fla.web.app/" style="color: #5548c7; font-weight: bold; text-decoration: underline; font-size: 1.1rem;">CLIQUE AQUI PARA O PRÓXIMO NÍVEL →</a>
        </div>
    `;
    menuContent.innerHTML = cardHTML;
}