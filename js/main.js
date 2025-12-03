// ===================================
// CAROLINE - Interactive Enhancements
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initGalleryInteractions();
    initParallaxEffects();
    initCursorTrail();
    initMusicNotes();
});

// ===================================
// SCROLL ANIMATIONS
// ===================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate cards with stagger effect
                if (entry.target.classList.contains('nola-content') ||
                    entry.target.classList.contains('ai-showcase')) {
                    const cards = entry.target.children;
                    Array.from(cards).forEach((card, index) => {
                        setTimeout(() => {
                            card.style.animation = `fadeInUp 0.8s ease-out forwards`;
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Add visible class to hero immediately
    document.querySelector('.hero').classList.add('visible');
}

// ===================================
// GALLERY INTERACTIONS
// ===================================

function initGalleryInteractions() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        // Create ripple effect on click
        item.addEventListener('click', function(e) {
            createRipple(e, this);

            const culture = this.dataset.culture;
            showCultureMessage(culture);
        });

        // Add hover particles
        item.addEventListener('mouseenter', function() {
            createHoverParticles(this);
        });
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'rippleEffect 0.6s ease-out';
    ripple.style.pointerEvents = 'none';

    element.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
}

function createHoverParticles(element) {
    const colors = ['#E8B4B8', '#D4AF37', '#E89880'];

    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.borderRadius = '50%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = '1';
        particle.style.animation = 'particleFade 1.5s ease-out forwards';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10';

        element.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 1500);
    }
}

function showCultureMessage(culture) {
    const messages = {
        nola: 'New Orleans: Where jazz was born and magic happens on every corner',
        egypt: 'Egypt: Ancient wisdom, timeless beauty, the cradle of civilization',
        fusion: 'Together: A beautiful blend of two rich cultures, united in love'
    };

    const message = messages[culture];

    // Create toast notification
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '2rem';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%) translateY(100px)';
    toast.style.background = 'linear-gradient(135deg, #E8B4B8, #D4A5A5)';
    toast.style.color = 'white';
    toast.style.padding = '1.5rem 2.5rem';
    toast.style.borderRadius = '50px';
    toast.style.fontSize = '1.1rem';
    toast.style.fontFamily = 'Cormorant Garamond, serif';
    toast.style.boxShadow = '0 10px 40px rgba(212, 165, 165, 0.4)';
    toast.style.zIndex = '1000';
    toast.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
    toast.style.maxWidth = '90%';
    toast.style.textAlign = 'center';

    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Animate out
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// ===================================
// PARALLAX EFFECTS
// ===================================

function initParallaxEffects() {
    let scrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        requestAnimationFrame(updateParallax);
    });

    function updateParallax() {
        // Background patterns
        const fleurPattern = document.querySelector('.fleur-pattern');
        const egyptianPattern = document.querySelector('.egyptian-pattern');

        if (fleurPattern) {
            fleurPattern.style.transform = `translateY(${scrollY * 0.3}px) rotate(${scrollY * 0.05}deg)`;
        }

        if (egyptianPattern) {
            egyptianPattern.style.transform = `translateY(${scrollY * -0.2}px) rotate(${scrollY * -0.05}deg)`;
        }

        // Hero ornaments
        const ornaments = document.querySelectorAll('.hero-ornament');
        ornaments.forEach((ornament, index) => {
            const speed = (index % 2 === 0) ? 0.15 : -0.15;
            ornament.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }
}

// ===================================
// CURSOR TRAIL EFFECT
// ===================================

function initCursorTrail() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#E8B4B8', '#D4A5A5', '#F5D5D8', '#D4AF37'];

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.life = 1;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= 0.02;
            if (this.size > 0.2) this.size -= 0.05;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.life;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        // Create particles on hover over interactive elements
        const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
        if (hoveredElement && (
            hoveredElement.classList.contains('content-card') ||
            hoveredElement.classList.contains('ai-card') ||
            hoveredElement.classList.contains('gallery-item') ||
            hoveredElement.closest('.content-card') ||
            hoveredElement.closest('.ai-card') ||
            hoveredElement.closest('.gallery-item')
        )) {
            for (let i = 0; i < 2; i++) {
                particles.push(new Particle(mouseX, mouseY));
            }
        }
    });

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            if (particles[i].life <= 0) {
                particles.splice(i, 1);
                i--;
            }
        }

        requestAnimationFrame(animate);
    }

    animate();

    // Handle resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ===================================
// ANIMATED MUSIC NOTES
// ===================================

function initMusicNotes() {
    const jazzNotes = document.querySelector('.jazz-notes');
    const notes = ['♪', '♫', '♬', '♩'];

    setInterval(() => {
        const note = document.createElement('div');
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.position = 'absolute';
        note.style.fontSize = Math.random() * 2 + 1 + 'rem';
        note.style.color = '#E8B4B8';
        note.style.left = Math.random() * 100 + '%';
        note.style.top = Math.random() * 100 + '%';
        note.style.opacity = '0';
        note.style.pointerEvents = 'none';
        note.style.animation = 'musicFloat 8s ease-in-out forwards';

        jazzNotes.appendChild(note);

        setTimeout(() => {
            note.remove();
        }, 8000);
    }, 3000);
}

// ===================================
// CARD INTERACTIONS
// ===================================

document.querySelectorAll('.content-card, .ai-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===================================
// DYNAMIC CSS ANIMATIONS
// ===================================

const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    @keyframes particleFade {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-50px) scale(0);
        }
    }

    section.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }

    .content-card, .ai-card {
        will-change: transform;
    }
`;
document.head.appendChild(style);

// ===================================
// EASTER EGG: CLICK ON NAME
// ===================================

document.querySelector('.main-name').addEventListener('click', function() {
    // Create heart explosion
    const hearts = ['💗', '💕', '💖', '💝', '💘'];
    const rect = this.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '10000';
        heart.style.transition = 'all 1.5s ease-out';

        document.body.appendChild(heart);

        const angle = (Math.PI * 2 * i) / 20;
        const distance = 200;

        setTimeout(() => {
            heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`;
            heart.style.opacity = '0';
        }, 10);

        setTimeout(() => {
            heart.remove();
        }, 1500);
    }
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Reduce animations on low-performance devices
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
    });
}

// Log message for the builder
console.log('%c✨ Built with Love & AI ✨', 'color: #E8B4B8; font-size: 20px; font-weight: bold; font-family: Playfair Display, serif;');
console.log('%cPowered by Copado Vibe', 'color: #D4A5A5; font-size: 14px; font-family: Cormorant Garamond, serif;');
console.log('%cFrom Egypt to New Orleans, with love 💗', 'color: #C18189; font-size: 12px; font-style: italic;');
