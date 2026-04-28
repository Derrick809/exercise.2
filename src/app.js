/* ========================================
   TMDB API CONFIGURATION
   ======================================== */

// Using a public API key for demonstration
// In production, use environment variables
const API_KEY = 'a07e22bc18f5cb106bfe4cc8f83d8eda'; // Public demo key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

/* ========================================
   MOVIE DATA CACHE
   ======================================== */

let moviesCache = {
    trending: [],
    popular: [],
    topRated: [],
    searchResults: []
};

let currentFeaturedMovie = null;

/* ========================================
   DOM ELEMENTS
   ======================================== */

const navbar = document.querySelector('.navbar');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const trendingRow = document.getElementById('trendingRow');
const popularRow = document.getElementById('popularRow');
const topRatedRow = document.getElementById('topRatedRow');
const searchResultsGrid = document.getElementById('searchResultsGrid');
const searchResultsSection = document.getElementById('searchResults');
const heroBanner = document.getElementById('heroBanner');
const heroTitle = document.getElementById('heroTitle');
const heroDescription = document.getElementById('heroDescription');
const heroImage = document.getElementById('heroImage');
const playBtn = document.getElementById('playBtn');
const infoBtn = document.getElementById('infoBtn');
const modal = document.getElementById('movieModal');
const closeModal = document.getElementById('closeModal');
const signInBtn = document.getElementById('signInBtn');
const signUpBtn = document.getElementById('signUpBtn');

/* ========================================
   INITIALIZATION
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    init();
});

async function init() {
    try {
        // Load all movie data
        await Promise.all([
            fetchTrendingMovies(),
            fetchPopularMovies(),
            fetchTopRatedMovies()
        ]);

        // Set featured movie
        setFeaturedMovie();

        // Setup event listeners
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing app:', error);
        showErrorMessage('Failed to load movies. Please try again later.');
    }
}

/* ========================================
   API CALLS
   ======================================== */

async function fetchTrendingMovies() {
    try {
        const response = await fetch(
            `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
        );
        const data = await response.json();
        moviesCache.trending = data.results || [];
        displayMovies(moviesCache.trending, trendingRow);
    } catch (error) {
        console.error('Error fetching trending movies:', error);
    }
}

async function fetchPopularMovies() {
    try {
        const response = await fetch(
            `${BASE_URL}/movie/popular?api_key=${API_KEY}`
        );
        const data = await response.json();
        moviesCache.popular = data.results || [];
        displayMovies(moviesCache.popular, popularRow);
    } catch (error) {
        console.error('Error fetching popular movies:', error);
    }
}

async function fetchTopRatedMovies() {
    try {
        const response = await fetch(
            `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
        );
        const data = await response.json();
        moviesCache.topRated = data.results || [];
        displayMovies(moviesCache.topRated, topRatedRow);
    } catch (error) {
        console.error('Error fetching top rated movies:', error);
    }
}

async function searchMovies(query) {
    if (!query.trim()) {
        searchResultsSection.style.display = 'none';
        return;
    }

    try {
        const response = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        );
        const data = await response.json();
        moviesCache.searchResults = data.results || [];

        if (moviesCache.searchResults.length > 0) {
            searchResultsSection.style.display = 'block';
            displayMoviesGrid(moviesCache.searchResults, searchResultsGrid);
            // Scroll to search results
            searchResultsSection.scrollIntoView({ behavior: 'smooth' });
        } else {
            searchResultsSection.style.display = 'block';
            searchResultsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #b3b3b3;">No movies found for "' + query + '"</p>';
        }
    } catch (error) {
        console.error('Error searching movies:', error);
        showErrorMessage('Failed to search movies. Please try again.');
    }
}

/* ========================================
   DISPLAY FUNCTIONS
   ======================================== */

function displayMovies(movies, container) {
    if (!movies || movies.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        container.appendChild(movieCard);
    });
}

function displayMoviesGrid(movies, container) {
    if (!movies || movies.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        container.appendChild(movieCard);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path
        ? `${IMAGE_BASE_URL}/w342${movie.poster_path}`
        : 'https://via.placeholder.com/342x513?text=No+Image';
    
    const releaseYear = movie.release_date
        ? new Date(movie.release_date).getFullYear()
        : 'N/A';

    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}" loading="lazy">
        <div class="movie-card-overlay">
            <div class="movie-card-actions">
                <button class="btn btn-primary play-btn" style="margin: 0;">▶ Play</button>
                <button class="btn btn-download download-btn" style="margin: 0;" title="Download">⬇</button>
            </div>
        </div>
        <div class="movie-card-info">
            <h3 class="movie-card-title">${movie.title}</h3>
            <p class="movie-card-rating">⭐ ${(movie.vote_average || 0).toFixed(1)}/10</p>
            <p class="movie-card-year">${releaseYear}</p>
        </div>
    `;

    // Play button handler
    const playBtn = card.querySelector('.play-btn');
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openMovieModal(movie);
    });

    // Download button handler
    const downloadBtn = card.querySelector('.download-btn');
    downloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadMovie(movie);
    });

    // Modal opens on card click
    card.addEventListener('click', () => openMovieModal(movie));

    return card;
}

function setFeaturedMovie() {
    // Pick a random movie from trending
    if (moviesCache.trending.length > 0) {
        const randomIndex = Math.floor(Math.random() * Math.min(5, moviesCache.trending.length));
        currentFeaturedMovie = moviesCache.trending[randomIndex];
        
        updateHeroBanner(currentFeaturedMovie);
    }
}

function updateHeroBanner(movie) {
    const backdropPath = movie.backdrop_path
        ? `${IMAGE_BASE_URL}/original${movie.backdrop_path}`
        : 'https://via.placeholder.com/1920x1080?text=Featured+Movie';

    heroImage.src = backdropPath;
    heroTitle.textContent = movie.title;
    heroDescription.textContent = movie.overview || 'Discover amazing movies and enjoy unlimited entertainment';
}

/* ========================================
   MODAL FUNCTIONS
   ======================================== */

function openMovieModal(movie) {
    const posterPath = movie.poster_path
        ? `${IMAGE_BASE_URL}/w342${movie.poster_path}`
        : 'https://via.placeholder.com/342x513?text=No+Image';

    document.getElementById('modalPoster').src = posterPath;
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalRating').textContent = `⭐ ${(movie.vote_average || 0).toFixed(1)}/10`;
    document.getElementById('modalDescription').textContent = movie.overview || 'No description available';
    document.getElementById('modalReleaseDate').textContent = movie.release_date || 'Unknown';
    document.getElementById('modalVoteAverage').textContent = `${(movie.vote_average || 0).toFixed(1)}/10`;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMovieModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showErrorMessage(message) {
    console.error(message);
    alert(message);
}

/* ========================================
   DOWNLOAD FUNCTION
   ======================================== */

function downloadMovie(movie) {
    // Create a notification for download
    const movieTitle = movie.title || 'Movie';
    
    // Show download notification
    const notification = document.createElement('div');
    notification.className = 'download-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">⬇</span>
            <div class="notification-text">
                <p class="notification-title">Downloading: <strong>${movieTitle}</strong></p>
                <p class="notification-subtitle">Starting download...</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Trigger browser download using poster as downloadable file
    const posterPath = movie.poster_path
        ? `${IMAGE_BASE_URL}/w342${movie.poster_path}`
        : null;
    
    if (posterPath) {
        // Use fetch to download the image as a file
        fetch(posterPath)
            .then(response => response.blob())
            .then(blob => {
                // Create a blob URL
                const blobUrl = window.URL.createObjectURL(blob);
                
                // Create a temporary link and click it
                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = `${movieTitle}-poster.jpg`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Clean up the blob URL
                window.URL.revokeObjectURL(blobUrl);
                
                // Update notification
                notification.querySelector('.notification-subtitle').textContent = 'Download complete!';
                notification.classList.add('download-complete');
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.classList.add('notification-hide');
                    setTimeout(() => notification.remove(), 300);
                }, 3000);
            })
            .catch(error => {
                console.error('Download error:', error);
                notification.querySelector('.notification-subtitle').textContent = 'Download failed - try again';
                notification.classList.add('download-error');
                
                // Remove notification after 3 seconds
                setTimeout(() => {
                    notification.classList.add('notification-hide');
                    setTimeout(() => notification.remove(), 300);
                }, 3000);
            });
    } else {
        // If no poster, show a message
        notification.querySelector('.notification-subtitle').textContent = 'No file available for download';
        notification.classList.add('download-error');
        
        setTimeout(() => {
            notification.classList.add('notification-hide');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

/* ========================================
   EVENT LISTENERS
   ======================================== */

function setupEventListeners() {
    // Sign In button
    signInBtn.addEventListener('click', () => {
        document.getElementById('signInModal').style.display = 'flex';
    });

    // Sign Up button
    signUpBtn.addEventListener('click', () => {
        document.getElementById('signUpModal').style.display = 'flex';
    });

    // Close Sign In Modal
    document.getElementById('closeSignIn').addEventListener('click', () => {
        document.getElementById('signInModal').style.display = 'none';
    });

    // Close Sign Up Modal
    document.getElementById('closeSignUp').addEventListener('click', () => {
        document.getElementById('signUpModal').style.display = 'none';
    });

    // Close Sign In Modal when clicking outside
    document.getElementById('signInModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('signInModal')) {
            document.getElementById('signInModal').style.display = 'none';
        }
    });

    // Close Sign Up Modal when clicking outside
    document.getElementById('signUpModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('signUpModal')) {
            document.getElementById('signUpModal').style.display = 'none';
        }
    });

    // Sign In Form Submission
    document.getElementById('signInForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('signInEmail').value;
        alert(`Welcome back, ${email}! You've signed in successfully to Derry Movie Box.`);
        document.getElementById('signInForm').reset();
        document.getElementById('signInModal').style.display = 'none';
    });

    // Sign Up Form Submission
    document.getElementById('signUpForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('signUpEmail').value;
        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.getElementById('signUpConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match. Please try again.');
            return;
        }
        
        alert(`Welcome to Derry Movie Box, ${email}! Your account has been created successfully. Enjoy unlimited streaming!`);
        document.getElementById('signUpForm').reset();
        document.getElementById('signUpModal').style.display = 'none';
    });

    // Search functionality
    searchBtn.addEventListener('click', () => {
        const query = searchInput.value;
        searchMovies(query);
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            searchMovies(query);
        }
    });

    // Modal close button
    closeModal.addEventListener('click', closeMovieModal);

    // Close modal when clicking outside
    document.getElementById('movieModal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('movieModal')) {
            closeMovieModal();
        }
    });

    // Navbar scrolling effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hero banner buttons
    playBtn.addEventListener('click', () => {
        if (currentFeaturedMovie) {
            openMovieModal(currentFeaturedMovie);
        }
    });

    infoBtn.addEventListener('click', () => {
        if (currentFeaturedMovie) {
            openMovieModal(currentFeaturedMovie);
        }
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Add scroll behavior to movie rows
    setupScrollButtons();
}

function setupScrollButtons() {
    // Optional: Add arrow buttons for horizontal scroll
    // This can be enhanced with actual scroll buttons
    const rows = [trendingRow, popularRow, topRatedRow];
    
    rows.forEach(row => {
        row.addEventListener('wheel', (e) => {
            if (row.scrollWidth > row.clientWidth) {
                e.preventDefault();
                row.scrollLeft += e.deltaY > 0 ? 200 : -200;
            }
        });
    });
}

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

// Debounce search for better performance
const debouncedSearch = debounce((query) => {
    searchMovies(query);
}, 300);

// Optional: Real-time search as user types
// searchInput.addEventListener('input', (e) => {
//     debouncedSearch(e.target.value);
// });

/* ========================================
   FAQ TOGGLE FUNCTIONALITY
   ======================================== */

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const isOpen = answer.classList.contains('open');
    
    // Close all other FAQs
    document.querySelectorAll('.faq-answer.open').forEach(item => {
        item.classList.remove('open');
        item.previousElementSibling.classList.remove('open');
    });
    
    // Toggle current FAQ
    if (!isOpen) {
        answer.classList.add('open');
        element.classList.add('open');
    }
}

/* ========================================
   AUTH MODAL SWITCHING
   ======================================== */

function switchToSignUp(e) {
    e.preventDefault();
    document.getElementById('signInModal').style.display = 'none';
    document.getElementById('signUpModal').style.display = 'flex';
}

function switchToSignIn(e) {
    e.preventDefault();
    document.getElementById('signUpModal').style.display = 'none';
    document.getElementById('signInModal').style.display = 'flex';
}
