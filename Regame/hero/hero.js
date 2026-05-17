// hero.js — Retro Pixel Interactions
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('hero');
    const heroContent = document.querySelector('.hero-content');

    // Efecto parallax suave en mousemove
    if (hero && heroContent) {
        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 15;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            heroContent.style.transform = `translate(${x}px, ${y}px)`;
        });

        hero.addEventListener('mouseleave', () => {
            heroContent.style.transition = 'transform 0.6s ease';
            heroContent.style.transform = 'translate(0px, 0px)';
        });

        hero.addEventListener('mouseenter', () => {
            heroContent.style.transition = 'none';
        });
    }

    // Animación counter para las stats
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerOptions = { threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                el.style.opacity = '1';
                el.style.animation = 'glitch 0.3s ease';
                observer.unobserve(el);
            }
        });
    }, observerOptions);

    statNumbers.forEach(el => observer.observe(el));
});
