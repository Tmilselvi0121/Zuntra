// ============================================
// FILTERS ENGINE - Search, Sort, Category, Price, Rating
// ============================================

let currentFilters = {
    category: 'all',
    search: '',
    sort: 'default',
    maxPrice: 1000,
    minRating: 0
};

// Apply all filters to products
function applyFilters(products) {
    let filtered = [...products];
    
    // Category filter
    if (currentFilters.category !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilters.category);
    }
    
    // Search filter
    if (currentFilters.search) {
        const term = currentFilters.search.toLowerCase();
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(term) || 
            p.category.toLowerCase().includes(term)
        );
    }
    
    // Price filter
    filtered = filtered.filter(p => p.price <= currentFilters.maxPrice);
    
    // Rating filter
    if (currentFilters.minRating > 0) {
        filtered = filtered.filter(p => p.rating >= currentFilters.minRating);
    }
    
    // Sorting
    switch (currentFilters.sort) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        default:
            filtered.sort((a, b) => a.id - b.id);
    }
    
    return filtered;
}

// Update UI and re-render
function updateFiltersAndRender() {
    if (!window.allProducts) return;
    const filtered = applyFilters(window.allProducts);
    renderProducts(filtered);
    updateActiveNav(currentFilters.category);
    document.getElementById('maxPriceLabel').innerHTML = `$${currentFilters.maxPrice}+`;
}

// Update active navigation highlight
function updateActiveNav(category) {
    document.querySelectorAll('.nav-item').forEach(item => {
        const navCat = item.dataset.nav;
        if ((navCat === 'all' && category === 'all') || navCat === category) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Set category filter
function setCategoryFilter(category) {
    currentFilters.category = category;
    updateFiltersAndRender();
}

// Set search filter
function setSearchFilter(term) {
    currentFilters.search = term;
    updateFiltersAndRender();
}

// Set sort filter
function setSortFilter(sortType) {
    currentFilters.sort = sortType;
    updateFiltersAndRender();
}

// Set price filter
function setPriceFilter(maxPrice) {
    currentFilters.maxPrice = maxPrice;
    updateFiltersAndRender();
}

// Set rating filter
function setRatingFilter(minRating) {
    currentFilters.minRating = parseFloat(minRating);
    updateFiltersAndRender();
}