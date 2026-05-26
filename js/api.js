// ============================================
// API HANDLER - Fetch products from FakeStore API
// ============================================

const API_BASE_URL = 'https://fakestoreapi.com';

// Fetch all products
async function fetchAllProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const products = await response.json();
        
        // Enrich products with rating field
        return products.map(product => ({
            ...product,
            rating: product.rating?.rate || (Math.random() * 2 + 3).toFixed(1)
        }));
    } catch (error) {
        console.error('API Error:', error);
        showToast('Failed to load products. Using demo data.', 'error');
        return getDemoProducts();
    }
}

// Fetch single product
async function fetchProductById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Product fetch error:', error);
        return null;
    }
}

// Demo fallback products (beautiful curated dataset)
function getDemoProducts() {
    return [
        { id: 1, title: "Premium Wireless Headphones", price: 299.99, category: "electronics", image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_.jpg", rating: 4.8, description: "High-quality noise cancelling headphones" },
        { id: 2, title: "Smart Watch Ultra", price: 399.99, category: "electronics", image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_.jpg", rating: 4.6, description: "Fitness tracking and notifications" },
        { id: 3, title: "Designer Leather Jacket", price: 189.99, category: "men's clothing", image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg", rating: 4.5, description: "Premium genuine leather" },
        { id: 4, title: "Elegant Diamond Ring", price: 499.99, category: "jewelery", image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_.jpg", rating: 4.9, description: "18K gold with diamond" },
        { id: 5, title: "Women's Summer Dress", price: 79.99, category: "women's clothing", image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg", rating: 4.3, description: "Floral pattern, breathable fabric" }
    ];
}