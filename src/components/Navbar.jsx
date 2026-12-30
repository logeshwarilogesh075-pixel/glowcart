
function Navbar({ onCartClick, cartCount, onLoginClick, onHomeClick }) {
  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <button
          onClick={onHomeClick}
          className="text-3xl font-bold text-pink-600"
        >
          GlowCart
        </button>

        <div className="flex items-center gap-4 md:gap-8 text-gray-700 font-medium">

          <button
            onClick={onHomeClick}
            className="hover:text-pink-600 transition"
          >
            Home
          </button>

          <a
            href="#products"
            className="hover:text-pink-600 transition"
          >
            Products
          </a>

          <button
            onClick={onCartClick}
            className="hover:text-pink-600 transition"
          >
            🛒 Cart ({cartCount})
          </button>

          <button
            onClick={onLoginClick}
            className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg transition"
          >
            Login
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;



