// torneos.js — Retro Pixel Style
const tournaments = [
    {
        id: 1,
        game: "EA Sports FC 24",
        date: "Sábado 25 · 18:00H",
        badge: "⚽ DEPORTES",
        prize: "50€ en premios",
        spots: "32 jugadores"
    },
    {
        id: 2,
        game: "Fortnite",
        date: "Domingo 26 · 16:00H",
        badge: "🔫 BATTLE ROYALE",
        prize: "50€ en premios",
        spots: "100 jugadores"
    },
    {
        id: 3,
        game: "Counter-Strike 2",
        date: "Viernes 24 · 20:00H",
        badge: "🎯 TÁCTICO",
        prize: "Suscripción de regame pass durante 1 mes",
        spots: "16 equipos"
    },
    {
        id: 4,
        game: "Valorant",
        date: "Sábado 25 · 21:00H",
        badge: "⚡ TÁCTICO",
        prize: "100€ en premios",
        spots: "16 equipos"
    },
    {
        id: 5,
        game: "Rocket League",
        date: "Domingo 27 · 17:00H",
        badge: "🚗 MULTIJUGADOR",
        prize: "Suscribción de regame pass durante 2 meses",
        spots: "32 jugadores"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('tournaments-container');
    const formContainer = document.getElementById('form-container');
    const form = document.getElementById('tournament-form');

    // Renderizar torneos
    tournaments.forEach(t => {
        const card = document.createElement('div');
        card.className = 'tournament-card';
        card.innerHTML = `
            <div class="tournament-badge">${t.badge}</div>
            <div class="tournament-game">${t.game}</div>
            <div class="tournament-date">📅 ${t.date}</div>
            <div style="display:flex;gap:0.5rem;justify-content:center;margin-bottom:1.5rem;flex-wrap:wrap;">
                <span style="font-size:0.8rem;color:var(--accent-green)">🏆 ${t.prize}</span>
                <span style="color:var(--text-secondary);font-size:0.8rem;">· ${t.spots}</span>
            </div>
            <button class="btn btn-outline" style="width:100%" onclick="openForm('${t.game}')">
                ▶ Inscribirse
            </button>
        `;
        container.appendChild(card);
    });

    // Handle form submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const gamertag = document.getElementById('gamertag').value;
        const game = document.getElementById('selected-tournament').textContent;

        showToast(`✅ ¡Inscripción confirmada!\n${name} (${gamertag})\nen ${game}`);
        form.reset();
        closeForm();
    });
});

function openForm(game) {
    document.getElementById('selected-tournament').textContent = game;
    const formContainer = document.getElementById('form-container');
    formContainer.classList.remove('hidden');
    formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeForm() {
    document.getElementById('form-container').classList.add('hidden');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    toastMessage.textContent = message;
    void toast.offsetWidth;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
}
