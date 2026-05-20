// canje.js — Retro Pixel Style
const rewards = [
    // Consolas
    {
        id: 1,
        title: "PlayStation 5",
        points: 100000,
        category: "🎮 CONSOLA",
        img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "Xbox Series X",
        points: 100000,
        category: "🎮 CONSOLA",
        img: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Nintendo Switch OLED",
        points: 80000,
        category: "🎮 CONSOLA",
        img: "https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/en_US/products/hardware/nintendo-switch-oled-model-white-set/115461-switch-oled-white-boxart-1200x675"
    },
    {
        id: 4,
        title: "Steam Deck",
        points: 90000,
        category: "🎮 CONSOLA",
        img: "https://img.anmosugoi.com/file/media-sugoi/2021/08/G9whAOfx-steamdeck-1080x609-Portada.jpg"
    },
    // Accesorios y Tarjetas
    {
        id: 5,
        title: "Mando Inalámbrico Pro",
        points: 20000,
        category: "🕹️ ACCESORIO",
        img: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        title: "Tarjeta Regalo 50€",
        points: 10000,
        category: "💳 TARJETA",
        img: "https://images.unsplash.com/photo-1589758438368-0ad531db3366?q=80&w=800&auto=format&fit=crop"
    },
    // Juegos
    {
        id: 7,
        title: "The Witcher 3: Wild Hunt",
        points: 20000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/292030/library_600x900_2x.jpg"
    },
    {
        id: 8,
        title: "Minecraft",
        points: 15000,
        category: "🕹️ JUEGO",
        img: "https://th.bing.com/th/id/R.90ff25054f51c7e9da1e3f212a2388bb?rik=DlG5plE14FOG3A&pid=ImgRaw&r=0"
    },
    {
        id: 9,
        title: "Hollow Knight",
        points: 10000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/367520/library_600x900_2x.jpg"
    },
    {
        id: 10,
        title: "Stardew Valley",
        points: 10000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/413150/library_600x900_2x.jpg"
    },
    {
        id: 11,
        title: "Baldur's Gate 3",
        points: 30000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/library_600x900_2x.jpg"
    },
    {
        id: 12,
        title: "Resident Evil 4",
        points: 15000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_600x900_2x.jpg"
    },
    {
        id: 13,
        title: "Horizon Zero Dawn",
        points: 11000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1151640/library_600x900_2x.jpg"
    },
    {
        id: 14,
        title: "Hades",
        points: 8000,
        category: "🕹️ JUEGO",
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1145360/library_600x900_2x.jpg"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('rewards-container');
    const currentPoints = parseInt(localStorage.getItem('regame_points')) || 0;

    rewards.forEach(reward => {
        const canAfford = currentPoints >= reward.points;
        const card = document.createElement('div');
        card.className = 'reward-card';
        card.innerHTML = `
            <div class="reward-cost">${reward.points.toLocaleString()} pts</div>
            <div class="img-wrap">
                <img src="${reward.img}" alt="${reward.title}" class="reward-img">
            </div>
            <div class="reward-info">
                <div class="reward-category">${reward.category}</div>
                <h3 class="reward-title">${reward.title}</h3>
                <button class="btn-redeem"
                    onclick="redeemReward('${reward.title}', ${reward.points})"
                    ${!canAfford ? 'disabled' : ''}>
                    ${canAfford ? '▶ Canjear Ahora' : '🔒 Puntos Insuficientes'}
                </button>
            </div>
        `;
        container.appendChild(card);
    });

    // Inicializar panel de suscripción
    updateSubscriptionPanel();
});

// Función para actualizar y renderizar el panel de suscripción
function updateSubscriptionPanel() {
    const isSubscribed = localStorage.getItem('regame_subscribed') === 'true';
    const streak = parseInt(localStorage.getItem('regame_sub_streak')) || 0;
    const controlsContainer = document.getElementById('sub-controls');

    // 1. Actualizar controles de acción
    if (!isSubscribed) {
        controlsContainer.innerHTML = `
            <button class="btn-sub" onclick="subscribeClub()">▶ Unirse por 15.99€/mes</button>
        `;
        // Quitar clases active de todos los pasos
        for (let i = 1; i <= 4; i++) {
            const step = document.getElementById(`step-${i}`);
            if (step) step.className = 'streak-step';
        }
    } else {
        controlsContainer.innerHTML = `
            <button class="btn-sub active-sub">✔ Suscrito (Mes ${streak})</button>
            <button class="btn-simulate" onclick="simulateNextMonth()">⚡ Simular Mes Siguiente</button>
            <button class="btn-sub-cancel" onclick="cancelSubscription()">Cancelar</button>
        `;

        // 2. Iluminar pasos de la racha
        for (let i = 1; i <= 4; i++) {
            const step = document.getElementById(`step-${i}`);
            if (!step) continue;

            if (i < streak && i < 4) {
                step.className = 'streak-step completed';
            } else if (i === streak || (streak >= 4 && i === 4)) {
                step.className = 'streak-step active';
            } else {
                step.className = 'streak-step';
            }
        }
    }
}

// Suscribirse
window.subscribeClub = function () {
    localStorage.setItem('regame_subscribed', 'true');
    localStorage.setItem('regame_sub_streak', '1');

    if (window.addPoints) {
        window.addPoints(5000); // 5000 puntos del Mes 1
    }

    showToast("✅ ¡Te has suscrito a CLUB REGAME PASS!\n¡+5.000 puntos añadidos y 1 Alquiler Gratis!", "success");
    updateSubscriptionPanel();
    setTimeout(() => location.reload(), 2000);
};

// Simular el avance de mes para probar la racha acumulada
window.simulateNextMonth = function () {
    let streak = parseInt(localStorage.getItem('regame_sub_streak')) || 1;
    streak++;
    localStorage.setItem('regame_sub_streak', streak);

    let addedPoints = 0;
    let rewardText = "";

    if (streak === 2) {
        addedPoints = 8000;
        rewardText = "¡+8.000 puntos sumados + 1 Inscripción a Torneo!";
    } else if (streak === 3) {
        addedPoints = 12000;
        rewardText = "¡+12.000 puntos sumados + 5% Dto. en compras!";
    } else {
        addedPoints = 20000;
        rewardText = "¡+20.000 puntos sumados + 10% Dto. + Insignia Legendaria!";
    }

    if (window.addPoints) {
        window.addPoints(addedPoints);
    }

    showToast(`📈 ¡Mes ${streak} Simulado con éxito!\n${rewardText}`, "success");
    updateSubscriptionPanel();
    setTimeout(() => location.reload(), 2500);
};

// Cancelar la suscripción (resetea racha)
window.cancelSubscription = function () {
    if (confirm("¿Estás seguro de cancelar tu suscripción? Perderás tu racha acumulada y volverás al Mes 1 en tu próximo ciclo.")) {
        localStorage.removeItem('regame_subscribed');
        localStorage.removeItem('regame_sub_streak');
        showToast("❌ Suscripción cancelada.\nTu racha se ha restablecido.", "error");
        updateSubscriptionPanel();
        setTimeout(() => location.reload(), 2000);
    }
};

function redeemReward(title, cost) {
    if (window.spendPoints) {
        const success = window.spendPoints(cost);
        if (success) {
            showToast(`✅ ¡Has canjeado:\n${title}!`, 'success');
            setTimeout(() => location.reload(), 2500);
        } else {
            showToast(`❌ Puntos insuficientes.\nNecesitas ${cost.toLocaleString()} pts.`, 'error');
        }
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    toast.className = `toast ${type}`;
    toastMessage.textContent = message;
    void toast.offsetWidth;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.className = 'toast hidden', 400);
    }, 3000);
}
