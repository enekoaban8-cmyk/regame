// videojuegos.js
const games = [
    {
        id: 1,
        title: "Elden Ring",
        genre: "Action RPG",
        price: 59.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_600x900_2x.jpg"
    },
    {
        id: 2,
        title: "The Last of Us Part II",
        genre: "Acción / Aventura",
        price: 39.99,
        img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r7f.jpg"
    },
    {
        id: 3,
        title: "Marvel's Spider-Man 2",
        genre: "Acción",
        price: 79.99,
        img: "https://cdn.loaded.com/500x706/media/catalog/product/m/a/marvels_spider-man_2.png"
    },
    {
        id: 4,
        title: "Red Dead Redemption 2",
        genre: "Mundo Abierto",
        price: 29.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/library_600x900_2x.jpg"
    },
    {
        id: 5,
        title: "God of War Ragnarök",
        genre: "Acción / Aventura",
        price: 69.99,
        img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5s5v.jpg"
    },
    {
        id: 6,
        title: "Cyberpunk 2077",
        genre: "RPG / Mundo Abierto",
        price: 49.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_600x900_2x.jpg"
    },
    {
        id: 7,
        title: "Super Mario Odyssey",
        genre: "Plataformas",
        price: 59.99,
        img: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1mxf.jpg"
    },
    {
        id: 8,
        title: "Zelda: Tears of the Kingdom",
        genre: "Aventura Épica",
        price: 69.99,
        img: "https://th.bing.com/th/id/OIP.a_gvIZHpxXR6ttFrXE8p-QHaLC?w=194&h=290&c=7&r=0&o=7&pid=1.7&rm=3"
    },
    {
        id: 9,
        title: "Grand Theft Auto V",
        genre: "Mundo Abierto",
        price: 19.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/271590/library_600x900_2x.jpg"
    },
    {
        id: 10,
        title: "Hogwarts Legacy",
        genre: "Action RPG",
        price: 59.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/990080/library_600x900_2x.jpg"
    },
    {
        id: 11,
        title: "Call of Duty: MW III",
        genre: "Shooter",
        price: 69.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/2519060/library_600x900_2x.jpg"
    },
    {
        id: 12,
        title: "EA Sports FC 24",
        genre: "Deportes",
        price: 79.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/2195250/library_600x900_2x.jpg"
    },
    {
        id: 13,
        title: "The Last of Us Part I",
        genre: "Acción / Aventura",
        price: 59.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1888160/library_600x900_2x.jpg"
    },
    {
        id: 14,
        title: "Horizon Forbidden West",
        genre: "Acción / Aventura",
        price: 69.99,
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202309/2015/7c170d967a56776d9e1dc5ebaf45fefccbe9f12ef3fc752e.png"
    },
    {
        id: 15,
        title: "Resident Evil 2",
        genre: "Survival Horror",
        price: 29.99,
        img: "https://i.etsystatic.com/12175780/r/il/19fc5a/1532651946/il_fullxfull.1532651946_9fb5.jpg"
    },
    {
        id: 16,
        title: "Forza Horizon 5",
        genre: "Carreras / Mundo Abierto",
        price: 49.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/1551360/library_600x900_2x.jpg"
    },
    {
        id: 18,
        title: "DOOM Eternal",
        genre: "Shooter en Primera Persona",
        price: 39.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/782330/library_600x900_2x.jpg"
    },
    {
        id: 19,
        title: "Resident Evil 3",
        genre: "Survival Horror",
        price: 49.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/952060/library_600x900_2x.jpg"
    },
    {
        id: 20,
        title: "The Elder Scrolls V: Skyrim",
        genre: "RPG / Mundo Abierto",
        price: 29.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/489830/library_600x900_2x.jpg"
    },
    {
        id: 21,
        title: "Fallout 4",
        genre: "RPG / Mundo Abierto",
        price: 29.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/377160/library_600x900_2x.jpg"
    },
    {
        id: 22,
        title: "The Witcher 3: Wild Hunt",
        genre: "RPG / Mundo Abierto",
        price: 29.99,
        img: "https://cdn.akamai.steamstatic.com/steam/apps/292030/library_600x900_2x.jpg"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('games-container');

    // Renderizar juegos
    games.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';

        const buyPoints = Math.floor(game.price * 100);
        const rentPoints = Math.floor(game.price * 25);
        const rentPricePerMonth = game.price * 0.10;

        card.innerHTML = `
            <div class="game-price">${game.price}€</div>
            <div class="img-wrap">
                <img src="${game.img}" alt="${game.title}" class="game-img">
            </div>
            <div class="game-info">
                <span class="game-genre">${game.genre}</span>
                <h3 class="game-title">${game.title}</h3>
                <div class="game-prices-info" style="display:flex; justify-content:space-between; margin-bottom:1rem; font-size:0.85rem; color:var(--text-secondary);">
                    <span>Compra: <strong style="color:var(--accent-pink)">${game.price.toFixed(2)}€</strong></span>
                    <span>Alquiler: <strong style="color:var(--accent-green)">${rentPricePerMonth.toFixed(2)}€/mes</strong></span>
                </div>
                <div class="game-actions">
                    <button class="btn btn-outline btn-game" onclick="openRentModal('${game.title}', ${game.price}, ${rentPoints})">
                        Alquilar (+${rentPoints} pts/mes)
                    </button>
                    <button class="btn btn-primary btn-game" onclick="openCheckoutModal('${game.title}', ${game.price}, ${buyPoints})">
                        Comprar (+${buyPoints} pts)
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    let currentBuyPoints = 0;
    let currentRentPricePerMonth = 0;
    let currentRentBasePointsPerMonth = 0;

    window.openCheckoutModal = function (title, price, points) {
        document.getElementById('checkout-game-name').textContent = title;
        document.getElementById('checkout-game-price').textContent = price.toFixed(2);
        currentBuyPoints = points;
        document.getElementById('checkout-modal').classList.remove('hidden');
    };

    window.openRentModal = function (title, price, basePoints) {
        document.getElementById('rent-game-name').textContent = title;
        currentRentPricePerMonth = price * 0.10;
        currentRentBasePointsPerMonth = basePoints;
        
        // Resetear formulario y resumen
        document.getElementById('rent-start-date').value = '';
        document.getElementById('rent-end-date').value = '';
        document.getElementById('rent-summary').style.display = 'none';
        
        document.getElementById('rent-modal').classList.remove('hidden');
    };

    // Calcular y actualizar resumen de alquiler de forma dinámica
    function updateRentSummary() {
        const startVal = document.getElementById('rent-start-date').value;
        const endVal = document.getElementById('rent-end-date').value;
        const summaryDiv = document.getElementById('rent-summary');
        
        if (startVal && endVal) {
            const d1 = new Date(startVal);
            const d2 = new Date(endVal);
            const diffTime = d2 - d1;
            
            if (diffTime > 0) {
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                const months = Math.ceil(diffDays / 30);
                
                const totalPrice = currentRentPricePerMonth * months;
                const totalPoints = currentRentBasePointsPerMonth * months;
                
                document.getElementById('rent-duration').textContent = `${months} ${months === 1 ? 'mes' : 'meses'} (${diffDays} días)`;
                document.getElementById('rent-total-price').textContent = `${totalPrice.toFixed(2)}€`;
                document.getElementById('rent-total-points').textContent = `+${totalPoints} pts`;
                
                summaryDiv.style.display = 'block';
                
                // Guardar en el dataset para el submit
                const rentForm = document.getElementById('rent-form');
                rentForm.dataset.duration = months;
                rentForm.dataset.totalPrice = totalPrice;
                rentForm.dataset.totalPoints = totalPoints;
            } else {
                document.getElementById('rent-duration').textContent = 'Error: Fecha fin incorrecta';
                document.getElementById('rent-total-price').textContent = '0.00€';
                document.getElementById('rent-total-points').textContent = '0 pts';
                summaryDiv.style.display = 'block';
            }
        } else {
            summaryDiv.style.display = 'none';
        }
    }

    document.getElementById('rent-start-date').addEventListener('change', updateRentSummary);
    document.getElementById('rent-end-date').addEventListener('change', updateRentSummary);

    // Formulario Checkout
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const gameName = document.getElementById('checkout-game-name').textContent;
        // Simular el pago
        closeModal('checkout-modal');
        if (window.addPoints) {
            window.addPoints(currentBuyPoints);
            showToast(`¡Compra exitosa de ${gameName}! Se enviará a tu dirección. Has ganado ${currentBuyPoints} pts.`);
        }
        e.target.reset();
    });

    // Formulario Alquiler
    document.getElementById('rent-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const gameName = document.getElementById('rent-game-name').textContent;
        const startVal = document.getElementById('rent-start-date').value;
        const endVal = document.getElementById('rent-end-date').value;
        
        if (!startVal || !endVal) {
            alert('Por favor, selecciona las fechas del alquiler.');
            return;
        }
        
        const d1 = new Date(startVal);
        const d2 = new Date(endVal);
        if (d2 <= d1) {
            alert('La fecha de fin debe ser posterior a la de inicio.');
            return;
        }

        const formEl = e.target;
        const duration = parseInt(formEl.dataset.duration) || 1;
        const finalPrice = parseFloat(formEl.dataset.totalPrice) || currentRentPricePerMonth;
        const finalPoints = parseInt(formEl.dataset.totalPoints) || currentRentBasePointsPerMonth;

        // Simular la petición de alquiler
        closeModal('rent-modal');
        if (window.addPoints) {
            window.addPoints(finalPoints);
            showToast(`¡Alquiler solicitado para ${gameName} por ${duration} ${duration === 1 ? 'mes' : 'meses'} (${finalPrice.toFixed(2)}€)! Has ganado ${finalPoints} pts.`);
        }
        e.target.reset();
    });
});

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');

    toastMessage.textContent = message;
    toast.classList.remove('hidden');

    // Forzar reflow para la animación
    void toast.offsetWidth;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}
