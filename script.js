// ===========================
// Date Validation
// ===========================
document.addEventListener('DOMContentLoaded', () => {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const ctaButton = document.querySelector('.cta-button');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    checkinInput.setAttribute('min', today);
    checkoutInput.setAttribute('min', today);

    // Validate checkout date when checkin changes
    checkinInput.addEventListener('change', () => {
        const checkinDate = new Date(checkinInput.value);
        const minCheckout = new Date(checkinDate);
        minCheckout.setDate(minCheckout.getDate() + 1);

        const minCheckoutStr = minCheckout.toISOString().split('T')[0];
        checkoutInput.setAttribute('min', minCheckoutStr);

        // Reset checkout if it's before new minimum
        if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
            checkoutInput.value = '';
        }
    });

    // Validate form before submission
    ctaButton.addEventListener('click', (e) => {
        const checkin = checkinInput.value;
        const checkout = checkoutInput.value;
        const guests = document.getElementById('guests').value;
        const rooms = document.getElementById('rooms').value;

        if (!checkin || !checkout || !guests || !rooms) {
            e.preventDefault();
            alert('Por favor, preencha todos os campos para verificar a disponibilidade.');
            return;
        }

        if (new Date(checkout) <= new Date(checkin)) {
            e.preventDefault();
            alert('A data de check-out deve ser posterior à data de check-in.');
            return;
        }

        // If validation passes, the onclick will trigger
        // In production, replace #airbnb-listing with actual Airbnb URL
    });
});

// ===========================
// Scroll Animations (Intersection Observer)
// ===========================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const fadeInElements = document.querySelectorAll('.espaco-section, .sports-section, .specs-section, .amenities-section, .booking-socials-section, .host-section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

fadeInElements.forEach(element => {
    observer.observe(element);
});

// ===========================
// Smooth Scroll for Navigation Links
// ===========================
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

// ===========================
// Parallax Effect on Hero
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// ===========================
// Card Hover Effects Enhancement
// ===========================
const cards = document.querySelectorAll('.sport-card, .big-card, .amenity-item');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    });
});

// ===========================
// Booking Widget Animation on Load
// ===========================
window.addEventListener('load', () => {
    const bookingWidget = document.querySelector('.booking-widget');

    if (bookingWidget) {
        setTimeout(() => {
            bookingWidget.style.animation = 'slideUp 0.8s ease forwards';
        }, 300);
    }
});

// Define slideUp animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Bento Grid Items Staggered Animation
// ===========================
const bentoItems = document.querySelectorAll('.bento-item');

const bentoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'scale(0.95)';
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                requestAnimationFrame(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                });
            }, index * 100);

            bentoObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

bentoItems.forEach(item => {
    bentoObserver.observe(item);
});

// ===========================
// Sport Cards Staggered Animation
// ===========================
const sportCards = document.querySelectorAll('.sport-card');

const sportObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

                requestAnimationFrame(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                });
            }, index * 150);

            sportObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

sportCards.forEach(card => {
    sportObserver.observe(card);
});

// ===========================
// Spec Items Animation
// ===========================
const specItems = document.querySelectorAll('.spec-item');

const specObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'scale(0.8)';
                entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                requestAnimationFrame(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                });
            }, index * 100);

            specObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

specItems.forEach(item => {
    specObserver.observe(item);
});

// ===========================
// Console Welcome Message
// ===========================
console.log('%c🏡 Casa de Campo Mairiporã', 'font-size: 20px; font-weight: bold; color: #967448;');
console.log('%cLazer, Esporte e Natureza em Mairiporã, SP', 'font-size: 14px; color: #2D2D2D;');
console.log('%cDesenvolvido com ❤️', 'font-size: 12px; color: #A88B60;');
