
import { useState } from "react";

import Layout from "./components/Layout";
import Checkout from "./components/Checkout";
import Login from "./components/Login";
import Home from "./pages/Home";

const products = [
  {
    id: 1,
    name: "Elegant Handbag",
    category: "Fashion",
    price: "₹1,299",
    oldPrice: "₹1,799",
    amount: 1299,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    tag: "Best Seller",
    rating: "★★★★★",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    category: "Electronics",
    price: "₹1,999",
    oldPrice: "₹2,499",
    amount: 1999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    tag: "Trending",
    rating: "★★★★★",
  },
  {
    id: 3,
    name: "Beauty Skincare Set",
    category: "Beauty",
    price: "₹899",
    oldPrice: "₹1,199",
    amount: 899,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    tag: "Popular",
    rating: "★★★★★",
  },
  {
    id: 4,
    name: "Home Decor Vase",
    category: "Home & Living",
    price: "₹699",
    oldPrice: "₹999",
    amount: 699,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600",
    tag: "New",
    rating: "★★★★★",
  },
  {
    id: 5,
    name: "Stylish Sneakers",
    category: "Fashion",
    price: "₹1,499",
    oldPrice: "₹1,999",
    amount: 1499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    tag: "Hot Deal",
    rating: "★★★★★",
  },
  {
    id: 6,
    name: "Luxury Perfume",
    category: "Beauty",
    price: "₹1,099",
    oldPrice: "₹1,499",
    amount: 1099,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600",
    tag: "New Arrival",
    rating: "★★★★★",
  },
];

function App() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    setMessage(`${product.name} added to cart!`);

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE PRODUCT
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (total, item) => total + item.amount * item.quantity,
    0
  );

  // GO HOME
  const goHome = () => {
    setShowCart(false);
    setShowCheckout(false);
    setShowLogin(false);
  };

  return (
    <Layout
      onCartClick={() => {
        setShowCart(true);
        setShowCheckout(false);
        setShowLogin(false);
      }}
      cartCount={cartCount}
      onLoginClick={() => {
        setShowLogin(true);
        setShowCart(false);
        setShowCheckout(false);
      }}
      onHomeClick={goHome}
    >
      {showLogin ? (
        <Login onBack={goHome} />
      ) : showCheckout ? (
        <Checkout
          cart={cart}
          totalPrice={totalPrice}
          onBack={() => {
            setShowCheckout(false);
            setShowCart(true);
          }}
        />
      ) : showCart ? (
        // SHOPPING CART
        <section className="w-full px-6 md:px-12 lg:px-20 py-12 bg-pink-50 min-h-screen">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                My Shopping Cart 🛒
              </h2>

              <button
                onClick={goHome}
                className="text-pink-600 font-semibold hover:text-pink-800"
              >
                ✕ Close
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                <div className="text-6xl mb-4">🛍️</div>

                <h3 className="text-xl font-bold text-gray-800">
                  Your cart is empty!
                </h3>

                <p className="text-gray-500 mt-2">
                  Add some products to start shopping.
                </p>

                <button
                  onClick={goHome}
                  className="bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-xl mt-6 font-semibold"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row items-center gap-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-28 h-28 object-cover rounded-xl"
                      />

                      <div className="flex-1 text-center md:text-left">
                        <h3 className="font-bold text-lg text-gray-800">
                          {item.name}
                        </h3>

                        <p className="text-pink-600 font-bold mt-2">
                          ₹{item.amount.toLocaleString("en-IN")}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-9 h-9 rounded-full bg-pink-100 text-pink-700 font-bold text-xl hover:bg-pink-200"
                        >
                          -
                        </button>

                        <span className="font-bold text-lg">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="w-9 h-9 rounded-full bg-pink-100 text-pink-700 font-bold text-xl hover:bg-pink-200"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-center md:text-right">
                        <p className="font-bold text-gray-800">
                          ₹{(
                            item.amount * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 text-sm font-semibold mt-2 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-700">
                      Total Amount
                    </span>

                    <span className="text-2xl font-bold text-pink-600">
                      ₹{totalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setShowCart(false);
                      setShowCheckout(true);
                    }}
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl mt-6 font-bold transition"
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      ) : (
        // HOME PAGE
        <Home
          products={products}
          onAddToCart={addToCart}
          message={message}
        />
      )}
    </Layout>
  );
}

export default App;










