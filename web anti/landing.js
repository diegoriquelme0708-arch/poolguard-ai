/**
 * PoolGuard AI Landing Page Interactions
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Intersection Observer for Fade-In animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class to trigger the CSS transition
                entry.target.classList.add('visible');
                // Unobserve the element after it has faded in once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Select all elements with the 'fade-in-up' class
    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // 2. Navbar Scroll Effect (Optional enhancement)
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-2');
            navbar.classList.remove('py-4');
            // Add slight shadow to the glass panel inside the nav
            const glassPanel = navbar.querySelector('.glass-panel');
            if (glassPanel) {
                glassPanel.classList.add('shadow-lg', 'shadow-cyan-500/5');
            }
        } else {
            navbar.classList.add('py-4');
            navbar.classList.remove('py-2');
            const glassPanel = navbar.querySelector('.glass-panel');
            if (glassPanel) {
                glassPanel.classList.remove('shadow-lg', 'shadow-cyan-500/5');
            }
        }
    });
});

// Footer Modal Logic
window.openFooterModal = function(title, content) {
    document.getElementById('footer-modal-title').innerText = title;
    document.getElementById('footer-modal-content').innerText = content;
    
    const modal = document.getElementById('footer-modal');
    const modalCard = document.getElementById('footer-modal-card');
    
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modalCard.classList.remove('translate-y-8');
};

window.closeFooterModal = function() {
    const modal = document.getElementById('footer-modal');
    const modalCard = document.getElementById('footer-modal-card');
    
    modal.classList.add('opacity-0', 'pointer-events-none');
    modalCard.classList.add('translate-y-8');
};
