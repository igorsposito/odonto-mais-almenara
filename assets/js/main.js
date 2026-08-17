// ROLAGEM SUAVE NOS LINKS INTERNOS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// REVEAL ANIMATION ON SCROLL
const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Aplica animação nos elementos chave
document.querySelectorAll('.service-card, .problem-card, .testimonial-card, .about-card-grid, .faq-item').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
});

// REDIRECIONAMENTO E TRACKING DE WHATSAPP
const wppButtons = document.querySelectorAll('a[href*="wa.me"]');
wppButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Pixel do Meta (se estiver configurado)
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }
    });
});

// ACCORDION FAQ
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        
        // Sincroniza fechar os outros ao abrir um
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) item.classList.remove('active');
        });

        faqItem.classList.toggle('active');
    });
});