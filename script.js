// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==================== HAMBURGER MENU ====================
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLLING ====================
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

// ==================== INTERSECTION OBSERVER FOR AOS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all elements with data-aos
document.querySelectorAll('[data-aos]').forEach(element => {
    observer.observe(element);
});

// ==================== LIGHTBOX FUNCTIONALITY ====================
let currentLightboxIndex = 0;

function openLightbox(index) {
    currentLightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('active');
    updateLightbox();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

function nextLightbox() {
    currentLightboxIndex++;
    if (currentLightboxIndex >= 6) {
        currentLightboxIndex = 0;
    }
    updateLightbox();
}

function previousLightbox() {
    currentLightboxIndex--;
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = 5;
    }
    updateLightbox();
}

function updateLightbox() {
    document.getElementById('lightboxCounter').textContent = `${currentLightboxIndex + 1} / 6`;
}

// Close lightbox on background click
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Close lightbox with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Navigate lightbox with arrow keys
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (lightbox.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            nextLightbox();
        } else if (e.key === 'ArrowLeft') {
            previousLightbox();
        }
    }
});

// ==================== CONTACT FORM ====================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // Create WhatsApp message
    const whatsappMessage = `Hola S.A.J.,%0AMe llamo ${name}%0AEmail: ${email}%0AMensaje: ${message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/573001234567?text=${whatsappMessage}`, '_blank');
    
    // Clear form
    this.reset();
    
    // Show success message
    alert('Tu mensaje ha sido preparado. Se abrirá WhatsApp para enviar el mensaje.');
});

// ==================== SLIDER ANIMATION ====================
function setupClientsSlider() {
    const slider = document.querySelector('.clients-slider');
    if (!slider) return;
}

// Initialize slider when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupClientsSlider);
} else {
    setupClientsSlider();
}

// ==================== SCROLL TO TOP BUTTON ====================
function showScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #c41e3a, #dc2f45);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 999;
        transition: all 0.3s ease;
        font-size: 1.2rem;
    `;

    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'flex';
        } else {
            scrollBtn.style.display = 'none';
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollBtn.addEventListener('mouseenter', () => {
        scrollBtn.style.transform = 'scale(1.1)';
    });

    scrollBtn.addEventListener('mouseleave', () => {
        scrollBtn.style.transform = 'scale(1)';
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showScrollToTop);
} else {
    showScrollToTop();
}

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const floatingCube = document.querySelector('.floating-cube');
    
    if (floatingCube) {
        floatingCube.style.transform = `translateY(${scrolled * 0.5}px) rotateZ(${scrolled * 0.5}deg)`;
    }
});

// ==================== HERO SECTION ENHANCEMENTS ====================
function enhanceHeroSection() {
    const heroSection = document.querySelector('.hero-slide');
    if (!heroSection) return;

    // Add subtle mouse follow effect to floating cube
    document.addEventListener('mousemove', (e) => {
        const cube = document.querySelector('.floating-cube');
        if (!cube) return;

        const mouseX = (e.clientX / window.innerWidth) - 0.5;
        const mouseY = (e.clientY / window.innerHeight) - 0.5;

        cube.style.transform = `translateY(${mouseY * 50}px) translateX(${mouseX * 30}px) rotateZ(${Math.atan2(mouseY, mouseX) * 10}deg)`;
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceHeroSection);
} else {
    enhanceHeroSection();
}

// ==================== SERVICE CARDS HOVER EFFECT ====================
function setupServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupServiceCards);
} else {
    setupServiceCards();
}

// ==================== PRODUCT CARD ANIMATIONS ====================
function setupProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            const badge = this.querySelector('.product-badge');
            if (badge) {
                badge.style.animation = 'slideIn 0.3s ease forwards';
            }
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupProductCards);
} else {
    setupProductCards();
}

// Add CSS animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(20px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ==================== FORM INPUT EFFECTS ====================
function setupFormInputs() {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.backgroundColor = '#f9f9f9';
        });
        
        input.addEventListener('blur', function() {
            this.style.backgroundColor = '#ffffff';
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupFormInputs);
} else {
    setupFormInputs();
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
    const stats = document.querySelectorAll('.stat h4');
    const values = ['500+', '1000+', '98%'];
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target.closest('.about-stats');
                const counters = target.querySelectorAll('.stat h4');
                
                counters.forEach((counter, index) => {
                    counter.textContent = values[index];
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const aboutSection = document.querySelector('.about-stats');
    if (aboutSection) {
        observer.observe(aboutSection);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateCounters);
} else {
    animateCounters();
}

// ==================== UTILITY: Add smooth page load ==================== 
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ==================== LAZY LOAD IMAGES (FUTURE USE) ====================
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLazyLoading);
} else {
    setupLazyLoading();
}

// ==================== PREVENT CONSOLE ERRORS ====================
console.log('%cS.A.J. - Soluciones Empresariales Premium', 'color: #c41e3a; font-size: 16px; font-weight: bold;');
console.log('%cSitio web profesional - © 2024', 'color: #999; font-size: 12px;');

// ==================== ACCESSIBILITY ====================
// Improve keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// Add focus styles
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    body.keyboard-nav a:focus,
    body.keyboard-nav button:focus,
    body.keyboard-nav input:focus,
    body.keyboard-nav textarea:focus {
        outline: 2px solid #c41e3a;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);
