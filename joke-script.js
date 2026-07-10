// JokeAPI Configuration
const JOKE_API_URL = 'https://v2.jokeapi.dev/joke';

// State Management
let currentJoke = null;
let jokeType = ''; // Empty string = any type
let favorites = [];
let totalJokesLoaded = 0;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadFavorites();
    getJoke();
    updateStats();
    updateFavorites();
});

/**
 * Fetch a random joke from JokeAPI
 */
async function getJoke() {
    const jokeCard = document.getElementById('jokeCard');
    
    // Show loading state
    jokeCard.innerHTML = '<div class="joke-loading"><p>🤔 Getting a joke for you...</p></div>';
    
    try {
        // Build API URL based on selected type
        let url = JOKE_API_URL;
        
        if (jokeType) {
            url += `/${jokeType}`;
        } else {
            // Any type: General, Knock-Knock, Programming
            url += '/Any';
        }
        
        // Fetch from API
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.message || 'Error fetching joke');
        }
        
        // Store current joke
        currentJoke = data;
        totalJokesLoaded++;
        
        // Display the joke
        displayJoke(data);
        updateStats();
        
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeCard.innerHTML = `
            <div class="joke-content">
                <p>❌ Sorry, couldn't fetch a joke right now.</p>
                <p style="font-size: 0.9em; margin-top: 20px;">Error: ${error.message}</p>
            </div>
        `;
    }
}

/**
 * Display joke on the card
 */
function displayJoke(joke) {
    const jokeCard = document.getElementById('jokeCard');
    let jokeHTML = '';
    
    // Handle two-part jokes (setup + delivery)
    if (joke.type === 'twopart') {
        jokeHTML = `
            <div class="joke-content">
                <div class="joke-setup">${escapeHtml(joke.setup)}</div>
                <div class="joke-delivery">${escapeHtml(joke.delivery)}</div>
                <div class="joke-category">Category: ${joke.category}</div>
            </div>
        `;
    } else {
        // Single-line jokes
        jokeHTML = `
            <div class="joke-content">
                <div class="joke-single">${escapeHtml(joke.joke)}</div>
                <div class="joke-category">Category: ${joke.category}</div>
            </div>
        `;
    }
    
    jokeCard.innerHTML = jokeHTML;
    
    // Add animation
    jokeCard.style.animation = 'none';
    setTimeout(() => {
        jokeCard.style.animation = 'slideIn 0.5s ease';
    }, 10);
}

/**
 * Toggle joke type
 */
function toggleJokeType() {
    const types = ['', 'general', 'knock-knock', 'programming'];
    const currentIndex = types.indexOf(jokeType);
    jokeType = types[(currentIndex + 1) % types.length];
    
    updateTypeDisplay();
    getJoke();
}

/**
 * Update joke type from selector
 */
function updateJokeType() {
    jokeType = document.getElementById('jokeTypeSelect').value;
    updateTypeDisplay();
    getJoke();
}

/**
 * Update type display
 */
function updateTypeDisplay() {
    const typeMap = {
        '': 'Any',
        'general': 'General',
        'knock-knock': 'Knock-Knock',
        'programming': 'Programming'
    };
    
    document.getElementById('typeIndicator').textContent = typeMap[jokeType] || 'Any';
    document.getElementById('jokeTypeSelect').value = jokeType;
    document.getElementById('currentType').textContent = typeMap[jokeType] || 'Any';
}

/**
 * Add current joke to favorites
 */
function toggleFavorite() {
    if (!currentJoke) return;
    
    const jokeString = formatJokeString(currentJoke);
    
    const isFavorite = favorites.some(fav => fav.text === jokeString);
    
    if (isFavorite) {
        favorites = favorites.filter(fav => fav.text !== jokeString);
        showToast('❤️ Removed from favorites');
    } else {
        favorites.push({
            text: jokeString,
            category: currentJoke.category,
            type: currentJoke.type,
            timestamp: new Date().toLocaleString()
        });
        showToast('❤️ Added to favorites!');
    }
    
    saveFavorites();
    updateFavorites();
    updateStats();
}

/**
 * Format joke to string
 */
function formatJokeString(joke) {
    if (joke.type === 'twopart') {
        return `${joke.setup} ${joke.delivery}`;
    } else {
        return joke.joke;
    }
}

/**
 * Share joke
 */
function shareJoke() {
    if (!currentJoke) return;
    
    const jokeText = formatJokeString(currentJoke);
    
    if (navigator.share) {
        navigator.share({
            title: '😂 Check out this joke!',
            text: jokeText
        }).catch(err => console.log('Share error:', err));
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(jokeText)
            .then(() => showToast('📤 Joke copied to clipboard!'))
            .catch(err => console.error('Copy error:', err));
    }
}

/**
 * Save favorites to localStorage
 */
function saveFavorites() {
    localStorage.setItem('jokesFavorites', JSON.stringify(favorites));
}

/**
 * Load favorites from localStorage
 */
function loadFavorites() {
    const saved = localStorage.getItem('jokesFavorites');
    favorites = saved ? JSON.parse(saved) : [];
}

/**
 * Update favorites display
 */
function updateFavorites() {
    const container = document.getElementById('favoritesContainer');
    
    if (favorites.length === 0) {
        container.innerHTML = '<p class="empty-state">No favorites yet! Add some jokes you love.</p>';
        return;
    }
    
    container.innerHTML = '';
    
    favorites.forEach((fav, index) => {
        const card = document.createElement('div');
        card.className = 'favorite-card';
        card.innerHTML = `
            <div class="favorite-content">${escapeHtml(fav.text)}</div>
            <div style="font-size: 0.85em; color: #999; margin-bottom: 10px;">
                📁 ${fav.category} | 🕐 ${fav.timestamp}
            </div>
            <div class="favorite-buttons">
                <button class="btn-copy" onclick="copyToClipboard('${index}')">📋 Copy</button>
                <button class="btn-remove" onclick="removeFavorite(${index})">🗑️ Remove</button>
            </div>
        `;
        container.appendChild(card);
    });
}

/**
 * Remove favorite
 */
function removeFavorite(index) {
    favorites.splice(index, 1);
    saveFavorites();
    updateFavorites();
    updateStats();
    showToast('❌ Removed from favorites');
}

/**
 * Copy favorite to clipboard
 */
function copyToClipboard(index) {
    const text = favorites[index].text;
    navigator.clipboard.writeText(text)
        .then(() => showToast('📋 Copied to clipboard!'))
        .catch(err => console.error('Copy error:', err));
}

/**
 * Update statistics
 */
function updateStats() {
    document.getElementById('totalJokes').textContent = totalJokesLoaded;
    document.getElementById('favoriteCount').textContent = favorites.length;
}

/**
 * Show toast notification
 */
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
