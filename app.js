// ===== CONFIG =====
const API_BASE = 'https://proxy.royaleapi.dev/v1';
const USE_PROXY = true; 

let allCards = [];
let currentFilter = 'all';
let currentSort = 'name';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    loadCards();
    initCardEvents();
});

// ===== API & LOAD =====
async function fetchAPI(endpoint) {
    const url = USE_PROXY ? `${API_BASE}${endpoint}` : `https://api.clashroyale.com/v1${endpoint}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error();
    return res.json();
}

async function loadCards() {
    try {
        const data = await fetchAPI('/cards');
        allCards = data.items || data;
    } catch (e) {
        console.warn("API Offline - Loading Complete Global Database");
        allCards = getFullEnglishDatabase(); 
    }
    document.getElementById('totalCards').textContent = allCards.length;
    buildHeroDeco();
    renderCards();
}

// ===== RENDER ENGINE =====
function getCardImageUrl(card) {
    if (card.iconUrls?.medium) return card.iconUrls.medium;
    const slug = card.name.toLowerCase()
        .replace(/\./g, '')
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
    return `https://cdn.royaleapi.com/static/img/cards-150/${slug}.png`;
}

function renderCards() {
    const grid = document.getElementById('cardsGrid');
    let cards = [...allCards];
    const searchVal = document.getElementById('cardSearch')?.value.toLowerCase() || "";

    if (currentFilter !== 'all') {
        cards = cards.filter(c => c.rarity.toLowerCase() === currentFilter.toLowerCase());
    }
    if (searchVal) {
        cards = cards.filter(c => c.name.toLowerCase().includes(searchVal));
    }

    cards.sort((a, b) => {
        if (currentSort === 'name') return a.name.localeCompare(b.name);
        if (currentSort === 'elixir') return (a.elixirCost || 0) - (b.elixirCost || 0);
        if (currentSort === 'elixir-desc') return (b.elixirCost || 0) - (a.elixirCost || 0);
        const rOrder = { Common: 0, Rare: 1, Epic: 2, Legendary: 3, Champion: 4 };
        return (rOrder[a.rarity] || 0) - (rOrder[b.rarity] || 0);
    });

    grid.innerHTML = cards.map((card, i) => `
        <div class="card-item rarity-${card.rarity}" onclick="window.openCard('${card.name.replace(/'/g, "\\'")}')" style="animation-delay:${Math.min(i * 0.01, 0.4)}s">
            <div class="card-img-wrap">
                <img class="card-img" src="${getCardImageUrl(card)}" alt="${card.name}" onerror="this.src='https://cdn.royaleapi.com/static/img/cards-150/unknown.png'">
                ${card.elixirCost ? `<div class="card-elixir">${card.elixirCost}</div>` : ''}
            </div>
            <div class="card-name">${card.name}</div>
            <div class="card-rarity-badge">${card.rarity}</div>
        </div>
    `).join('');
}

window.openCard = (name) => {
    const card = allCards.find(c => c.name === name);
    if (card) openCardModal(card);
};

function initCardEvents() {
    document.getElementById('cardSearch').addEventListener('input', renderCards);
    document.getElementById('sortCards').addEventListener('change', e => { currentSort = e.target.value; renderCards(); });
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderCards();
        });
    });
    document.getElementById('modalClose').onclick = () => document.getElementById('cardModal').classList.remove('open');
}

function openCardModal(card) {
    const modal = document.getElementById('cardModal');
    const content = document.getElementById('modalContent');
    const colors = { Common: '#9CA3AF', Rare: '#F59E0B', Epic: '#A855F7', Legendary: '#EC4899', Champion: '#F97316' };
    content.innerHTML = `
        <div class="modal-card-detail" style="text-align:center; padding: 20px;">
            <img src="${getCardImageUrl(card)}" style="width:150px;">
            <h2 style="font-family: 'Orbitron', sans-serif; margin: 15px 0; color: white;">${card.name}</h2>
            <div style="display:inline-block; padding: 5px 15px; border-radius: 20px; background: ${colors[card.rarity]}; color: white; font-weight: bold;">
                ${card.rarity}
            </div>
            <p style="margin-top: 15px; font-size: 1.2em; color: #FFD700;">💧 Cost: ${card.elixirCost || '?'} Elixir</p>
        </div>`;
    modal.classList.add('open');
}

// ===== ABSOLUTELY ALL CARDS (110+) =====
function getFullEnglishDatabase() {
    return [
        // CHAMPIONS
        { name: 'Monk', rarity: 'Champion', elixirCost: 4 },
        { name: 'Archer Queen', rarity: 'Champion', elixirCost: 5 },
        { name: 'Mighty Miner', rarity: 'Champion', elixirCost: 4 },
        { name: 'Golden Knight', rarity: 'Champion', elixirCost: 4 },
        { name: 'Skeleton King', rarity: 'Champion', elixirCost: 4 },
        { name: 'Little Prince', rarity: 'Champion', elixirCost: 3 },
        // LEGENDARY
        { name: 'Mega Knight', rarity: 'Legendary', elixirCost: 7 },
        { name: 'Phoenix', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Electro Wizard', rarity: 'Legendary', elixirCost: 4 },
        { name: 'The Log', rarity: 'Legendary', elixirCost: 2 },
        { name: 'Princess', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Miner', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Ram Rider', rarity: 'Legendary', elixirCost: 5 },
        { name: 'Magic Archer', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Graveyard', rarity: 'Legendary', elixirCost: 5 },
        { name: 'Sparky', rarity: 'Legendary', elixirCost: 6 },
        { name: 'Inferno Dragon', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Lumberjack', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Night Witch', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Bandit', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Fisherman', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Royal Ghost', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Mother Witch', rarity: 'Legendary', elixirCost: 4 },
        { name: 'Ice Wizard', rarity: 'Legendary', elixirCost: 3 },
        { name: 'Lava Hound', rarity: 'Legendary', elixirCost: 7 },
        { name: 'Mega Knight', rarity: 'Legendary', elixirCost: 7 },
        // EPIC
        { name: 'P.E.K.K.A', rarity: 'Epic', elixirCost: 7 },
        { name: 'Witch', rarity: 'Epic', elixirCost: 5 },
        { name: 'Executioner', rarity: 'Epic', elixirCost: 5 },
        { name: 'Balloon', rarity: 'Epic', elixirCost: 5 },
        { name: 'Goblin Barrel', rarity: 'Epic', elixirCost: 3 },
        { name: 'Baby Dragon', rarity: 'Epic', elixirCost: 4 },
        { name: 'Electro Giant', rarity: 'Epic', elixirCost: 7 },
        { name: 'Prince', rarity: 'Epic', elixirCost: 5 },
        { name: 'Bowler', rarity: 'Epic', elixirCost: 5 },
        { name: 'Giant Skeleton', rarity: 'Epic', elixirCost: 6 },
        { name: 'X-Bow', rarity: 'Epic', elixirCost: 6 },
        { name: 'Lightning', rarity: 'Epic', elixirCost: 6 },
        { name: 'Freeze', rarity: 'Epic', elixirCost: 4 },
        { name: 'Poison', rarity: 'Epic', elixirCost: 4 },
        { name: 'Dark Prince', rarity: 'Epic', elixirCost: 4 },
        { name: 'Hunter', rarity: 'Epic', elixirCost: 4 },
        { name: 'Goblin Drill', rarity: 'Epic', elixirCost: 4 },
        { name: 'Cannon Cart', rarity: 'Epic', elixirCost: 5 },
        { name: 'Clone', rarity: 'Epic', elixirCost: 3 },
        { name: 'Tornado', rarity: 'Epic', elixirCost: 3 },
        { name: 'Barbarian Barrel', rarity: 'Epic', elixirCost: 2 },
        { name: 'Electro Dragon', rarity: 'Epic', elixirCost: 5 },
        { name: 'Guards', rarity: 'Epic', elixirCost: 3 },
        { name: 'Wall Breakers', rarity: 'Epic', elixirCost: 2 },
        { name: 'Rage', rarity: 'Epic', elixirCost: 2 },
        { name: 'Mirror', rarity: 'Epic', elixirCost: 0 },
        { name: 'Giant Goblin', rarity: 'Epic', elixirCost: 6 },
        { name: 'Golem', rarity: 'Epic', elixirCost: 8 },
        // RARE
        { name: 'Hog Rider', rarity: 'Rare', elixirCost: 4 },
        { name: 'Valkyrie', rarity: 'Rare', elixirCost: 4 },
        { name: 'Mini P.E.K.K.A', rarity: 'Rare', elixirCost: 4 },
        { name: 'Musketeer', rarity: 'Rare', elixirCost: 4 },
        { name: 'Wizard', rarity: 'Rare', elixirCost: 5 },
        { name: 'Giant', rarity: 'Rare', elixirCost: 5 },
        { name: 'Fireball', rarity: 'Rare', elixirCost: 4 },
        { name: 'Mega Minion', rarity: 'Rare', elixirCost: 3 },
        { name: 'Battle Ram', rarity: 'Rare', elixirCost: 4 },
        { name: 'Dart Goblin', rarity: 'Rare', elixirCost: 3 },
        { name: 'Elixir Collector', rarity: 'Rare', elixirCost: 6 },
        { name: 'Rocket', rarity: 'Rare', elixirCost: 6 },
        { name: 'Inferno Tower', rarity: 'Rare', elixirCost: 5 },
        { name: 'Three Musketeers', rarity: 'Rare', elixirCost: 9 },
        { name: 'Goblin Hut', rarity: 'Rare', elixirCost: 5 },
        { name: 'Bomb Tower', rarity: 'Rare', elixirCost: 4 },
        { name: 'Furnace', rarity: 'Rare', elixirCost: 4 },
        { name: 'Barbarian Hut', rarity: 'Rare', elixirCost: 6 },
        { name: 'Flying Machine', rarity: 'Rare', elixirCost: 4 },
        { name: 'Zappies', rarity: 'Rare', elixirCost: 4 },
        { name: 'Heal Spirit', rarity: 'Rare', elixirCost: 1 },
        { name: 'Ice Golem', rarity: 'Rare', elixirCost: 2 },
        { name: 'Battle Healer', rarity: 'Rare', elixirCost: 4 },
        { name: 'Royal Hogs', rarity: 'Rare', elixirCost: 5 },
        { name: 'Earthquake', rarity: 'Rare', elixirCost: 3 },
        { name: 'Elixir Golem', rarity: 'Rare', elixirCost: 3 },
        { name: 'Vampire', rarity: 'Rare', elixirCost: 4 },
        // COMMON
        { name: 'Knight', rarity: 'Common', elixirCost: 3 },
        { name: 'Archers', rarity: 'Common', elixirCost: 3 },
        { name: 'Arrows', rarity: 'Common', elixirCost: 3 },
        { name: 'Zap', rarity: 'Common', elixirCost: 2 },
        { name: 'Skeletons', rarity: 'Common', elixirCost: 1 },
        { name: 'Minions', rarity: 'Common', elixirCost: 3 },
        { name: 'Fire Spirit', rarity: 'Common', elixirCost: 1 },
        { name: 'Ice Spirit', rarity: 'Common', elixirCost: 1 },
        { name: 'Electro Spirit', rarity: 'Common', elixirCost: 1 },
        { name: 'Goblins', rarity: 'Common', elixirCost: 2 },
        { name: 'Spear Goblins', rarity: 'Common', elixirCost: 2 },
        { name: 'Barbarians', rarity: 'Common', elixirCost: 5 },
        { name: 'Minion Horde', rarity: 'Common', elixirCost: 5 },
        { name: 'Elite Barbarians', rarity: 'Common', elixirCost: 6 },
        { name: 'Royal Giant', rarity: 'Common', elixirCost: 6 },
        { name: 'Royal Recruits', rarity: 'Common', elixirCost: 7 },
        { name: 'Mortar', rarity: 'Common', elixirCost: 4 },
        { name: 'Tesla', rarity: 'Common', elixirCost: 4 },
        { name: 'Cannon', rarity: 'Common', elixirCost: 3 },
        { name: 'Bats', rarity: 'Common', elixirCost: 2 },
        { name: 'Giant Snowball', rarity: 'Common', elixirCost: 2 },
        { name: 'Skeleton Barrel', rarity: 'Common', elixirCost: 3 },
        { name: 'Skeleton Dragons', rarity: 'Common', elixirCost: 4 },
        { name: 'Rascals', rarity: 'Common', elixirCost: 5 },
        { name: 'Firecracker', rarity: 'Common', elixirCost: 3 },
        { name: 'Royal Delivery', rarity: 'Common', elixirCost: 3 },
        { name: 'Goblin Gang', rarity: 'Common', elixirCost: 3 },
        { name: 'Minions', rarity: 'Common', elixirCost: 3 },
        { name: 'Bomber', rarity: 'Common', elixirCost: 2 }
    ];
}

// ===== PARTICLES & UI =====
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const particles = Array.from({ length: 40 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        size: Math.random() * 2, vx: (Math.random() - 0.5) * 0.2, vy: -Math.random() * 0.5,
        opacity: Math.random(), color: '#FFD700'
    }));
    function draw() {
        ctx.clearRect(0,0,W,H);
        particles.forEach(p => {
            ctx.globalAlpha = p.opacity; ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
            p.x += p.vx; p.y += p.vy;
            if(p.y < 0) p.y = H;
        });
        requestAnimationFrame(draw);
    }
    draw();
}

function buildHeroDeco() {
    const deco = document.getElementById('heroDeco');
    const sample = allCards.slice(0, 5);
    deco.innerHTML = sample.map((card, i) => `
        <div class="deco-card" style="--rot:${[-10,-5,0,5,10][i]}deg; --delay:${i*0.2}s">
            <img src="${getCardImageUrl(card)}" alt="">
        </div>
    `).join('');
}