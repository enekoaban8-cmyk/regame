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

        const buyPoints = Math.floor(game.price * 10);
        const rentPoints = Math.floor(game.price * 2);

        card.innerHTML = `
            <div class="game-price">${game.price}€</div>
            <div class="img-wrap">
                <img src="${game.img}" alt="${game.title}" class="game-img">
            </div>
            <div class="game-info">
                <span class="game-genre">${game.genre}</span>
                <h3 class="game-title">${game.title}</h3>
                <div class="game-actions">
                    <button class="btn btn-outline btn-game" onclick="openRentModal('${game.title}', ${rentPoints})">
                        Alquilar (+${rentPoints} pts)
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
    let currentRentPoints = 0;

    window.openCheckoutModal = function (title, price, points) {
        document.getElementById('checkout-game-name').textContent = title;
        document.getElementById('checkout-game-price').textContent = price.toFixed(2);
        currentBuyPoints = points;
        document.getElementById('checkout-modal').classList.remove('hidden');
    };

    window.openRentModal = function (title, points) {
        document.getElementById('rent-game-name').textContent = title;
        currentRentPoints = points;
        document.getElementById('rent-modal').classList.remove('hidden');
    };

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
        // Simular la petición de alquiler
        closeModal('rent-modal');
        if (window.addPoints) {
            window.addPoints(currentRentPoints);
            showToast(`¡Alquiler solicitado para ${gameName}! Lo enviaremos a tu dirección. Has ganado ${currentRentPoints} pts.`);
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
