
import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Wireless Headphones', price: 1499, category: 'Electronics', emoji: '🎧', tag: 'Bestseller' },
  { id: 2, name: 'Smart Watch', price: 2199, category: 'Electronics', emoji: '⌚', tag: 'Popular' },
  { id: 3, name: 'Casual Sneakers', price: 1799, category: 'Fashion', emoji: '👟', tag: 'Trending' },
  { id: 4, name: 'Travel Backpack', price: 999, category: 'Fashion', emoji: '🎒', tag: 'New' },
  { id: 5, name: 'Skincare Kit', price: 799, category: 'Beauty', emoji: '🧴', tag: 'Popular' },
  { id: 6, name: 'Coffee Mug', price: 399, category: 'Home', emoji: '☕', tag: 'New' },
  { id: 7, name: 'Desk Lamp', price: 899, category: 'Home', emoji: '💡', tag: 'Trending' },
  { id: 8, name: 'Sunglasses', price: 699, category: 'Fashion', emoji: '🕶️', tag: 'Bestseller' },
]

const categories = ['All', 'Electronics', 'Fashion', 'Beauty', 'Home']

function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product])
  }

  // Remove product from cart
  const removeFromCart = (indexToRemove) => {
    setCart((previousCart) =>
      previousCart.filter((_, index) => index !== indexToRemove)
    )
  }

  // Calculate cart total
  const totalAmount = cart.reduce(
    (total, item) => total + item.price,
    0
  )

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category === category

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesCategory && matchesSearch
  })

  return (
    <div className="app">

      {/* NAVIGATION BAR */}
      <header className="navbar">

        <a className="brand" href="#home">
          Glow<span>Cart.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
        </nav>

        <div className="nav-actions">
          <button
            className="cart-icon"
            onClick={() => setShowCart((previous) => !previous)}
            aria-label="Open shopping cart"
          >
            🛒
            <span className="cart-count">{cart.length}</span>
          </button>
        </div>

      </header>

      {/* SHOPPING CART PANEL */}
      {showCart && (
        <div className="cart-panel">

          <div className="cart-header">
            <h2>🛒 Your Shopping Cart</h2>

            <button onClick={() => setShowCart(false)}>
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  className="cart-item"
                  key={`${item.id}-${index}`}
                >

                  <span>{item.emoji}</span>

                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>

                </div>
              ))}

              <div className="cart-total">
                <strong>Total Amount:</strong>

                <strong>
                  ₹{totalAmount.toLocaleString('en-IN')}
                </strong>
              </div>

              <button
                className="continue-shopping"
                onClick={() => setShowCart(false)}
              >
                Continue Shopping
              </button>
            </>
          )}

        </div>
      )}

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">

          <div className="hero-content">

            <p className="eyebrow">
              YOUR STYLE, YOUR CHOICE
            </p>

            <h1>
              Discover Your
              <br />
              <span>Perfect Style.</span>
            </h1>

            <p className="hero-description">
              Find everything you love in one place.
              Shop the latest trends at amazing prices.
            </p>

            <a href="#products" className="shop-btn">
              Shop Now →
            </a>

          </div>

          <div className="hero-art">

            <div className="hero-circle">
              <span>🛍️</span>
            </div>

            <div className="floating-card">
              ✨ Special Deals
            </div>

          </div>

        </section>

        {/* CATEGORIES */}
        <section className="categories" id="categories">

          <div className="section-heading">
            <div>
              <p className="eyebrow">EXPLORE MORE</p>
              <h2>Shop by Category</h2>
            </div>
          </div>

          <div className="category-list">

            {[
              ['Electronics', '🎧'],
              ['Fashion', '👗'],
              ['Beauty', '💄'],
              ['Home', '🏡'],
            ].map(([name, emoji]) => (

              <button
                key={name}
                className="category-card"
                onClick={() => {
                  setCategory(name)
                  document.getElementById('products').scrollIntoView({
                    behavior: 'smooth'
                  })
                }}
              >
                <span>{emoji}</span>
                <strong>{name}</strong>
              </button>

            ))}

          </div>

        </section>

        {/* PRODUCTS */}
        <section className="products-section" id="products">

          <div className="section-heading">

            <div>
              <p className="eyebrow">OUR COLLECTION</p>
              <h2>Featured Products</h2>
            </div>

            <input
              className="search-box"
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          {/* CATEGORY FILTERS */}
          <div className="filters">

            {categories.map((item) => (

              <button
                key={item}
                className={
                  category === item ? 'filter active' : 'filter'
                }
                onClick={() => setCategory(item)}
              >
                {item}
              </button>

            ))}

          </div>

          {/* PRODUCT CARDS */}
          <div className="product-grid">

            {filteredProducts.map((product) => (

              <div className="product-card" key={product.id}>

                <div className="product-image">

                  <span className="product-tag">
                    {product.tag}
                  </span>

                  <span className="product-emoji">
                    {product.emoji}
                  </span>

                </div>

                <div className="product-info">

                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <div className="product-bottom">

                    <strong>
                      ₹{product.price.toLocaleString('en-IN')}
                    </strong>

                    <button onClick={() => addToCart(product)}>
                      + Add
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {filteredProducts.length === 0 && (
            <p className="empty-message">
              No products found. Try another search.
            </p>
          )}

        </section>

        {/* OFFER SECTION */}
        <section className="offer">

          <div>
            <p className="eyebrow">LIMITED TIME OFFER</p>

            <h2>
              Shopping made more exciting!
            </h2>

            <p>
              Explore our collection and discover something special.
            </p>
          </div>

          <a href="#products" className="shop-btn">
            Explore Now →
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer>

        <a className="brand" href="#home">
          Glow<span>Cart.</span>
        </a>

        <p>© 2026 GlowCart. All rights reserved.</p>

        <p>Made for your everyday shopping ✨</p>

      </footer>

    </div>
  )
}

export default App

