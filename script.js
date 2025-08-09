// Admin credentials
const ADMIN_USERNAME = "Rusty*256#";
const ADMIN_PASSWORD = "admin256";

// Movie data
const movies = [
    { title: "Pinocchio: A True Story", year: "2025", rating: "18.2", image: "https://via.placeholder.com/300x450?text=Pinocchio" },
    { title: "Bears", year: "2025", rating: "8-9", image: "https://via.placeholder.com/300x450?text=Bears" },
    { title: "Desire", year: "2025", rating: "18.2", image: "https://via.placeholder.com/300x450?text=Desire" },
    { title: "Absolute Dominion", year: "2025", rating: "18.2", image: "https://via.placeholder.com/300x450?text=Absolute+Dominion" },
    { title: "Reclaim Miracles", year: "2025", rating: "PG", image: "https://via.placeholder.com/300x450?text=Reclaim+Miracles" },
    { title: "Assault Operation", year: "2025", rating: "15+", image: "https://via.placeholder.com/300x450?text=Assault+Operation" },
    { title: "Counterattack", year: "2025", rating: "18", image: "https://via.placeholder.com/300x450?text=Counterattack" },
    { title: "Blood of Youth", year: "2025", rating: "16", image: "https://via.placeholder.com/300x450?text=Blood+of+Youth" }
];

// Function to render movies
function renderMovies() {
    const movieGrid = document.getElementById('movie-grid');
    movieGrid.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.year} | Rating: ${movie.rating}</p>
            </div>
        `;
        movieGrid.appendChild(movieCard);
    });
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Simple validation
    if (email && password) {
        alert(`Login successful! ${remember ? 'You will be remembered.' : ''}`);
        // In a real application, you would send this to a server
    } else {
        alert('Please enter both email and password.');
    }
});

// Handle admin login
document.getElementById('adminLoginBtn').addEventListener('click', function() {
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        document.querySelector('.admin-login').style.display = 'none';
        document.getElementById('adminControls').style.display = 'grid';
        alert('Admin login successful!');
    } else {
        alert('Invalid admin credentials. Please try again.');
    }
});

// Handle admin logout
document.getElementById('logoutAdminBtn').addEventListener('click', function() {
    document.querySelector('.admin-login').style.display = 'block';
    document.getElementById('adminControls').style.display = 'none';
    document.getElementById('admin-username').value = '';
    document.getElementById('admin-password').value = '';
});

// Forgot password functionality
document.getElementById('forgotPassword').addEventListener('click', function(e) {
    e.preventDefault();
    const email = prompt('Please enter your email address to reset your password:');
    if (email) {
        alert(`Password reset instructions have been sent to ${email}`);
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderMovies();
    
    // Add current year to footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Initialize admin section
    document.getElementById('adminControls').style.display = 'none';
});