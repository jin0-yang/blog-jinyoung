// 1. Dark Mode Toggle Logic
const darkModeToggle = document.getElementById('dark-mode-toggle');
const darkModeIcon = document.getElementById('dark-mode-icon');
const html = document.documentElement;

// Check for saved preference
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
    darkModeIcon.textContent = 'light_mode';
} else {
    html.classList.remove('dark');
    darkModeIcon.textContent = 'dark_mode';
}

darkModeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        html.classList.add('light');
        darkModeIcon.textContent = 'dark_mode';
        localStorage.theme = 'light';
    } else {
        html.classList.remove('light');
        html.classList.add('dark');
        darkModeIcon.textContent = 'light_mode';
        localStorage.theme = 'dark';
    }
});

// 2. Mobile Menu Toggle Logic
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');

function toggleMenu() {
    if (mobileMenu.classList.contains('translate-x-full')) {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
    } else {
        mobileMenu.classList.remove('translate-x-0');
        mobileMenu.classList.add('translate-x-full');
    }
}

mobileMenuToggle.addEventListener('click', toggleMenu);

// 3. Scroll Reveal Animation Logic
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.scroll-reveal').forEach(el => {
    observer.observe(el);
});

// 4. Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Console Splash Message
console.log(
    '%c WKU_ENG3 | Digital Curator v2.0 %c',
    'background: #005da7; color: #fff; font-weight: bold; padding: 4px 8px; border-radius: 4px;',
    'color: #005da7; font-weight: bold;'
);
console.log('Building the future of computer education at Wonkwang University.');
