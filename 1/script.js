// Custom cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

// Scale cursor on hover
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(1.5)';
        cursorFollower.style.transform = 'scale(1.5)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
    });
});

// Smooth scrolling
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

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.8)';
    }
});


// Language switcher
const langButtons = document.querySelectorAll('.lang-btn');
let currentLang = 'en';

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang === currentLang) return;
        
        currentLang = lang;
        
        // Update active button
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update all translatable elements
        document.querySelectorAll('[data-' + lang + ']').forEach(el => {
            const translation = el.getAttribute('data-' + lang);
            if (el.tagName === 'H1' && el.classList.contains('glitch')) {
                el.textContent = translation;
                el.setAttribute('data-text', translation);
            } else {
                el.textContent = translation;
            }
        });
    });
});


// Loader
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);
});

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
});

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-theme');
}

// Scroll to Top
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const isActive = faqItem.classList.contains('active');
        
        // Close all FAQ items
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.classList.add('active');
        }
    });
});


// Available Badge - Show only during working hours
function checkAvailability() {
    const badge = document.querySelector('.available-badge');
    const now = new Date();
    
    // Convert to Kyiv time (UTC+2)
    const kyivTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Kiev' }));
    const hours = kyivTime.getHours();
    const minutes = kyivTime.getMinutes();
    const day = kyivTime.getDay(); // 0 = Sunday, 6 = Saturday
    
    let isAvailable = false;
    
    // Check if weekend (Saturday or Sunday)
    if (day === 0 || day === 6) {
        // Weekend: 12:00 - 23:00
        isAvailable = (hours >= 12 && hours < 23) || (hours === 23 && minutes === 0);
    } else {
        // Weekday: 16:00 - 23:00
        isAvailable = (hours >= 16 && hours < 23) || (hours === 23 && minutes === 0);
    }
    
    if (isAvailable) {
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

// Check availability on load and every minute
checkAvailability();
setInterval(checkAvailability, 60000); // Check every minute


// Scroll Animations
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .skill-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
    scrollObserver.observe(el);
});

// Focus Mode Toggle
const focusToggle = document.querySelector('.focus-toggle');
let focusModeActive = false;

focusToggle.addEventListener('click', () => {
    focusModeActive = !focusModeActive;
    document.body.classList.toggle('focus-mode', focusModeActive);
    
    if (focusModeActive) {
        focusToggle.querySelector('.focus-icon').textContent = '🌙';
    } else {
        focusToggle.querySelector('.focus-icon').textContent = '🌙';
    }
});
