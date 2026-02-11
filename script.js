const ctaBtn = document.getElementById('cta-btn');
if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        window.location.href = 'destinations.html';
    });
}

const destinations = [
    { 
        name: "Alpy", 
        desc: "Zimowe szaleństwo na stokach.", 
        img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
        options: ["Narty i Snowboard", "Wspinaczka wysokogórska", "Relaks w SPA termalnych"]
    },
    { 
        name: "Malediwy", 
        desc: "Rajskie plaże i błękitna woda.", 
        img: "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800",
        options: ["Nurkowanie na rafie", "Pobyt w domkach na wodzie", "Rejsy o zachodzie słońca"]
    },
    { 
        name: "Tokio", 
        desc: "Nowoczesność spotyka tradycję.", 
        img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800",
        options: ["Street food tour w Shibuya", "Zwiedzanie świątyni Senso-ji", "Zakupy w dzielnicy Akihabara"]
    }
];


const grid = document.querySelector('.grid-container');

if (grid) {
    destinations.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.cursor = 'pointer'; 
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" style="width:100%; height:200px; object-fit:cover;">
            <div style="padding:15px">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <small>Kliknij, aby zobaczyć opcje ➔</small>
            </div>
        `;
        
        
        card.addEventListener('click', () => showDetails(index));
        grid.appendChild(card);
    });
}

function showDetails(index) {
    const dest = destinations[index];
    const modal = document.getElementById('modal');
    const modalContent = document.getElementById('modal-body');

    modalContent.innerHTML = `
        <h2>Podróż do: ${dest.name}</h2>
        <img src="${dest.img}" style="width:100%; border-radius:10px; margin: 15px 0; max-height: 300px; object-fit: cover;">
        <p><strong>Dostępne opcje podróży:</strong></p>
        <ul style="text-align: left; display: inline-block; margin-top: 10px; list-style: none; padding: 0;">
            ${dest.options.map(opt => `<li>✅ ${opt}</li>`).join('')}
        </ul>
    `;
    modal.style.display = 'flex';
}

const modal = document.getElementById('modal');
if (modal) {
    modal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}
const nameInput = document.getElementById('name');

if (nameInput) {
    nameInput.addEventListener('input', (e) => {
        const filteredValue = e.target.value.replace(/[0-9]/g, '');
        
        if (e.target.value !== filteredValue) {
            e.target.value = filteredValue;
        }
    });
}