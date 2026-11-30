import { useState, useEffect } from 'react';
import productsData from './data/products';
import ProductCard from './components/ProductCard';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [cartMessage, setCartMessage] = useState('');

  // Lab 4 Required States
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // 1. Debounce Effect (300ms delay with cleanup)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  // 2. Derived Filtered & Sorted List (without mutating original productsData)
  const filteredProducts = productsData.filter((product) => {
    const productTitle = (product.title || product.name || '').toLowerCase();
    const matchesKeyword = productTitle.includes(debouncedSearch.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    return matchesKeyword && matchesCategory;
  });

  // Make a shallow copy before sorting so productsData is never mutated
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === 'asc') return a.price - b.price;
    if (sortOrder === 'desc') return b.price - a.price;
    return 0;
  });

  // 3. Document Title Effect
  useEffect(() => {
    document.title = `CvSU Mini Store (${sortedProducts.length} results)`;
  }, [sortedProducts.length]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });

    const title = product.title || product.name || 'Item';
    setCartMessage(`Added "${title}" to cart!`);
    setTimeout(() => setCartMessage(''), 2500);
  };

  const handleClearFilters = () => {
    setSearchText('');
    setDebouncedSearch('');
    setCategory('All');
    setSortOrder('default');
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-wrapper">
      <header className="navbar">
        <div className="navbar-container">
          <div className="brand">
            <span className="brand-dot"></span>
            <h1>CvSU MINI STORE</h1>
          </div>

          <div className="cart-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>Cart</span>
            <span className="cart-count">{totalItems}</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-banner">
          <div className="hero-text">
            <span className="hero-tag">CAMPUS ESSENTIALS</span>
            <h2>Curated Gear for Modern Students</h2>
            <p>Browse electronics, books, school supplies, and everyday accessories.</p>
          </div>
        </section>

        {cartMessage && (
          <div className="cart-toast" role="status">
            {cartMessage}
          </div>
        )}

        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
          category={category}
          onCategoryChange={setCategory}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          onClearFilters={handleClearFilters}
        />

        <div className="results-summary">
          Showing <strong>{sortedProducts.length}</strong> of <strong>{productsData.length}</strong> products
        </div>

        {sortedProducts.length > 0 ? (
          <section className="products-grid">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </section>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>No products found. Try a different keyword or category.</p>
            <button
              type="button"
              className="clear-btn"
              onClick={handleClearFilters}
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
