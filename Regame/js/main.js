// main.js
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar puntos
    updatePointsDisplay();

    // Actualizar nav activa
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Lógica simple para marcar el nav link activo
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if(href !== '#' && currentPath.includes(href.replace('../', '').replace('./', ''))) {
            // Si el currentPath incluye la ruta del href, la marcamos
            link.classList.add('active');
        } else if (currentPath.endsWith('Regame/') && href === 'index.html') {
            // Caso especial para la raíz
            link.classList.add('active');
        }
    });
});

// Función global para actualizar los puntos en la UI
function updatePointsDisplay() {
    const pointsDisplays = document.querySelectorAll('.points-display');
    const userPoints = parseInt(localStorage.getItem('regame_points')) || 0;
    pointsDisplays.forEach(display => {
        display.textContent = userPoints.toLocaleString();
    });
}

// Función global para añadir puntos
function addPoints(amount) {
    let userPoints = parseInt(localStorage.getItem('regame_points')) || 0;
    userPoints += amount;
    localStorage.setItem('regame_points', userPoints);
    updatePointsDisplay();
    
    // Animación del contador de puntos en la navbar
    const pointsBadge = document.querySelector('.user-points');
    if(pointsBadge) {
        pointsBadge.style.transform = 'scale(1.1)';
        pointsBadge.style.boxShadow = '0 0 15px rgba(0, 255, 102, 0.5)';
        setTimeout(() => {
            pointsBadge.style.transform = 'scale(1)';
            pointsBadge.style.boxShadow = 'none';
        }, 300);
    }
}

// Función para restar puntos
function spendPoints(amount) {
    let userPoints = parseInt(localStorage.getItem('regame_points')) || 0;
    if (userPoints >= amount) {
        userPoints -= amount;
        localStorage.setItem('regame_points', userPoints);
        updatePointsDisplay();
        return true;
    }
    return false;
}

// Hacer globales las funciones
window.addPoints = addPoints;
window.spendPoints = spendPoints;
window.updatePointsDisplay = updatePointsDisplay;
