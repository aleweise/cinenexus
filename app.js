// ========================================
// CineNexus - JavaScript Main Application
// ========================================

// Estado Global
const state = {
    movies: [],
    filteredMovies: [],
    filters: {
        genre: 'all',
        year: 'all',
        quality: 'all',
        search: ''
    },
    sortBy: 'rating',
    downloading: null,
    isPaused: false
};

// Elementos DOM
const elements = {
    moviesGrid: document.getElementById('moviesGrid'),
    loadingState: document.getElementById('loadingState'),
    noResults: document.getElementById('noResults'),
    searchInput: document.getElementById('searchInput'),
    genreFilter: document.getElementById('genreFilter'),
    yearFilter: document.getElementById('yearFilter'),
    qualityFilter: document.getElementById('qualityFilter'),
    sortFilter: document.getElementById('sortFilter'),
    resetFilters: document.getElementById('resetFilters'),
    resultsCount: document.getElementById('resultsCount'),
    totalMovies: document.getElementById('totalMovies'),
    movieModal: document.getElementById('movieModal'),
    modalOverlay: document.getElementById('modalOverlay'),
    modalClose: document.getElementById('modalClose'),
    downloadModal: document.getElementById('downloadModal'),
    navLinks: document.querySelectorAll('.nav-link'),
    particles: document.getElementById('particles')
};

// ========================================
// Inicialización
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    // Crear partículas de fondo
    createParticles();

    // Configurar event listeners
    setupEventListeners();

    // Cargar películas desde la API
    try {
        const response = await fetch('/api/movies');
        if (response.ok) {
            const movies = await response.json();
            // Adaptar los datos de la API al formato esperado
            state.movies = movies.map(movie => ({
                ...movie,
                titleEs: movie.title,
                duration: '2h 15m',
                director: 'Director',
                cast: ['Actor 1', 'Actor 2'],
                language: 'Español/Inglés',
                poster: movie.poster || `https://via.placeholder.com/300x450/1a1a2e/00d4ff?text=${encodeURIComponent(movie.title.substring(0, 15))}`,
                downloadLinks: [
                    { quality: movie.quality || '1080p', size: movie.size, server: 'Server 1' }
                ]
            }));
            state.filteredMovies = [...state.movies];
            console.log(`✅ Cargadas ${state.movies.length} películas desde la API`);
        } else {
            console.error('Error al cargar películas de la API');
            state.movies = [];
            state.filteredMovies = [];
        }
    } catch (error) {
        console.error('Error conectando con la API:', error);
        state.movies = [];
        state.filteredMovies = [];
    }

    // Renderizar películas
    renderMovies();

    // Actualizar estadísticas
    updateStats();

    // Ocultar loader
    setTimeout(() => {
        elements.loadingState.classList.remove('active');
    }, 1500);
}

// ========================================
// Partículas de Fondo
// ========================================
function createParticles() {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        elements.particles.appendChild(particle);
    }
}

// ========================================
// Renderizado de Películas
// ========================================
function renderMovies() {
    elements.moviesGrid.innerHTML = '';

    if (state.filteredMovies.length === 0) {
        elements.noResults.classList.add('active');
        elements.resultsCount.textContent = '0';
        return;
    }

    elements.noResults.classList.remove('active');
    elements.resultsCount.textContent = state.filteredMovies.length;

    state.filteredMovies.forEach((movie, index) => {
        const card = createMovieCard(movie, index);
        elements.moviesGrid.appendChild(card);
    });

    // Animar entrada de cards
    animateCards();
}

function createMovieCard(movie, index) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.style.animationDelay = (index * 0.1) + 's';
    card.dataset.movieId = movie.id;

    const genres = movie.genre.map(g => {
        const genreMap = {
            'action': 'Acción',
            'scifi': 'Sci-Fi',
            'thriller': 'Thriller',
            'drama': 'Drama',
            'horror': 'Terror',
            'adventure': 'Aventura',
            'comedy': 'Comedia'
        };
        return genreMap[g] || g;
    });

    card.innerHTML = `
        <div class="movie-poster">
            <img src="${movie.poster}" alt="${movie.title}" loading="lazy">
            <div class="poster-overlay">
                <div class="quality-badge">${movie.quality.toUpperCase()}</div>
            </div>
        </div>
        <div class="movie-info">
            <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
            <div class="movie-meta">
                <span><i class="fas fa-calendar"></i> ${movie.year}</span>
                <span><i class="fas fa-clock"></i> ${movie.duration}</span>
            </div>
            <div class="movie-rating">
                <i class="fas fa-star"></i>
                <span>${movie.rating}</span>
            </div>
            <div class="movie-genres">
                ${genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
            </div>
            <button class="download-btn" onclick="openModal(${movie.id})">
                <i class="fas fa-download"></i> Descargar
            </button>
        </div>
    `;

    card.addEventListener('click', () => openModal(movie.id));

    return card;
}

function animateCards() {
    const cards = document.querySelectorAll('.movie-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// ========================================
// Filtrado y Búsqueda
// ========================================
function applyFilters() {
    let filtered = [...state.movies];

    // Filtrar por género
    if (state.filters.genre !== 'all') {
        filtered = filtered.filter(movie => movie.genre.includes(state.filters.genre));
    }

    // Filtrar por año
    if (state.filters.year !== 'all') {
        filtered = filtered.filter(movie => movie.year === parseInt(state.filters.year));
    }

    // Filtrar por calidad
    if (state.filters.quality !== 'all') {
        filtered = filtered.filter(movie => movie.quality === state.filters.quality);
    }

    // Filtrar por búsqueda
    if (state.filters.search) {
        const search = state.filters.search.toLowerCase();
        filtered = filtered.filter(movie =>
            movie.title.toLowerCase().includes(search) ||
            movie.titleEs.toLowerCase().includes(search) ||
            movie.director.toLowerCase().includes(search) ||
            movie.cast.some(actor => actor.toLowerCase().includes(search))
        );
    }

    // Ordenar
    filtered = sortMovies(filtered);

    state.filteredMovies = filtered;
    renderMovies();
}

function sortMovies(movies) {
    const sorted = [...movies];

    switch (state.sortBy) {
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'year':
            sorted.sort((a, b) => b.year - a.year);
            break;
        case 'downloads':
            sorted.sort((a, b) => b.downloads - a.downloads);
            break;
        case 'title':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
    }

    return sorted;
}

// ========================================
// Modal de Película
// ========================================
function openModal(movieId) {
    const movie = state.movies.find(m => m.id === movieId);
    if (!movie) return;

    // Actualizar contenido del modal
    document.getElementById('modalPoster').src = movie.poster;
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalYear').innerHTML = `<i class="fas fa-calendar"></i> ${movie.year}`;
    document.getElementById('modalDuration').innerHTML = `<i class="fas fa-clock"></i> ${movie.duration}`;
    document.getElementById('modalRating').innerHTML = `<i class="fas fa-star"></i> ${movie.rating}`;
    document.getElementById('modalDescription').textContent = movie.description;
    document.getElementById('modalDirector').textContent = movie.director;
    document.getElementById('modalCast').textContent = movie.cast.join(', ');
    document.getElementById('modalLanguage').textContent = movie.language;
    document.getElementById('modalQuality').textContent = movie.quality.toUpperCase();

    // Géneros
    const genresContainer = document.getElementById('modalGenres');
    const genreMap = {
        'action': 'Acción',
        'scifi': 'Ciencia Ficción',
        'thriller': 'Thriller',
        'drama': 'Drama',
        'horror': 'Terror',
        'adventure': 'Aventura',
        'comedy': 'Comedia'
    };
    genresContainer.innerHTML = movie.genre.map(g =>
        `<span class="genre-tag">${genreMap[g] || g}</span>`
    ).join('');

    // Opciones de descarga
    const downloadLinksContainer = document.getElementById('downloadLinks');
    downloadLinksContainer.innerHTML = movie.downloadLinks.map(link => `
        <div class="download-link" onclick="startDownload('${movie.title}', '${link.quality}', '${link.size}')">
            <span class="download-link-quality">${link.quality}</span>
            <span class="download-link-size">${link.size}</span>
            <span class="download-link-server"><i class="fas fa-server"></i> ${link.server}</span>
        </div>
    `).join('');

    // Mostrar modal
    elements.movieModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    elements.movieModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Sistema de Descarga
// ========================================
function startDownload(title, quality, size) {
    closeModal();

    state.downloading = {
        title,
        quality,
        size: parseFloat(size),
        progress: 0,
        speed: 0,
        downloaded: 0,
        isPaused: false
    };

    // Actualizar UI del modal de descarga
    document.getElementById('downloadFileName').textContent = `${title} [${quality}]`;
    document.getElementById('progressTotal').textContent = size;

    elements.downloadModal.classList.add('active');

    // Simular descarga
    simulateDownload();
}

function simulateDownload() {
    if (!state.downloading || state.downloading.isPaused) return;

    const interval = setInterval(() => {
        if (!state.downloading || state.downloading.isPaused) {
            clearInterval(interval);
            return;
        }

        // Simular progreso
        const increment = Math.random() * 2 + 0.5;
        state.downloading.progress += increment;
        state.downloading.downloaded = (state.downloading.progress / 100) * state.downloading.size;
        state.downloading.speed = (Math.random() * 10 + 35).toFixed(1);

        // Actualizar UI
        document.getElementById('progressFill').style.width = state.downloading.progress + '%';
        document.getElementById('progressPercent').textContent = state.downloading.progress.toFixed(1) + '%';
        document.getElementById('progressSpeed').textContent = state.downloading.speed + ' MB/s';
        document.getElementById('progressDownloaded').textContent = state.downloading.downloaded.toFixed(2) + ' MB';

        // Completar descarga
        if (state.downloading.progress >= 100) {
            clearInterval(interval);
            completeDownload();
        }
    }, 100);
}

function completeDownload() {
    setTimeout(() => {
        elements.downloadModal.classList.remove('active');

        // Mostrar notificación de éxito
        showNotification('¡Descarga completada!', 'success');

        state.downloading = null;
    }, 500);
}

function pauseDownload() {
    if (state.downloading) {
        state.downloading.isPaused = !state.downloading.isPaused;

        const btn = document.getElementById('pauseDownload');
        if (state.downloading.isPaused) {
            btn.innerHTML = '<i class="fas fa-play"></i> Reanudar';
        } else {
            btn.innerHTML = '<i class="fas fa-pause"></i> Pausar';
            simulateDownload();
        }
    }
}

function cancelDownload() {
    elements.downloadModal.classList.remove('active');
    state.downloading = null;
    showNotification('Descarga cancelada', 'info');
}

// ========================================
// Notificaciones
// ========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-card);
        border: 1px solid var(--primary);
        padding: 1rem 1.5rem;
        border-radius: var(--border-radius);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 4000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========================================
// Event Listeners
// ========================================
function setupEventListeners() {
    // Búsqueda
    elements.searchInput.addEventListener('input', (e) => {
        state.filters.search = e.target.value;
        applyFilters();
    });

    // Filtros
    elements.genreFilter.addEventListener('change', (e) => {
        state.filters.genre = e.target.value;
        applyFilters();
    });

    elements.yearFilter.addEventListener('change', (e) => {
        state.filters.year = e.target.value;
        applyFilters();
    });

    elements.qualityFilter.addEventListener('change', (e) => {
        state.filters.quality = e.target.value;
        applyFilters();
    });

    elements.sortFilter.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        applyFilters();
    });

    // Resetear filtros
    elements.resetFilters.addEventListener('click', () => {
        state.filters = {
            genre: 'all',
            year: 'all',
            quality: 'all',
            search: ''
        };
        state.sortBy = 'rating';

        elements.searchInput.value = '';
        elements.genreFilter.value = 'all';
        elements.yearFilter.value = 'all';
        elements.qualityFilter.value = 'all';
        elements.sortFilter.value = 'rating';

        applyFilters();
    });

    // Modal
    elements.modalOverlay.addEventListener('click', closeModal);
    elements.modalClose.addEventListener('click', closeModal);

    // Descarga
    document.getElementById('pauseDownload').addEventListener('click', pauseDownload);
    document.getElementById('cancelDownload').addEventListener('click', cancelDownload);

    // Navegación
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remover active de todos
            elements.navLinks.forEach(l => l.classList.remove('active'));

            // Agregar active al actual
            link.classList.add('active');

            // Filtrar por categoría
            const category = link.dataset.category;
            if (category !== 'all') {
                state.filters.genre = category;
                elements.genreFilter.value = category;
            } else {
                state.filters.genre = 'all';
                elements.genreFilter.value = 'all';
            }

            applyFilters();
        });
    });

    // Cerrar modal con ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    // Scroll suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ========================================
// Estadísticas
// ========================================
function updateStats() {
    // Animar contador de películas
    animateCounter(elements.totalMovies, 0, state.movies.length, 2000);
}

function animateCounter(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================================
// Animaciones CSS dinámicas
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// Funciones Globales
// ========================================
window.openModal = openModal;
window.startDownload = startDownload;
window.closeModal = closeModal;
window.pauseDownload = pauseDownload;
window.cancelDownload = cancelDownload;
