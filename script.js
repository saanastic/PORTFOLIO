// Cinematic Intro Sequence
document.addEventListener('DOMContentLoaded', () => {
    const intro = document.getElementById('cinematic-intro');
    const introText = document.getElementById('intro-text');
    const wizardText = document.getElementById('wizard-text');
    const tapText = document.getElementById('tap-text');
    const magicalBook = document.getElementById('magical-book');
    const bookGlow = document.getElementById('book-glow');
    const lightBurst = document.getElementById('light-burst');
    const mainContent = document.querySelector('.main-content');
    const magicBeginsPage = document.getElementById('magic-begins-page');

    // Hide main content initially
    mainContent.style.display = 'none';
    magicBeginsPage.style.display = 'none';

    // Initialize intro particles
    initIntroParticles();

    // Start cinematic sequence
    setTimeout(() => {
        // Step 1: Show "A new wizard has entered..."
        gsap.to(wizardText, {
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            onComplete: () => {
                // Step 2: Show "Tap to begin your journey"
                setTimeout(() => {
                    gsap.to(tapText, {
                        opacity: 1,
                        duration: 1,
                        ease: 'power2.out'
                    });
                }, 500);
            }
        });
    }, 1000);

    // Click handler for intro
    intro.addEventListener('click', () => {
        // Hide text and show book
        gsap.to([wizardText, tapText], {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => {
                // Show magical book
                gsap.to(magicalBook, {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    ease: 'back.out(1.7)',
                    onComplete: () => {
                        // Add floating animation and glow
                        gsap.to(magicalBook, {
                            y: '+=10',
                            duration: 2,
                            ease: 'power2.inOut',
                            yoyo: true,
                            repeat: -1
                        });
                        gsap.to(bookGlow, {
                            opacity: 1,
                            duration: 1,
                            ease: 'power2.out'
                        });
                    }
                });
            }
        });
    });

    // Click handler for book
    magicalBook.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Book opening animation
        gsap.to(magicalBook, {
            scale: 1.2,
            duration: 0.5,
            ease: 'power2.out',
            onComplete: () => {
                // Light burst
                gsap.to(lightBurst, {
                    width: '200vw',
                    height: '200vw',
                    opacity: 1,
                    duration: 1,
                    ease: 'power2.out',
                    onComplete: () => {
                        // Transition to main content
                        gsap.to(intro, {
                            opacity: 0,
                            duration: 1,
                            ease: 'power2.out',
                            onComplete: () => {
                                intro.style.display = 'none';
                                mainContent.style.display = 'block';

                                // Initialize scrollable functionality
                                initScrollable();
                                initParticles();
                                initSound();
                            }
                        });
                    }
                });
            }
        });
    });
});

// Skip intro function
function skipIntro() {
    const intro = document.getElementById('cinematic-intro');
    const mainContent = document.querySelector('.main-content');

    gsap.to(intro, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
            intro.style.display = 'none';
            mainContent.style.display = 'block';
            initScrollable();
            initParticles();
            initSound();
        }
    });
}

// Initialize intro particles
function initIntroParticles() {
    const canvas = document.getElementById('intro-particles');
    const ctx = canvas.getContext('2d');
    const particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.opacity = Math.random() * 0.5 + 0.2;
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
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(218, 165, 32, ${this.opacity})`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 50; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

// Initialize scrollable functionality
function initScrollable() {
    // Initialize scroll-triggered animations
    initScrollAnimations();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize interactive elements
    initInteractiveElements();
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
let currentTheme = 'dark';

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeIcon.textContent = currentTheme === 'dark' ? '🪄' : '☀️';
    
    // GSAP animation for theme change
    gsap.fromTo('body', 
        { opacity: 0.8 }, 
        { opacity: 1, duration: 0.5, ease: 'power2.out' }
    );
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero animations
gsap.from('.hero-title', {
    duration: 1.5,
    y: 50,
    opacity: 0,
    ease: 'power3.out'
});

gsap.from('.hero-subtitle', {
    duration: 1.5,
    y: 30,
    opacity: 0,
    delay: 0.3,
    ease: 'power3.out'
});

gsap.from('.cta-button', {
    duration: 1,
    y: 20,
    opacity: 0,
    delay: 0.6,
    ease: 'power3.out'
});

// Floating candles animation
gsap.to('.floating-candle', {
    y: 'random(-20, 20)',
    rotation: 'random(-10, 10)',
    duration: 'random(3, 6)',
    ease: 'none',
    repeat: -1,
    yoyo: true,
    stagger: 0.5
});

// Section animations on scroll
const sections = gsap.utils.toArray('section:not(#hero)');

sections.forEach(section => {
    gsap.from(section.querySelector('.section-title'), {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from(section.querySelectorAll('.about-content, .projects-grid, .skills-grid, .owl-post-system'), {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
    });
});

// Footsteps animation
gsap.from('.footprint', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    x: -50,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    ease: 'power3.out'
});

// Project cards hover effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Skill progress bars animation
gsap.from('.skill-progress', {
    scrollTrigger: {
        trigger: '.skills',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    width: 0,
    duration: 1.5,
    stagger: 0.2,
    ease: 'power3.out'
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
const parchmentForm = document.getElementById('parchment-form');
const owlBird = document.getElementById('owl-bird');
const carriedLetter = document.getElementById('carried-letter');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
        showToast('Please fill in all fields.');
        return;
    }
    
    // Start parchment folding animation
    parchmentForm.classList.add('parchment-folding');
    
    // After folding, release the owl
    setTimeout(() => {
        owlBird.classList.add('owl-flying-away');
        carriedLetter.classList.add('letter-visible');
        
        // Reset after animation
        setTimeout(() => {
            parchmentForm.classList.remove('parchment-folding');
            owlBird.classList.remove('owl-flying-away');
            carriedLetter.classList.remove('letter-visible');
            
            // Show success toast and reset form
            showToast('Mischief Managed! Message sent.');
            contactForm.reset();
        }, 3000);
    }, 1000);
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(26, 26, 46, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(26, 26, 46, 0.9)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    }
});

// Typing effect for hero subtitle (optional)
const heroSubtitle = document.querySelector('.hero-subtitle');
const originalText = heroSubtitle.textContent;
let i = 0;

function typeWriter() {
    if (i < originalText.length) {
        heroSubtitle.textContent = originalText.substring(0, i + 1);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// Uncomment to enable typing effect
// setTimeout(typeWriter, 1000);

// Particle trail effect for cursor (optional enhancement)
const particles = [];
const particleCount = 20;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.position = 'fixed';
    particle.style.pointerEvents = 'none';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.background = 'var(--gold)';
    particle.style.borderRadius = '50%';
    particle.style.opacity = '0';
    document.body.appendChild(particle);
    particles.push({
        element: particle,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        life: 0
    });
}

let particleIndex = 0;

function updateParticles() {
    particles.forEach((particle, index) => {
        if (particle.life > 0) {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.1; // gravity
            particle.life -= 0.02;
            particle.element.style.left = particle.x + 'px';
            particle.element.style.top = particle.y + 'px';
            particle.element.style.opacity = particle.life;
        }
    });
    
    requestAnimationFrame(updateParticles);
}

updateParticles();

// Create particle on mouse move
document.addEventListener('mousemove', (e) => {
    const particle = particles[particleIndex];
    particle.x = e.clientX;
    particle.y = e.clientY;
    particle.vx = (Math.random() - 0.5) * 2;
    particle.vy = (Math.random() - 0.5) * 2 - 1;
    particle.life = 1;
    particleIndex = (particleIndex + 1) % particleCount;
});

// Initialize scrollable functionality
function initScrollable() {
    // Initialize scroll-triggered animations
    initScrollAnimations();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize interactive elements
    initInteractiveElements();
}

function initScrollAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations
    gsap.from('.hero-title', {
        duration: 1.5,
        y: 50,
        opacity: 0,
        ease: 'power3.out'
    });

    gsap.from('.hero-subtitle', {
        duration: 1.5,
        y: 30,
        opacity: 0,
        delay: 0.3,
        ease: 'power3.out'
    });

    gsap.from('.cta-button', {
        duration: 1,
        y: 20,
        opacity: 0,
        delay: 0.6,
        ease: 'power3.out'
    });

    // Section animations on scroll
    const sections = gsap.utils.toArray('section:not(#hero)');

    sections.forEach(section => {
        gsap.from(section.querySelector('.section-title'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.from(section.querySelectorAll('.about-content, .projects-grid, .skills-grid, .owl-post-system'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power3.out'
        });
    });

    // Floating candles animation
    gsap.to('.floating-candle', {
        y: 'random(-20, 20)',
        rotation: 'random(-10, 10)',
        duration: 'random(3, 6)',
        ease: 'none',
        repeat: -1,
        yoyo: true,
        stagger: 0.5
    });

    // Footsteps animation
    gsap.from('.footprint', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out'
    });

    // Skill progress bars animation
    gsap.from('.skill-progress', {
        scrollTrigger: {
            trigger: '.skills',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        width: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'power3.out'
    });
}

function initNavigation() {
    // Navigation Toggle for Mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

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
}

function initInteractiveElements() {
    // Project cards hover effect
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.05,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        // Add click handler for project modal
        card.addEventListener('click', () => {
            const projectId = card.dataset.project;
            if (projectId) {
                openProjectModal(projectId);
            }
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showToast('Please fill in all fields.');
                return;
            }
            
            // Show success toast
            showToast('Mischief Managed! Message sent.');
            contactForm.reset();
        });
    }

    // Navbar background change on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(26, 26, 46, 0.95)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(26, 26, 46, 0.9)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
            }
        }
    });

    // Close modal functionality
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeProjectModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target.id === 'project-modal') {
                closeProjectModal();
            }
        });
    }

    // Easter egg functionality
    const easterEgg = document.querySelector('.easter-egg');
    if (easterEgg) {
        easterEgg.addEventListener('click', revealEasterEgg);
    }
}

// Project Modal Functions
function openProjectModal(projectId) {
    const modal = document.getElementById('project-modal');
    const modalDetails = document.getElementById('modal-details');

    const projects = {
        1: {
            title: 'Portfolio Website',
            description: 'This very spellbook you\'re reading! A fully interactive magical portfolio built with HTML, CSS, JavaScript, and GSAP animations.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Canvas API'],
            link: '#'
        },
        2: {
            title: 'E-Commerce Platform',
            description: 'A magical shopping experience with cart functionality, payment integration, and responsive design.',
            tech: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
            link: '#'
        },
        3: {
            title: 'Interactive Game',
            description: 'A wizarding duel simulator with real-time multiplayer capabilities and stunning visual effects.',
            tech: ['JavaScript', 'Canvas API', 'WebGL', 'Socket.io'],
            link: '#'
        }
    };

    const project = projects[projectId];
    modalDetails.innerHTML = `
        <h2>${project.title}</h2>
        <p>${project.description}</p>
        <h3>Technical Spells Used:</h3>
        <div class="tech-stack">
            ${project.tech.map(tech => `<span class="tech-item">${tech}</span>`).join('')}
        </div>
        <a href="${project.link}" class="project-link" target="_blank">View Live Demo</a>
    `;

    modal.style.display = 'block';
    gsap.from(modal, { opacity: 0, scale: 0.8, duration: 0.3 });
}

function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    gsap.to(modal, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        onComplete: () => {
            modal.style.display = 'none';
        }
    });
}

// Easter Egg
function revealEasterEgg() {
    const easterEgg = document.querySelector('.easter-egg');
    gsap.to(easterEgg, {
        rotation: 360,
        scale: 2,
        duration: 1,
        ease: 'back.out(1.7)',
        onComplete: () => {
            showToast('🪄 Mischief Managed! You found the secret spell!');
        }
    });
}

// Sound Management
let soundEnabled = false;
let audioContext;
let pageFlipSound;

function initSound() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
        console.log('Web Audio API not supported');
    }
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    const soundToggle = document.getElementById('sound-toggle');

    if (soundEnabled) {
        soundToggle.innerHTML = '🔊';
        // Initialize audio context on user interaction
        if (audioContext && audioContext.state === 'suspended') {
            audioContext.resume();
        }
    } else {
        soundToggle.innerHTML = '🔇';
    }
}

function playPageFlipSound() {
    if (!soundEnabled || !audioContext) return;

    // Create a simple page flip sound using oscillator
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Initialize particles for main content
function initParticles() {
    const canvas = document.getElementById('dust-particles');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const particles = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class DustParticle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.5 ? '#FFD700' : '#DAA520';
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
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `${this.color}${Math.floor(this.opacity * 255).toString(16).padStart(2, '0')}`;
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) {
        particles.push(new DustParticle());
    }

    function animateDust() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animateDust);
    }

    animateDust();
}

// Sound toggle event listener
document.getElementById('sound-toggle').addEventListener('click', toggleSound);

// Enhanced toast function
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Sound toggle with 'M' key
    if (e.key.toLowerCase() === 'm') {
        toggleSound();
    }

    // Skip intro with 'S' key
    if (e.key.toLowerCase() === 's' && document.getElementById('cinematic-intro').style.display !== 'none') {
        skipIntro();
    }

    // Easter egg with 'E' key
    if (e.key.toLowerCase() === 'e') {
        revealEasterEgg();
    }
});

// Add loading screen functionality
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        gsap.to(loadingScreen, {
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            onComplete: () => {
                loadingScreen.style.display = 'none';
            }
        });
    }
});

// Add resize handler for canvas particles
window.addEventListener('resize', () => {
    const canvases = ['intro-particles', 'dust-particles'];
    canvases.forEach(id => {
        const canvas = document.getElementById(id);
        if (canvas) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
    });
});

// Performance optimization - pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause heavy animations
        gsap.globalTimeline.pause();
    } else {
        // Resume animations
        gsap.globalTimeline.resume();
    }
});

// Add touch support for mobile devices
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
    if (!touchStartX || !touchStartY) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;

    // Horizontal swipe for page flipping
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0 && currentPage < totalPages) {
            flipPage(1); // Swipe left - next page
        } else if (diffX < 0 && currentPage > 1) {
            flipPage(-1); // Swipe right - previous page
        }
    }

    touchStartX = 0;
    touchStartY = 0;
});

// Add accessibility features
document.addEventListener('keydown', (e) => {
    // Escape key to close modal
    if (e.key === 'Escape') {
        closeProjectModal();
    }

    // Tab navigation improvements
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

// Add print functionality
function printBook() {
    window.print();
}

// Add share functionality (if needed)
function shareBook() {
    if (navigator.share) {
        navigator.share({
            title: 'Saanvi Arora\'s Magical Portfolio',
            text: 'Check out this enchanted portfolio spellbook!',
            url: window.location.href
        });
    } else {
        // Fallback - copy URL to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('🔗 Portfolio URL copied to clipboard!');
        });
    }
}

// Parallax Effect for Hogwarts Background
function initParallax() {
    const hogwartsBg = document.querySelector('.hogwarts-background');
    let lastScrollY = window.scrollY;

    function updateParallax() {
        const scrollY = window.scrollY;
        const deltaY = scrollY - lastScrollY;

        if (hogwartsBg) {
            const currentTransform = getComputedStyle(hogwartsBg).transform;
            const matrix = new DOMMatrix(currentTransform);
            const currentY = matrix.m42 || 0;

            // Subtle parallax movement
            const newY = currentY - deltaY * 0.3;
            gsap.set(hogwartsBg, { y: newY });
        }

        lastScrollY = scrollY;
        requestAnimationFrame(updateParallax);
    }

    updateParallax();
}

// Lightning Effects
function initLightning() {
    function createLightning() {
        const lightning = document.createElement('div');
        lightning.className = 'lightning-flash';
        document.body.appendChild(lightning);

        // Remove lightning after animation
        setTimeout(() => {
            if (lightning.parentNode) {
                lightning.parentNode.removeChild(lightning);
            }
        }, 600);
    }

    // Random lightning every 30-90 seconds
    function scheduleLightning() {
        const delay = Math.random() * 60000 + 30000; // 30-90 seconds
        setTimeout(() => {
            createLightning();
            scheduleLightning();
        }, delay);
    }

    // Start lightning schedule
    setTimeout(scheduleLightning, Math.random() * 30000 + 10000);
}

// Enhanced fog transition
function showFogTransition() {
    const fog = document.getElementById('fog-transition');
    if (fog) {
        fog.classList.add('active');
        setTimeout(() => {
            fog.classList.remove('active');
        }, 1200);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all systems
    initSound();
    initParticles();
    initParallax();
    initLightning();

    // Add global event listeners
    document.addEventListener('click', (e) => {
        // Close any open dropdowns or menus when clicking outside
        if (!e.target.closest('.dropdown') && !e.target.closest('.menu-toggle')) {
            // Close dropdowns if any
        }
    });
});