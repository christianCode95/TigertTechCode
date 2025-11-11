// Menu Mobile
// REMOVA ESTE CÓDIGO COMPLETAMENTE
const mobileMenu = document.querySelector('.mobile-menu');
const navMenu = document.querySelector('nav ul');

// Criar overlay
const navOverlay = document.createElement('div');
navOverlay.className = 'nav-overlay';
document.body.appendChild(navOverlay);

mobileMenu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navOverlay.classList.toggle('active');
    mobileMenu.querySelector('i').classList.toggle('fa-bars');
    mobileMenu.querySelector('i').classList.toggle('fa-times');
});

// Fechar menu ao clicar no overlay
navOverlay.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    mobileMenu.querySelector('i').classList.add('fa-bars');
    mobileMenu.querySelector('i').classList.remove('fa-times');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        mobileMenu.querySelector('i').classList.add('fa-bars');
        mobileMenu.querySelector('i').classList.remove('fa-times');
    });
});
// Smooth Scroll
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

// Back to top functionality
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


// Testimonials Slider
const testimonialsSlider = document.getElementById('testimonials-slider');
const prevButton = document.getElementById('prev-testimonial');
const nextButton = document.getElementById('next-testimonial');

if (testimonialsSlider && prevButton && nextButton) {
    let scrollAmount = 0;
    const scrollStep = 370;

    nextButton.addEventListener('click', () => {
        const maxScroll = testimonialsSlider.scrollWidth - testimonialsSlider.clientWidth;
        scrollAmount = Math.min(scrollAmount + scrollStep, maxScroll);
        testimonialsSlider.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    prevButton.addEventListener('click', () => {
        scrollAmount = Math.max(scrollAmount - scrollStep, 0);
        testimonialsSlider.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        newsletterSuccess.style.display = 'block';
        this.reset();
        setTimeout(() => {
            newsletterSuccess.style.display = 'none';
        }, 5000);
    });
}

// Animações ao rolar a página
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animação
document.querySelectorAll('.card, .skill-item, .service-card, .gallery-item, .creator-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});