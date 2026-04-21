// Menu functionality
const menuBtn = document.getElementById('menu-btn');
const menuPanel = document.getElementById('menu-panel');
const menuClose = document.getElementById('menu-close');
const menuOverlay = document.getElementById('menu-overlay');

menuBtn.addEventListener('click', () => {
    menuPanel.classList.add('active');
    menuOverlay.classList.add('active');
});

menuClose.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

function closeMenu() {
    menuPanel.classList.remove('active');
    menuOverlay.classList.remove('active');
}

// Close menu when clicking on a link
document.querySelectorAll('.menu-items a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Search functionality
const searchBtn = document.getElementById('search-btn');
const searchPanel = document.getElementById('header__search');

searchBtn.addEventListener('click', () => {
    const searchPanel = document.querySelector('.header__search');
    searchPanel.classList.toggle('active');
});

// Search input focus
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('focus', () => {
        searchPanel.classList.add('active');
    });
}

// Read More functionality
const readMoreBtn = document.querySelector('.read-more-btn');
if (readMoreBtn) {
    readMoreBtn.addEventListener('click', function() {
        const text = this.textContent;
        if (text.includes('Read More')) {
            this.textContent = 'Read Less ▲';
        } else {
            this.textContent = 'Read More ▼';
        }
    });
}

// Gallery hover effects
const galleryItems = document.querySelectorAll('.gallery__item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
});

// Form submission
const contactForm = document.querySelector('.contact__form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Simple validation
        if (name && email && message) {
            alert(`Thank you ${name}! Your message has been sent. We'll get back to you at ${email} soon.`);
            this.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Smooth scroll for menu links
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

// Close search panel when clicking outside
document.addEventListener('click', (e) => {
    const searchPanelEl = document.querySelector('.header__search');
    const searchBtnEl = document.getElementById('search-btn');
    
    if (searchPanelEl && searchPanelEl.classList.contains('active') && 
        !searchPanelEl.contains(e.target) && 
        !searchBtnEl.contains(e.target)) {
        searchPanelEl.classList.remove('active');
    }
});

console.log('Portfolio website loaded successfully!');
