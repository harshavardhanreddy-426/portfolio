/* ========================================
   DOM Elements
   ======================================== */

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLink = document.querySelectorAll('.nav-link');
const scrollProgress = document.querySelector('.scroll-progress');
const backToTopBtn = document.querySelector('.back-to-top');
const contactForm = document.getElementById('contactForm');
const typingText = document.querySelector('.typing-text');

/* ========================================
   Typing Effect
   ======================================== */

const phrases = [
    'Java Full Stack Developer',
    'Problem Solver',
    'Tech Enthusiast',
    'Continuous Learner'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 100;
const deleteSpeed = 50;
const delayBetweenPhrases = 2000;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(typeEffect, typeSpeed);
        } else {
            setTimeout(typeEffect, deleteSpeed);
        }
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(typeEffect, delayBetweenPhrases);
        } else {
            setTimeout(typeEffect, typeSpeed);
        }
    }
}

function initTyping() {
    if (typingText) {
        typeEffect();
    }
}

/* ========================================
   Smooth Scrolling
   ======================================== */

function smoothScroll(e) {
    if (e.target.tagName !== 'A') return;
    
    const href = e.target.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    
    e.preventDefault();
    
    const targetElement = document.querySelector(href);
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        closeMenu();
    }
}

document.addEventListener('click', smoothScroll);

/* ========================================
   Navbar Active Links
   ======================================== */

function updateActiveLink() {
    const sections = document.querySelectorAll('section');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLink.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

/* ========================================
   Mobile Navigation
   ======================================== */

function toggleMenu() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
}

function closeMenu() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', toggleMenu);

document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        closeMenu();
    }
});

/* ========================================
   Scroll Progress Bar
   ======================================== */

function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = window.scrollY / windowHeight;
    scrollProgress.style.width = scrolled * 100 + '%';
}

window.addEventListener('scroll', updateScrollProgress);

/* ========================================
   Back to Top Button
   ======================================== */

function toggleBackToTop() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
}

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

window.addEventListener('scroll', toggleBackToTop);

/* ========================================
   Scroll Reveal Animation
   ======================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Stagger animation for multiple elements
            const children = entry.target.querySelectorAll('.project-card, .about-card, .skill-category, .timeline-item');
            children.forEach((child, index) => {
                child.style.animation = `fadeInUp 0.6s ease forwards`;
                child.style.animationDelay = `${index * 0.1}s`;
            });
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll(
    '.about, .skills, .experience, .projects, .resume, .contact'
);

animateElements.forEach(el => {
    observer.observe(el);
});

/* ========================================
   Form Validation & Submission
   ======================================== */

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('messageError').textContent = '';
    
    // Validate name
    if (name.length === 0) {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
    } else if (name.length < 2) {
        document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
        isValid = false;
    }
    
    // Validate email
    if (email.length === 0) {
        document.getElementById('emailError').textContent = 'Email is required';
        isValid = false;
    } else if (!validateEmail(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Validate message
    if (message.length === 0) {
        document.getElementById('messageError').textContent = 'Message is required';
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
        isValid = false;
    }
    
    return isValid;
}

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Form is valid - in production, you would send this data to a server
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Log form data (replace with actual API call in production)
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '✓ Message Sent!';
        submitBtn.style.backgroundColor = '#10B981';
        
        // Reset form
        contactForm.reset();
        
        // Restore button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
        }, 3000);
    }
});

/* ========================================
   Real-time Form Validation
   ======================================== */

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

nameInput.addEventListener('blur', () => {
    if (nameInput.value.trim().length > 0 && nameInput.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
    } else {
        document.getElementById('nameError').textContent = '';
    }
});

emailInput.addEventListener('blur', () => {
    if (emailInput.value.trim().length > 0 && !validateEmail(emailInput.value)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
    } else {
        document.getElementById('emailError').textContent = '';
    }
});

messageInput.addEventListener('blur', () => {
    if (messageInput.value.trim().length > 0 && messageInput.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
    } else {
        document.getElementById('messageError').textContent = '';
    }
});

/* ========================================
   Initialization
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initTyping();
    updateActiveLink();
    toggleBackToTop();
});

/* ========================================
   Performance: Debounce Scroll Events
   ======================================== */

let scrollTimeout;

function debounceScroll(func, delay) {
    return function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(func, delay);
    };
}

window.addEventListener('scroll', debounceScroll(updateActiveLink, 100));

/* ========================================
   Accessibility: Keyboard Navigation
   ======================================== */

document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        closeMenu();
    }
    
    // Smooth scroll on Enter for links
    if (e.key === 'Enter' && e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                closeMenu();
            }
        }
    }
});

/* ========================================
   Prefers Reduced Motion
   ======================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
    
    // Disable animations for users who prefer reduced motion
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

/* ========================================
   Service Worker Registration (Optional)
   ======================================== */

if ('serviceWorker' in navigator) {
    // Uncomment to enable service worker for offline support
    // navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed:', err));
}

/* ========================================
   Dynamic Year in Footer
   ======================================== */

const footerYear = new Date().getFullYear();
const copyrightElement = document.querySelector('.footer-copyright');
if (copyrightElement) {
    copyrightElement.textContent = `© ${footerYear} Harsha Vardhan Reddy. All rights reserved.`;
}
