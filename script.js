// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Copyright Year
    const yearElement = document.querySelector('footer p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.innerHTML = `&copy; ${currentYear} John Doe. All rights reserved.`;
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Offset for header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Form submission handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Form submission:', data);
            
            // Show success message
            alert('Thank you for your message, ' + data.name + '! This is a demo, so no email was actually sent.');
            
            // Clear the form
            contactForm.reset();
        });
    }

    // Scroll animation for elements (simple reveal)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply visibility class to sections
    document.querySelectorAll('section, .project-card, .about-grid').forEach(el => {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
    });
});
