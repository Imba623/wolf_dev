// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to contact form
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// Form submission
document.getElementById('projectForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Здесь будет интеграция с Telegram Bot API или EmailJS
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Временное уведомление
    alert('Спасибо! Ваша заявка отправлена. Я свяжусь с вами в течение 24 часов.');
    this.reset();
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.nav');
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 10, 15, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
    } else {
        nav.style.background = 'rgba(10, 10, 15, 0.9)';
    }
});

// Matrix rain effect enhancement
function createMatrixRain() {
    const matrixBg = document.querySelector('.matrix-bg');
    const characters = '01010101010101010101010101010101';
    let html = '';
    
    for (let i = 0; i < 50; i++) {
        const randomChar = characters[Math.floor(Math.random() * characters.length)];
        const left = Math.random() * 100;
        const animationDelay = Math.random() * 5;
        const opacity = Math.random() * 0.3 + 0.1;
        
        html += `<div class="matrix-char" style="left: ${left}%; animation-delay: ${animationDelay}s; opacity: ${opacity};">${randomChar}</div>`;
    }
    
    matrixBg.innerHTML = html;
}

// Initialize matrix rain
createMatrixRain();

// Add CSS for matrix characters
const style = document.createElement('style');
style.textContent = `
    .matrix-char {
        position: absolute;
        color: var(--accent);
        font-family: 'Orbitron', monospace;
        animation: matrixFall 3s linear infinite;
        font-size: 14px;
    }
    
    @keyframes matrixFall {
        0% {
            transform: translateY(-100px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(100vh);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);