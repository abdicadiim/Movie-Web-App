// Movie Web App JavaScript
class MovieApp {
    constructor() {
        this.movies = [];
        this.filteredMovies = [];
        this.watchlist = this.loadWatchlist();
        this.currentSection = 'home';
        this.searchQuery = '';
        
        this.init();
    }

    init() {
        this.loadSampleData();
        this.setupEventListeners();
        this.renderMovies();
        this.updateWatchlistCount();
    }

    // Sample movie data (replace with TMDB API later)
    loadSampleData() {
        this.movies = [
            {
                id: 1,
                title: "The Dark Knight",
                year: 2008,
                genre: "Action",
                rating: 9.0,
                description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
                poster: "https://images.unsplash.com/photo-1531259683007-016a9b2c5f6b?w=400&h=600&fit=crop",
                director: "Christopher Nolan",
                cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"]
            },
            {
                id: 2,
                title: "Inception",
                year: 2010,
                genre: "Sci-Fi",
                rating: 8.8,
                description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
                poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
                director: "Christopher Nolan",
                cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy", "Joseph Gordon-Levitt"]
            },
            {
                id: 3,
                title: "Pulp Fiction",
                year: 1994,
                genre: "Drama",
                rating: 8.9,
                description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Quentin Tarantino",
                cast: ["John Travolta", "Samuel L. Jackson", "Uma Thurman", "Bruce Willis"]
            },
            {
                id: 4,
                title: "The Shawshank Redemption",
                year: 1994,
                genre: "Drama",
                rating: 9.3,
                description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Frank Darabont",
                cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"]
            },
            {
                id: 5,
                title: "The Godfather",
                year: 1972,
                genre: "Drama",
                rating: 9.2,
                description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Francis Ford Coppola",
                cast: ["Marlon Brando", "Al Pacino", "James Caan", "Diane Keaton"]
            },
            {
                id: 6,
                title: "Forrest Gump",
                year: 1994,
                genre: "Drama",
                rating: 8.8,
                description: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Robert Zemeckis",
                cast: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"]
            },
            {
                id: 7,
                title: "The Matrix",
                year: 1999,
                genre: "Action",
                rating: 8.7,
                description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "The Wachowskis",
                cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"]
            },
            {
                id: 8,
                title: "Goodfellas",
                year: 1990,
                genre: "Drama",
                rating: 8.7,
                description: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Martin Scorsese",
                cast: ["Robert De Niro", "Ray Liotta", "Joe Pesci", "Lorraine Bracco"]
            },
            {
                id: 9,
                title: "The Lord of the Rings: The Fellowship of the Ring",
                year: 2001,
                genre: "Adventure",
                rating: 8.8,
                description: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Peter Jackson",
                cast: ["Elijah Wood", "Ian McKellen", "Orlando Bloom", "Viggo Mortensen"]
            },
            {
                id: 10,
                title: "Fight Club",
                year: 1999,
                genre: "Drama",
                rating: 8.8,
                description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "David Fincher",
                cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter", "Meat Loaf"]
            },
            {
                id: 11,
                title: "The Silence of the Lambs",
                year: 1991,
                genre: "Thriller",
                rating: 8.6,
                description: "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Jonathan Demme",
                cast: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn", "Ted Levine"]
            },
            {
                id: 12,
                title: "The Lion King",
                year: 1994,
                genre: "Adventure",
                rating: 8.5,
                description: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
                poster: "https://images.unsplash.com/photo-1489599808411-5b0b0b0b0b0b?w=400&h=600&fit=crop",
                director: "Roger Allers, Rob Minkoff",
                cast: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones", "Moira Kelly"]
            }
        ];

        // Create trending and popular movies (shuffle for demo)
        this.trendingMovies = [...this.movies].sort(() => Math.random() - 0.5).slice(0, 6);
        this.popularMovies = [...this.movies].sort((a, b) => b.rating - a.rating).slice(0, 6);
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                this.showSection(section);
            });
        });

        // Search
        document.getElementById('searchBtn').addEventListener('click', () => {
            this.performSearch();
        });

        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });

        // Filters
        document.getElementById('genreFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('ratingFilter').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('clearFilters').addEventListener('click', () => {
            this.clearFilters();
        });

        // Modal
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('movieModal').addEventListener('click', (e) => {
            if (e.target.id === 'movieModal') {
                this.closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    showSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update sections
        document.querySelectorAll('.section').forEach(sec => {
            sec.classList.remove('active');
        });
        document.getElementById(section).classList.add('active');

        this.currentSection = section;

        if (section === 'watchlist') {
            this.renderWatchlist();
        } else if (section === 'home') {
            this.renderMovies();
        }
    }

    performSearch() {
        const query = document.getElementById('searchInput').value.trim();
        this.searchQuery = query;

        if (query) {
            this.showSearchResults();
        } else {
            this.hideSearchResults();
        }
    }

    showSearchResults() {
        document.getElementById('searchResults').style.display = 'block';
        const searchMovies = this.movies.filter(movie => 
            movie.title.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
        this.renderMovieGrid('searchMovies', searchMovies);
    }

    hideSearchResults() {
        document.getElementById('searchResults').style.display = 'none';
    }

    applyFilters() {
        const genreFilter = document.getElementById('genreFilter').value;
        const ratingFilter = parseFloat(document.getElementById('ratingFilter').value);

        this.filteredMovies = this.movies.filter(movie => {
            const genreMatch = !genreFilter || movie.genre === genreFilter;
            const ratingMatch = movie.rating >= ratingFilter;
            return genreMatch && ratingMatch;
        });

        this.renderFilteredMovies();
    }

    clearFilters() {
        document.getElementById('genreFilter').value = '';
        document.getElementById('ratingFilter').value = '0';
        this.filteredMovies = [];
        this.renderMovies();
    }

    renderMovies() {
        if (this.filteredMovies.length > 0) {
            this.renderFilteredMovies();
        } else {
            this.renderMovieGrid('trendingMovies', this.trendingMovies);
            this.renderMovieGrid('popularMovies', this.popularMovies);
        }
    }

    renderFilteredMovies() {
        this.renderMovieGrid('trendingMovies', this.filteredMovies);
        this.renderMovieGrid('popularMovies', this.filteredMovies);
    }

    renderMovieGrid(containerId, movies) {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (movies.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-film"></i>
                    <h3>No movies found</h3>
                    <p>Try adjusting your search or filters to find more movies.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = movies.map(movie => this.createMovieCard(movie)).join('');
    }

    createMovieCard(movie) {
        const isInWatchlist = this.watchlist.includes(movie.id);
        
        return `
            <div class="movie-card" onclick="app.showMovieDetails(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" 
                     onerror="this.src='https://via.placeholder.com/400x600/333/fff?text=No+Image'">
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-meta">
                        <span class="movie-year">${movie.year}</span>
                        <span class="movie-rating">
                            <i class="fas fa-star"></i>
                            ${movie.rating}
                        </span>
                    </div>
                    <div class="movie-genre">${movie.genre}</div>
                    <p class="movie-description">${movie.description}</p>
                    <div class="movie-actions">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); app.showMovieDetails(${movie.id})">
                            <i class="fas fa-info-circle"></i>
                            Details
                        </button>
                        <button class="btn btn-watchlist ${isInWatchlist ? 'added' : ''}" 
                                onclick="event.stopPropagation(); app.toggleWatchlist(${movie.id})">
                            <i class="fas fa-heart"></i>
                            ${isInWatchlist ? 'Added' : 'Add'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    showMovieDetails(movieId) {
        const movie = this.movies.find(m => m.id === movieId);
        if (!movie) return;

        const isInWatchlist = this.watchlist.includes(movie.id);

        document.getElementById('movieDetails').innerHTML = `
            <div class="movie-details-header">
                <div class="movie-details-poster">
                    <img src="${movie.poster}" alt="${movie.title}" 
                         onerror="this.src='https://via.placeholder.com/400x600/333/fff?text=No+Image'">
                </div>
                <div class="movie-details-info">
                    <h1 class="movie-details-title">${movie.title}</h1>
                    <div class="movie-details-meta">
                        <div class="movie-details-rating">
                            <i class="fas fa-star"></i>
                            ${movie.rating}/10
                        </div>
                        <div class="movie-details-year">${movie.year}</div>
                    </div>
                    <div class="movie-details-genres">
                        <span class="movie-details-genre">${movie.genre}</span>
                    </div>
                    <p class="movie-details-description">${movie.description}</p>
                    <div class="movie-details-actions">
                        <button class="btn btn-watchlist ${isInWatchlist ? 'added' : ''}" 
                                onclick="app.toggleWatchlist(${movie.id})">
                            <i class="fas fa-heart"></i>
                            ${isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('movieModal').style.display = 'block';
    }

    closeModal() {
        document.getElementById('movieModal').style.display = 'none';
    }

    toggleWatchlist(movieId) {
        const index = this.watchlist.indexOf(movieId);
        
        if (index > -1) {
            this.watchlist.splice(index, 1);
            this.showToast('Removed from watchlist', 'error');
        } else {
            this.watchlist.push(movieId);
            this.showToast('Added to watchlist');
        }

        this.saveWatchlist();
        this.updateWatchlistCount();
        
        // Re-render current view
        if (this.currentSection === 'watchlist') {
            this.renderWatchlist();
        } else {
            this.renderMovies();
        }
    }

    renderWatchlist() {
        const watchlistMovies = this.movies.filter(movie => 
            this.watchlist.includes(movie.id)
        );

        if (watchlistMovies.length === 0) {
            document.getElementById('watchlistMovies').innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-heart"></i>
                    <h3>Your watchlist is empty</h3>
                    <p>Start adding movies to your watchlist to see them here!</p>
                </div>
            `;
            document.getElementById('watchlistMessage').textContent = 'Your saved movies will appear here';
        } else {
            document.getElementById('watchlistMessage').textContent = `You have ${watchlistMovies.length} movie(s) in your watchlist`;
            this.renderMovieGrid('watchlistMovies', watchlistMovies);
        }
    }

    updateWatchlistCount() {
        document.getElementById('watchlistCount').textContent = this.watchlist.length;
    }

    loadWatchlist() {
        const saved = localStorage.getItem('movieWatchlist');
        return saved ? JSON.parse(saved) : [];
    }

    saveWatchlist() {
        localStorage.setItem('movieWatchlist', JSON.stringify(this.watchlist));
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    showLoading() {
        document.getElementById('loadingSpinner').style.display = 'block';
    }

    hideLoading() {
        document.getElementById('loadingSpinner').style.display = 'none';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new MovieApp();
});

// Utility functions for future TMDB API integration
class TMDBAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseURL = 'https://api.themoviedb.org/3';
        this.imageBaseURL = 'https://image.tmdb.org/t/p';
    }

    async getTrendingMovies() {
        try {
            const response = await fetch(`${this.baseURL}/trending/movie/week?api_key=${this.apiKey}`);
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching trending movies:', error);
            return [];
        }
    }

    async getPopularMovies() {
        try {
            const response = await fetch(`${this.baseURL}/movie/popular?api_key=${this.apiKey}`);
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching popular movies:', error);
            return [];
        }
    }

    async searchMovies(query) {
        try {
            const response = await fetch(`${this.baseURL}/search/movie?api_key=${this.apiKey}&query=${encodeURIComponent(query)}`);
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error searching movies:', error);
            return [];
        }
    }

    async getMovieDetails(movieId) {
        try {
            const response = await fetch(`${this.baseURL}/movie/${movieId}?api_key=${this.apiKey}`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching movie details:', error);
            return null;
        }
    }

    getImageURL(path, size = 'w500') {
        return path ? `${this.imageBaseURL}/${size}${path}` : null;
    }
}

// Example usage for TMDB integration (uncomment when you have an API key):
/*
const tmdb = new TMDBAPI('YOUR_API_KEY_HERE');

// Replace the loadSampleData method with:
async loadTMDBData() {
    this.showLoading();
    try {
        const [trending, popular] = await Promise.all([
            tmdb.getTrendingMovies(),
            tmdb.getPopularMovies()
        ]);
        
        this.trendingMovies = trending.slice(0, 6);
        this.popularMovies = popular.slice(0, 6);
        this.movies = [...trending, ...popular];
        
        this.renderMovies();
    } catch (error) {
        console.error('Error loading TMDB data:', error);
        this.loadSampleData(); // Fallback to sample data
    } finally {
        this.hideLoading();
    }
}
*/
