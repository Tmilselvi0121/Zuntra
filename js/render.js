// ============================================
// RENDER ENGINE - Display products & cart
// ============================================

// Render products grid
function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (!products || products.length === 0) {
        grid.innerHTML = '<div class="empty-state"><span style="font-size: 3rem;">🔍</span><h3>No products found</h3><p>Try adjusting your filters</p></div>';
        return;
    }
    
    const wishlist = loadFromStorage('zuntra_wishlist', []);
    
    grid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="wishlist-icon ${wishlist.includes(product.id) ? 'active' : ''}" data-id="${product.id}">
                ${wishlist.includes(product.id) ? '❤️' : '🤍'}
            </div>
            <div class="product-img">
                <img src="${product.image}" alt="${escapeHtml(product.title)}" loading="lazy" onerror="this.src='https://placehold.co/300x200?text=Product'">
            </div>
            <div class="product-info">
                <div class="product-category">${escapeHtml(product.category)}</div>
                <div class="product-title">${escapeHtml(product.title)}</div>
                <div class="product-rating">
                    ${renderStars(product.rating)}
                    <span style="font-size:0.7rem;">(${product.rating})</span>
                </div>
                <div class="product-price">$${formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="add-to-cart" data-id="${product.id}">🛒 Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Attach wishlist event listeners
    document.querySelectorAll('.wishlist-icon').forEach(el => {
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(el.dataset.id);
            window.toggleWishlist && window.toggleWishlist(id);
        });
    });
    
    // Attach cart event listeners
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === id);
            window.addToCart && window.addToCart(product);
        });
    });
}

// Render cart sidebar
function renderCart() {
    const cart = loadFromStorage('zuntra_cart', []);
    const cartItemsDiv = document.getElementById('cartItems');
    const cartCountSpan = document.getElementById('cartCount');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartCountSpan) cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartTotalSpan) cartTotalSpan.textContent = formatPrice(total);
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">Cart is empty</p>';
        return;
    }
    
    cartItemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" class="cart-item-img" alt="">
            <div class="cart-item-details">
                <div class="cart-item-title">${escapeHtml(item.title)}</div>
                <div class="cart-item-price">$${formatPrice(item.price)} x ${item.quantity}</div>
            </div>
            <div class="cart-item-remove" data-id="${item.id}">🗑️</div>
        </div>
    `).join('');
    
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            removeFromCart(id);
        });
    });
}

// Render wishlist sidebar
function renderWishlist() {
    const wishlist = loadFromStorage('zuntra_wishlist', []);
    const allProducts = window.allProducts || [];
    const wishlistProducts = allProducts.filter(p => wishlist.includes(p.id));
    const wishlistItemsDiv = document.getElementById('wishlistItems');
    const wishlistCountSpan = document.getElementById('wishlistCount');
    
    if (wishlistCountSpan) wishlistCountSpan.textContent = wishlist.length;
    
    if (wishlistProducts.length === 0) {
        wishlistItemsDiv.innerHTML = '<p style="text-align:center; color:var(--text-secondary);">Wishlist is empty</p>';
        return;
    }
    
    wishlistItemsDiv.innerHTML = wishlistProducts.map(product => `
        <div class="cart-item">
            <img src="${product.image}" class="cart-item-img" alt="">
            <div class="cart-item-details">
                <div class="cart-item-title">${escapeHtml(product.title)}</div>
                <div class="cart-item-price">$${formatPrice(product.price)}</div>
            </div>
            <div class="cart-item-remove" data-id="${product.id}">❤️ Remove</div>
        </div>
    `).join('');
    
    document.querySelectorAll('#wishlistItems .cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            removeFromWishlist(id);
        });
    });
}