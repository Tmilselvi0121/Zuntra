// ============================================
// MAIN APPLICATION - Initialization & State Management
// ============================================

// Global state
window.allProducts = [];
window.currentTheme = loadFromStorage('zuntra_theme', 'light');

// Cart Functions
function addToCart(product) {
    const cart = loadFromStorage('zuntra_cart', []);
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveToStorage('zuntra_cart', cart);
    renderCart();
    showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
    let cart = loadFromStorage('zuntra_cart', []);
    cart = cart.filter(item => item.id !== productId);
    saveToStorage('zuntra_cart', cart);
    renderCart();
    showToast('Item removed from cart');
}

// Wishlist Functions
function toggleWishlist(productId) {
    let wishlist = loadFromStorage('zuntra_wishlist', []);
    const product = window.allProducts.find(p => p.id === productId);
    
    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
        showToast(`${product?.title || 'Item'} removed from wishlist`);
    } else {
        wishlist.push(productId);
        showToast(`${product?.title || 'Item'} added to wishlist ❤️`);
    }
    
    saveToStorage('zuntra_wishlist', wishlist);
    renderWishlist();
    updateFiltersAndRender(); // Re-render to update heart icons
}

function removeFromWishlist(productId) {
    let wishlist = loadFromStorage('zuntra_wishlist', []);
    wishlist = wishlist.filter(id => id !== productId);
    saveToStorage('zuntra_wishlist', wishlist);
    renderWishlist();
    updateFiltersAndRender();
}

// Theme Functions
function initTheme() {
    if (window.currentTheme === 'dark') {
        document.body.classList.add('dark');
        document.getElementById('themeToggle').innerHTML = '☀️ Light Mode';
    } else {
        document.body.classList.remove('dark');
        document.getElementById('themeToggle').innerHTML = '🌙 Dark Mode';
    }
}

function toggleTheme() {
    if (document.body.classList.contains('dark')) {
        document.body.classList.remove('dark');
        saveToStorage('zuntra_theme', 'light');
        document.getElementById('themeToggle').innerHTML = '🌙 Dark Mode';
    } else {
        document.body.classList.add('dark');
        saveToStorage('zuntra_theme', 'dark');
        document.getElementById('themeToggle').innerHTML = '☀️ Light Mode';
    }
}

// Sidebar Toggles
function initSidebars() {
    const cartBtn = document.getElementById('cartBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');
    const closeCart = document.getElementById('closeCartBtn');
    const closeWishlist = document.getElementById('closeWishlistBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    cartBtn?.addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.add('open');
    });
    
    wishlistBtn?.addEventListener('click', () => {
        renderWishlist();
        document.getElementById('wishlistSidebar').classList.add('open');
    });
    
    closeCart?.addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('open');
    });
    
    closeWishlist?.addEventListener('click', () => {
        document.getElementById('wishlistSidebar').classList.remove('open');
    });
    
    checkoutBtn?.addEventListener('click', () => {
        alert('🎉 Order placed successfully! Thank you for shopping at ZuntraMart.');
        saveToStorage('zuntra_cart', []);
        renderCart();
        document.getElementById('cartSidebar').classList.remove('open');
    });
}

// Initialize all event listeners
function initEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.nav;
            setCategoryFilter(category);
        });
    });
    
    // Search
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        setSearchFilter(e.target.value);
    });
    
    // Sort
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
        setSortFilter(e.target.value);
    });
    
    // Price range
    const priceRange = document.getElementById('priceRange');
    priceRange?.addEventListener('input', (e) => {
        setPriceFilter(parseInt(e.target.value));
    });
    
    // Rating filter
    document.getElementById('ratingFilter')?.addEventListener('change', (e) => {
        setRatingFilter(e.target.value);
    });
    
    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
    
    // Close sidebars on overlay click (click outside)
    document.addEventListener('click', (e) => {
        const cartSidebar = document.getElementById('cartSidebar');
        const wishlistSidebar = document.getElementById('wishlistSidebar');
        if (!cartSidebar?.contains(e.target) && !document.getElementById('cartBtn')?.contains(e.target)) {
            cartSidebar?.classList.remove('open');
        }
        if (!wishlistSidebar?.contains(e.target) && !document.getElementById('wishlistBtn')?.contains(e.target)) {
            wishlistSidebar?.classList.remove('open');
        }
    });
}

// Application Bootstrap
async function initApp() {
    initTheme();
    initSidebars();
    initEventListeners();
    
    // Expose global functions
    window.addToCart = addToCart;
    window.toggleWishlist = toggleWishlist;
    window.allProducts = await fetchAllProducts();
    
    // Initial render
    updateFiltersAndRender();
    renderCart();
    renderWishlist();
}

// Start the application
initApp();