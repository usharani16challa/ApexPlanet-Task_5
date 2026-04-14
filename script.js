// --- Data Structure ---
const articles = [
    { id: 1, title: "The Future of AI", category: "Tech", img: "https://picsum.photos/id/1/400/300" },
    { id: 2, title: "Modern CSS Patterns", category: "Dev", img: "https://picsum.photos/id/2/400/300" },
    { id: 3, title: "Clean Code Practices", category: "Dev", img: "https://picsum.photos/id/3/400/300" },
    { id: 4, title: "SEO and Performance", category: "Tech", img: "https://picsum.photos/id/4/400/300" }
];

let favorites = JSON.parse(localStorage.getItem('newsFavs')) || [];

// --- Render Logic ---
function renderNews() {
    const grid = document.getElementById('newsGrid');
    grid.innerHTML = articles.map(art => {
        const isFav = favorites.includes(art.id);
        return `
            <article class="card">
                <img src="${art.img}" alt="${art.title}" loading="lazy">
                <div class="card-body">
                    <small>${art.category}</small>
                    <h3>${art.title}</h3>
                    <button class="fav-btn" onclick="toggleFav(${art.id})">
                        ${isFav ? '❤️ Saved' : '🤍 Favorite'}
                    </button>
                </div>
            </article>
        `;
    }).join('');
    updateUI();
}

// --- Optimization: LocalStorage Management ---
function toggleFav(id) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('newsFavs', JSON.stringify(favorites));
    renderNews();
}

function updateUI() {
    document.getElementById('favCount').innerText = favorites.length;
}

// --- Performance Tip: Use Event Delegation for Large Lists ---
// (Implemented simple onclick here for clarity, but delegation is better for scale)

document.addEventListener('DOMContentLoaded', renderNews);