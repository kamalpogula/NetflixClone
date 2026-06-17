/* ==========================================================================
   Netflix Clone JS - Application Logic & State Management
   ========================================================================== */

// --- Comprehensive Curated Mock Database ---
const mediaDatabase = [
    {
        id: "m1",
        title: "Cosmic Voyage: Odyssey",
        type: "movies",
        category: "Sci-Fi",
        year: 2025,
        rating: "9.2",
        duration: "2h 42m",
        age: "13+",
        poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "In the near future, an international crew of astronauts embarks on a high-stakes mission to traverse a newly discovered wormhole, testing the limits of human endurance and physics.",
        cast: "Sophia Lin, Marcus Vance, David Kael",
        genres: "Sci-Fi, Adventure, Drama"
    },
    {
        id: "s1",
        title: "Neo Tokyo 2099",
        type: "tv-shows",
        category: "Cyberpunk",
        year: 2026,
        rating: "8.9",
        duration: "10 Episodes",
        age: "18+",
        poster: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A disillusioned cybersecurity agent in a hyper-urbanized Tokyo uncovers a corporate conspiracy involving digital consciousness transfers and cybernetic espionage.",
        cast: "Kenji Sato, Elena Rostova, Jack Ryder",
        genres: "Action, Cyberpunk, Thriller"
    },
    {
        id: "a1",
        title: "Chronicles of Aether",
        type: "anime",
        category: "Fantasy",
        year: 2025,
        rating: "9.0",
        duration: "24 Episodes",
        age: "13+",
        poster: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "In a world of floating islands powered by mythical ether currents, a young sky-pirate discovers an ancient relic that holds the key to stopping a tyrannical empire.",
        cast: "Yuki Tanaka, Haru Suzuki, Mei Watanabe",
        genres: "Anime, Fantasy, Adventure"
    },
    {
        id: "l1",
        title: "Cyber-Grid Championship",
        type: "live",
        category: "Live Sports",
        year: 2026,
        rating: "LIVESTREAM",
        duration: "Live Now",
        age: "PG",
        poster: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "Watch the Grand Finals of the Cyber-Grid Global Esports Championship live from Munich. The top 8 international teams compete in high-tactical VR arena matches.",
        cast: "Commentators: Anders Blume, Moses",
        genres: "Live TV, Esports, Gaming"
    },
    {
        id: "m2",
        title: "Shadow Assassin: Reborn",
        type: "movies",
        category: "Action",
        year: 2024,
        rating: "8.4",
        duration: "1h 58m",
        age: "16+",
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "Betrayed by his own shadow syndicate, an elite covert operative surfaces from hiding to wage a one-man war against his corrupt former handlers.",
        cast: "Christian Bale, Ziyi Zhang, Djimon Hounsou",
        genres: "Action, Crime, Suspense"
    },
    {
        id: "m3",
        title: "Interstellar Dust",
        type: "movies",
        category: "Sci-Fi",
        year: 2025,
        rating: "8.7",
        duration: "2h 15m",
        age: "13+",
        poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "When a devastating cosmic dust cloud threatens Earth's agricultural production, a retired botanist and a robotic engineer launch a mission to extract fertile matter from an asteroid.",
        cast: "Matthew McConaughey, Jessica Chastain, Michael Caine",
        genres: "Sci-Fi, Drama"
    },
    {
        id: "s2",
        title: "Silicon Valley Heist",
        type: "tv-shows",
        category: "Drama",
        year: 2025,
        rating: "8.6",
        duration: "8 Episodes",
        age: "16+",
        poster: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A brilliant software developer recruits a ragtag group of programmers to execute a daring digital heist against a trillion-dollar tech conglomerate.",
        cast: "Rami Malek, Christian Slater, Carly Chaikin",
        genres: "Drama, Tech, Crime"
    },
    {
        id: "a2",
        title: "Sword of Destiny",
        type: "anime",
        category: "Action",
        year: 2026,
        rating: "8.8",
        duration: "12 Episodes",
        age: "16+",
        poster: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A legendary swordsman seeking redemption must protect an orphaned child who possesses the innate power to control the mythical dragon elements.",
        cast: "Hiroshi Kamiya, Kana Hanazawa, Mamoru Miyano",
        genres: "Anime, Action, Martial Arts"
    },
    {
        id: "l2",
        title: "Global News 24/7",
        type: "live",
        category: "Live News",
        year: 2026,
        rating: "LIVE",
        duration: "Continuous",
        age: "PG",
        poster: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "Stay updated with real-time news coverage, breaking headlines, geopolitical updates, and detailed market reporting from around the globe.",
        cast: "Anchor: Sarah Jenkins",
        genres: "Live TV, News, Finance"
    },
    {
        id: "m4",
        title: "The Quiet Earth",
        type: "movies",
        category: "Drama",
        year: 2024,
        rating: "8.1",
        duration: "1h 44m",
        age: "PG",
        poster: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A scientist awakens to find himself completely alone on Earth after a global energy experiment goes wrong, embarking on an existential search for survivors.",
        cast: "Bruno Lawrence, Alison Routledge, Pete Smith",
        genres: "Sci-Fi, Drama, Mystery"
    },
    {
        id: "m5",
        title: "Midnight Chase",
        type: "movies",
        category: "Thriller",
        year: 2025,
        rating: "8.3",
        duration: "1h 50m",
        age: "16+",
        poster: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A getaway driver becomes a target when he refuses to split the bounty from an armed jewelry heist, prompting a high-speed chase across nocturnal city streets.",
        cast: "Ryan Gosling, Carey Mulligan, Bryan Cranston",
        genres: "Action, Crime, Thriller"
    },
    {
        id: "a3",
        title: "Spirit Bound",
        type: "anime",
        category: "Fantasy",
        year: 2024,
        rating: "8.6",
        duration: "Movie",
        age: "PG",
        poster: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=400&h=600&q=80",
        backdrop: "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=1200&h=675&q=80",
        description: "A heartfelt anime film following a young girl who relocates to rural Japan, only to discover her family's house shares boundaries with a magical spirit realm.",
        cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
        genres: "Anime, Fantasy, Drama"
    }
];

// --- Application State ---
let watchlist = JSON.parse(localStorage.getItem('netflix_watchlist')) || [];
let activeCategory = 'all';
let searchQuery = '';

// --- DOM Cache Elements ---
const mainNav = document.getElementById('main-nav');
const searchInput = document.getElementById('search-input');
const watchlistToggle = document.getElementById('watchlist-toggle');
const watchlistCount = document.getElementById('watchlist-count');
const watchlistDrawer = document.getElementById('watchlist-drawer');
const drawerOverlay = document.getElementById('drawer-overlay');
const closeDrawerBtn = document.getElementById('close-drawer');
const drawerItemsContainer = document.getElementById('drawer-items');

// Hero DOM
const heroBg = document.getElementById('hero-bg');
const heroType = document.getElementById('hero-type');
const heroScore = document.getElementById('hero-score');
const heroTitle = document.getElementById('hero-title');
const heroDesc = document.getElementById('hero-desc');
const heroPlayBtn = document.getElementById('hero-play-btn');
const heroInfoBtn = document.getElementById('hero-info-btn');

// Shelves DOM
const dynamicShelves = document.getElementById('dynamic-shelves');
const watchlistShelf = document.getElementById('watchlist-shelf');
const watchlistGrid = document.getElementById('watchlist-grid');

// Modal DOM
const detailsModal = document.getElementById('details-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPlayBtn = document.getElementById('modal-play-btn');
const modalWatchlistBtn = document.getElementById('modal-watchlist-btn');
const modalYear = document.getElementById('modal-year');
const modalAge = document.getElementById('modal-age');
const modalDuration = document.getElementById('modal-duration');
const modalDesc = document.getElementById('modal-desc');
const modalCast = document.getElementById('modal-cast');
const modalGenres = document.getElementById('modal-genres');
const modalScore = document.getElementById('modal-score');

// Video Player DOM
const videoFrame = document.getElementById('video-frame');
const stopPlayerBtn = document.getElementById('stop-player');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initHeroBanner();
    renderShelves();
    updateWatchlistUI();
    initEventListeners();
});

// --- Navbar Scrolling Animation ---
function initNavbarScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });
}

// --- Initialize Hero Banner ---
function initHeroBanner() {
    // Pick the primary featured show (Cosmic Voyage) as hero
    const featured = mediaDatabase.find(item => item.id === 'm1') || mediaDatabase[0];
    
    heroBg.src = featured.backdrop;
    heroType.textContent = featured.category;
    heroScore.textContent = featured.rating;
    heroTitle.textContent = featured.title;
    heroDesc.textContent = featured.description;
    
    // Bind actions
    heroPlayBtn.onclick = () => openStreamingPlayer(featured);
    heroInfoBtn.onclick = () => openDetailsModal(featured);
}

// --- Render Media rows (Shelves) ---
function renderShelves() {
    dynamicShelves.innerHTML = '';
    
    // Define Categories
    const categories = [
        { title: "Trending Movies", filter: item => item.type === 'movies' },
        { title: "Popular TV Shows", filter: item => item.type === 'tv-shows' },
        { title: "Must-Watch Anime", filter: item => item.type === 'anime' },
        { title: "Live Streams & TV", filter: item => item.type === 'live' }
    ];
    
    // Filter database based on active top navigation
    let filteredDatabase = mediaDatabase;
    if (activeCategory !== 'all') {
        filteredDatabase = mediaDatabase.filter(item => item.type === activeCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const searchResults = mediaDatabase.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.genres.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query)
        );
        
        renderSearchResults(searchResults);
        return;
    }
    
    // Build shelves
    categories.forEach((cat, index) => {
        const items = filteredDatabase.filter(cat.filter);
        if (items.length === 0) return; // Skip empty shelves
        
        const shelfSection = document.createElement('section');
        shelfSection.className = 'shelf';
        shelfSection.innerHTML = `
            <div class="shelf-header">
                <h2 class="shelf-title">${cat.title}</h2>
            </div>
            <div class="slider-container">
                <button class="slider-arrow arrow-left" aria-label="Scroll Left">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
                <div class="media-grid" id="grid-${index}"></div>
                <button class="slider-arrow arrow-right" aria-label="Scroll Right">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
            </div>
        `;
        
        dynamicShelves.appendChild(shelfSection);
        
        const grid = document.getElementById(`grid-${index}`);
        items.forEach(item => {
            const card = createMediaCard(item);
            grid.appendChild(card);
        });
        
        // Setup slider scroll controls
        setupSliderScroll(shelfSection.querySelector('.slider-container'));
    });
}

// --- Render Search Grid ---
function renderSearchResults(results) {
    const searchSection = document.createElement('section');
    searchSection.className = 'shelf';
    searchSection.innerHTML = `
        <div class="shelf-header">
            <h2 class="shelf-title">Search Results (${results.length})</h2>
        </div>
        <div class="media-grid" style="flex-wrap: wrap; overflow-x: hidden;"></div>
    `;
    
    dynamicShelves.appendChild(searchSection);
    
    const grid = searchSection.querySelector('.media-grid');
    if (results.length === 0) {
        grid.innerHTML = `
            <div style="padding: 3rem 0; width: 100%; text-align: center; color: var(--text-secondary);">
                <p style="font-size: 1.2rem; margin-bottom: 0.5rem;">No matches found</p>
                <span style="font-size: 0.9rem; color: var(--text-muted);">Try searching for another genre, actor, or title.</span>
            </div>
        `;
    } else {
        results.forEach(item => {
            const card = createMediaCard(item);
            grid.appendChild(card);
        });
    }
}

// --- Create Media Card Component ---
function createMediaCard(item) {
    const card = document.createElement('div');
    card.className = 'media-card';
    card.setAttribute('data-id', item.id);
    
    card.innerHTML = `
        <img src="${item.poster}" alt="${item.title}" loading="lazy">
        <button class="card-play-btn" aria-label="Play">
            <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </button>
        <div class="card-overlay">
            <h3 class="card-title">${item.title}</h3>
            <div class="card-meta">
                <span>${item.year}</span>
                <span class="card-rating">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    ${item.rating}
                </span>
            </div>
        </div>
    `;
    
    // Play button triggers player directly
    card.querySelector('.card-play-btn').onclick = (e) => {
        e.stopPropagation();
        openStreamingPlayer(item);
    };
    
    // Main card click triggers details modal
    card.onclick = () => openDetailsModal(item);
    
    return card;
}

// --- Setup Slider Drag and Button Scrolling ---
function setupSliderScroll(container) {
    const grid = container.querySelector('.media-grid');
    const arrowLeft = container.querySelector('.arrow-left');
    const arrowRight = container.querySelector('.arrow-right');
    
    if (!grid || !arrowLeft || !arrowRight) return;
    
    // Click events for arrows
    arrowLeft.onclick = () => {
        grid.scrollBy({ left: -grid.offsetWidth * 0.75, behavior: 'smooth' });
    };
    
    arrowRight.onclick = () => {
        grid.scrollBy({ left: grid.offsetWidth * 0.75, behavior: 'smooth' });
    };
    
    // Mouse Drag Scrolling (High optimization detail)
    let isDown = false;
    let startX;
    let scrollLeft;
    
    grid.addEventListener('mousedown', (e) => {
        isDown = true;
        grid.style.scrollBehavior = 'auto'; // Disable smooth during drag
        startX = e.pageX - grid.offsetLeft;
        scrollLeft = grid.scrollLeft;
    });
    
    grid.addEventListener('mouseleave', () => {
        if (!isDown) return;
        isDown = false;
        grid.style.scrollBehavior = 'smooth';
    });
    
    grid.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        grid.style.scrollBehavior = 'smooth';
    });
    
    grid.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - grid.offsetLeft;
        const walk = (x - startX) * 2; // Scroll multiplier
        grid.scrollLeft = scrollLeft - walk;
    });
}

// --- Open/Close Details Modal ---
function openDetailsModal(item) {
    modalImg.src = item.backdrop;
    modalTitle.textContent = item.title;
    modalYear.textContent = item.year;
    modalAge.textContent = item.age;
    modalDuration.textContent = item.duration;
    modalDesc.textContent = item.description;
    modalCast.textContent = item.cast;
    modalGenres.textContent = item.genres;
    modalScore.textContent = `${item.rating}/10 (Netflix Score)`;
    
    // Setup modal buttons
    modalPlayBtn.onclick = () => openStreamingPlayer(item);
    
    // Set watchlist button state
    updateModalWatchlistBtnState(item.id);
    modalWatchlistBtn.onclick = () => toggleWatchlistItem(item);
    
    // Reset video player states
    videoFrame.style.display = 'none';
    
    detailsModal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
}

function closeDetailsModal() {
    detailsModal.classList.remove('open');
    document.body.style.overflow = 'auto';
    
    // Force stop player inside modal
    videoFrame.style.display = 'none';
}

// --- Watchlist State Management & Storage ---
function toggleWatchlistItem(item) {
    const index = watchlist.findIndex(w => w.id === item.id);
    
    if (index === -1) {
        // Add to watchlist
        watchlist.push(item);
    } else {
        // Remove from watchlist
        watchlist.splice(index, 1);
    }
    
    // Save to storage
    localStorage.setItem('netflix_watchlist', JSON.stringify(watchlist));
    
    // Update interfaces
    updateWatchlistUI();
    updateModalWatchlistBtnState(item.id);
}

function updateModalWatchlistBtnState(itemId) {
    const inWatchlist = watchlist.some(w => w.id === itemId);
    if (inWatchlist) {
        modalWatchlistBtn.classList.add('active');
        modalWatchlistBtn.style.color = 'var(--accent-red)';
        modalWatchlistBtn.style.borderColor = 'var(--accent-red)';
        modalWatchlistBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
        `;
    } else {
        modalWatchlistBtn.classList.remove('active');
        modalWatchlistBtn.style.color = '';
        modalWatchlistBtn.style.borderColor = '';
        modalWatchlistBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
        `;
    }
}

function updateWatchlistUI() {
    // Update count badges
    watchlistCount.textContent = watchlist.length;
    watchlistCount.style.display = watchlist.length > 0 ? 'flex' : 'none';
    
    // Update watchlist shelf on homepage
    if (watchlist.length > 0) {
        watchlistShelf.style.display = 'block';
        watchlistGrid.innerHTML = '';
        
        watchlist.forEach(item => {
            const card = createMediaCard(item);
            watchlistGrid.appendChild(card);
        });
        
        // Bind slider
        setupSliderScroll(watchlistShelf.querySelector('.slider-container'));
    } else {
        watchlistShelf.style.display = 'none';
    }
    
    // Update sliding watchlist drawer content
    drawerItemsContainer.innerHTML = '';
    if (watchlist.length === 0) {
        drawerItemsContainer.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                <p>Your watchlist is empty.</p>
                <span>Add movies and shows to keep track of them here!</span>
            </div>
        `;
    } else {
        watchlist.forEach(item => {
            const row = document.createElement('div');
            row.className = 'watchlist-item';
            row.innerHTML = `
                <div class="item-thumb">
                    <img src="${item.poster}" alt="${item.title}">
                </div>
                <div class="item-details">
                    <div class="item-title">${item.title}</div>
                    <div class="item-meta">
                        <span>${item.year}</span>
                        <span style="color:#ffd700">★ ${item.rating}</span>
                    </div>
                </div>
                <button class="item-remove" aria-label="Remove item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            
            // Item click opens modal
            row.querySelector('.item-details').onclick = () => {
                closeWatchlistDrawer();
                openDetailsModal(item);
            };
            
            // Remove button logic
            row.querySelector('.item-remove').onclick = (e) => {
                e.stopPropagation();
                toggleWatchlistItem(item);
            };
            
            drawerItemsContainer.appendChild(row);
        });
    }
}

// --- Watchlist Sliding Drawer Controls ---
function openWatchlistDrawer() {
    watchlistDrawer.classList.add('open');
    drawerOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeWatchlistDrawer() {
    watchlistDrawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
    document.body.style.overflow = 'auto';
}

// --- Mock Aggregation Video Player ---
function openStreamingPlayer(item) {
    // If details modal isn't open, open it first to structure layout
    if (!detailsModal.classList.contains('open')) {
        openDetailsModal(item);
    }
    
    videoFrame.style.display = 'flex';
    
    // Simulate secure streaming network bypass connection logs
    const loaderText = videoFrame.querySelector('.video-loader p');
    const subText = videoFrame.querySelector('.video-sub-text');
    
    const logs = [
        "Decrypting stream mirrors...",
        "Querying cloud server nodes...",
        "Bypassing geographical ISP blocks...",
        "Loading buffer streams (Ultra HD)...",
        "Connected! Streaming starting..."
    ];
    
    let logIndex = 0;
    loaderText.textContent = "Connecting to secure streaming server...";
    subText.textContent = "Negotiating handshake with mirror database...";
    
    const interval = setInterval(() => {
        if (logIndex < logs.length) {
            subText.textContent = logs[logIndex];
            logIndex++;
        } else {
            clearInterval(interval);
            // Replace loading frame with a premium visual player layout
            videoFrame.querySelector('.video-loader').innerHTML = `
                <div class="player-simulation" style="position:relative; width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; background-color:black;">
                    <div style="font-size:3rem; color:var(--accent-red); margin-bottom:1.5rem; text-shadow:0 0 20px rgba(255,0,85,0.4)">▶</div>
                    <h3 style="font-family:var(--font-heading); font-size:1.8rem; margin-bottom:0.5rem;">Now Streaming: ${item.title}</h3>
                    <p style="color:var(--text-secondary); font-size:0.95rem; margin-bottom:2rem;">Enjoy your aggregated buffer-free stream.</p>
                    
                    <!-- Progress Bar Simulation -->
                    <div style="width:60%; height:6px; background-color:rgba(255,255,255,0.1); border-radius:10px; overflow:hidden; position:absolute; bottom:3rem; left:50%; transform:translateX(-50%);">
                        <div style="width:3.5%; height:100%; background-color:var(--accent-red); box-shadow:0 0 10px var(--accent-red); animation: bufferProgress 120s linear forwards;"></div>
                    </div>
                </div>
            `;
        }
    }, 1000);
}

function stopStreamingPlayer() {
    videoFrame.style.display = 'none';
    
    // Restore loader layout for next launch
    videoFrame.querySelector('.video-loader').innerHTML = `
        <div class="spinner"></div>
        <p>Connecting to secure streaming server...</p>
        <span class="video-sub-text">Bypassing restrictions via Netflix Cloud...</span>
    `;
}

// --- Main Event Listeners ---
function initEventListeners() {
    // Navbar Drawer
    watchlistToggle.onclick = openWatchlistDrawer;
    closeDrawerBtn.onclick = closeWatchlistDrawer;
    drawerOverlay.onclick = closeWatchlistDrawer;
    
    // Modal Closing
    closeModalBtn.onclick = closeDetailsModal;
    detailsModal.onclick = (e) => {
        if (e.target === detailsModal) closeDetailsModal();
    };
    
    // Stop Player Action
    stopPlayerBtn.onclick = stopStreamingPlayer;
    
    // Esc Key Handlers
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDetailsModal();
            closeWatchlistDrawer();
        }
    });
    
    // Navigation link filters
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            activeCategory = link.getAttribute('data-category');
            renderShelves();
        };
    });
    
    // Search Debouncer (High performance implementation detail)
    let searchDebounceTimeout;
    searchInput.oninput = (e) => {
        clearTimeout(searchDebounceTimeout);
        searchDebounceTimeout = setTimeout(() => {
            searchQuery = e.target.value;
            renderShelves();
        }, 300);
    };
}
