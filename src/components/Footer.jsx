function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">
        <h2 className="text-2xl font-bold text-pink-400">
          GlowCart
        </h2>

        <p className="text-gray-300 mt-3">
          Discover products you'll love, all in one place.
        </p>

        <div className="flex justify-center gap-6 mt-5 text-sm text-gray-300">
          <a href="/" className="hover:text-pink-400">Home</a>
          <a href="/products" className="hover:text-pink-400">Products</a>
          <a href="/cart" className="hover:text-pink-400">Cart</a>
        </div>

        <p className="text-gray-500 text-sm mt-7">
          © 2026 GlowCart. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
