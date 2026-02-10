// ============================================
// PARTICLE SYSTEM (Background Stars)
// ============================================
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.7 + 0.3;
        this.twinkleSpeed = Math.random() * 0.02 + 0.005;
        this.twinkleOffset = Math.random() * Math.PI * 2;
        this.color = ['#9b59b6', '#e91e8c', '#f1c40f', '#ff6b9d', '#c39bd3'][Math.floor(Math.random() * 5)];
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity = 0.3 + Math.sin(Date.now() * this.twinkleSpeed + this.twinkleOffset) * 0.4;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function initParticles() {
    const count = Math.min(80, Math.floor(window.innerWidth * window.innerHeight / 10000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(155, 89, 182, ${0.1 * (1 - dist / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ============================================
// FLOATING HEARTS
// ============================================
const heartsContainer = document.getElementById('floatingHearts');
const heartEmojis = ['💜', '💗', '✨', '🌟', '💫', '💕', '🦋'];

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'float-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 15 + 12) + 'px';
    heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 16000);
}

setInterval(createFloatingHeart, 800);

// ============================================
// SCREEN MANAGEMENT
// ============================================
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');
const screen3 = document.getElementById('screen3');
const openBtn = document.getElementById('openBtn');
const book = document.getElementById('book');
const bookCover = document.getElementById('bookCover');
const prevBtn = document.getElementById('prevPage');
const nextBtn = document.getElementById('nextPage');
const replayBtn = document.getElementById('replayBtn');

let currentPage = 0;
const pages = document.querySelectorAll('.page');
const totalPages = pages.length;

// SCREEN 1 -> SCREEN 2
openBtn.addEventListener('click', () => {
    playMusic();
    screen1.classList.remove('active');
    setTimeout(() => {
        screen2.classList.add('active');
        // Auto-open book after a short delay
        setTimeout(() => {
            bookCover.classList.add('open');
            setTimeout(() => {
                showPage(0);
                prevBtn.style.display = 'inline-block';
                nextBtn.style.display = 'inline-block';
                updateNav();
            }, 800);
        }, 600);
    }, 800);
});

// Book cover click to open
bookCover.addEventListener('click', () => {
    if (!bookCover.classList.contains('open')) {
        bookCover.classList.add('open');
        setTimeout(() => {
            showPage(0);
            prevBtn.style.display = 'inline-block';
            nextBtn.style.display = 'inline-block';
            updateNav();
        }, 800);
    }
});

// Page Navigation
function showPage(index) {
    pages.forEach(p => p.classList.remove('active'));
    pages[index].classList.add('active');
    currentPage = index;
    updateNav();

    // Trigger typewriter on page 2
    if (index === 1) {
        startTypewriter();
    }
    // Trigger confetti on page 3
    if (index === 2) {
        setTimeout(launchConfetti, 500);
    }
}

function updateNav() {
    prevBtn.style.visibility = currentPage === 0 ? 'hidden' : 'visible';
    nextBtn.textContent = currentPage === totalPages - 1 ? 'Дуусгах ✨' : 'Дараах →';
}

nextBtn.addEventListener('click', () => {
    if (currentPage < totalPages - 1) {
        showPage(currentPage + 1);
    } else {
        // Go to final screen
        screen2.classList.remove('active');
        setTimeout(() => {
            screen3.classList.add('active');
            launchFireworks();
            launchConfetti();
        }, 800);
    }
});

prevBtn.addEventListener('click', () => {
    if (currentPage > 0) {
        showPage(currentPage - 1);
    }
});

// Replay
replayBtn.addEventListener('click', () => {
    screen3.classList.remove('active');
    currentPage = 0;
    pages.forEach(p => p.classList.remove('active'));
    bookCover.classList.remove('open');
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    typewriterDone = false;
    document.getElementById('typewriter').innerHTML = '';
    setTimeout(() => {
        screen1.classList.add('active');
    }, 500);
});

// ============================================
// TYPEWRITER EFFECT
// ============================================
const birthdayMessage = `Чамтай уулзсан тэр өдрөөс хойш миний амьдрал бүрэн өөрчлөгдсөн. Чи бол миний хамгийн гоё мөрөөдөл, хамгийн дулаахан инээмсэглэл.

Чиний нүд рүү харах болгонд энэ дэлхий дээр хамгийн аз жаргалтай хүн байгаагаа мэдэрдэг.

Өнөөдөр чиний өдөр. Энэ дэлхий дээрх хамгийн онцгой, хамгийн үзэсгэлэнтэй хүн чамд хайртай гэдгээ хэлмээр байна.

Чамд хүссэн бүхэн чинь биелэг, аз жаргал чамайг үргэлж дагаг, инээмсэглэл чинь хэзээ ч арилахгүй байг.

Төрсөн өдрийн мэнд хүргэе, миний хайрт Хулан 💜`;

let typewriterDone = false;

function startTypewriter() {
    if (typewriterDone) return;
    typewriterDone = true;
    const container = document.getElementById('typewriter');
    container.innerHTML = '<span class="typewriter-cursor"></span>';

    let i = 0;
    const speed = 30;

    function type() {
        if (i < birthdayMessage.length) {
            const cursor = container.querySelector('.typewriter-cursor');
            const char = birthdayMessage.charAt(i);
            if (char === '\n') {
                cursor.insertAdjacentHTML('beforebegin', '<br>');
            } else {
                cursor.insertAdjacentText('beforebegin', char);
            }
            i++;
            setTimeout(type, speed);
        } else {
            // Remove cursor after done
            const cursor = container.querySelector('.typewriter-cursor');
            if (cursor) {
                setTimeout(() => cursor.remove(), 2000);
            }
        }
    }
    type();
}

// ============================================
// CONFETTI
// ============================================
function launchConfetti() {
    const colors = ['#9b59b6', '#e91e8c', '#f1c40f', '#ff6b9d', '#c39bd3', '#fff', '#3498db'];
    for (let i = 0; i < 60; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 8 + 5) + 'px';
            confetti.style.height = (Math.random() * 8 + 5) + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// ============================================
// FIREWORKS
// ============================================
function launchFireworks() {
    const colors = ['#9b59b6', '#e91e8c', '#f1c40f', '#ff6b9d', '#fff'];
    for (let f = 0; f < 5; f++) {
        setTimeout(() => {
            const cx = Math.random() * window.innerWidth;
            const cy = Math.random() * window.innerHeight * 0.5;
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'firework-particle';
                particle.style.left = cx + 'px';
                particle.style.top = cy + 'px';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                const angle = (Math.PI * 2 / 30) * i;
                const velocity = 80 + Math.random() * 60;
                const dx = Math.cos(angle) * velocity;
                const dy = Math.sin(angle) * velocity;
                particle.style.animation = 'none';
                document.body.appendChild(particle);
                // Animate
                particle.animate([
                    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                    { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
                ], {
                    duration: 1200 + Math.random() * 500,
                    easing: 'ease-out',
                    fill: 'forwards'
                });
                setTimeout(() => particle.remove(), 2000);
            }
        }, f * 600);
    }
}

// ============================================
// MUSIC
// ============================================
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let musicPlaying = false;

function playMusic() {
    if (!musicPlaying) {
        bgMusic.volume = 0.3;
        bgMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.textContent = '🔊';
        }).catch(() => {
            // Autoplay blocked
        });
    }
}

musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicPlaying = false;
        musicToggle.textContent = '🔇';
    } else {
        bgMusic.play().then(() => {
            musicPlaying = true;
            musicToggle.textContent = '🔊';
        });
    }
});

// ============================================
// TOUCH SPARKLE EFFECT
// ============================================
document.addEventListener('click', (e) => {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            pointer-events: none;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: ${['#9b59b6', '#e91e8c', '#f1c40f', '#ff6b9d'][Math.floor(Math.random() * 4)]};
            left: ${e.clientX}px;
            top: ${e.clientY}px;
            z-index: 9999;
        `;
        document.body.appendChild(sparkle);
        const angle = Math.random() * Math.PI * 2;
        const velocity = 30 + Math.random() * 30;
        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out',
            fill: 'forwards'
        });
        setTimeout(() => sparkle.remove(), 700);
    }
});
