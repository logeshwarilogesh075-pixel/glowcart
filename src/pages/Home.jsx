
import ProductCard from "../components/ProductCard";

function Home({ products, onAddToCart, message }) {
  return (
    <div className="w-full min-h-screen bg-white">

      {message && (
        <div className="bg-green-100 text-green-700 text-center py-3 font-semibold">
          ✓ {message}
        </div>
      )}

      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-r from-pink-100 via-pink-50 to-purple-100">
        <div className="px-6 md:px-12 lg:px-20 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <span className="inline-block bg-white text-pink-600 px-4 py-2 rounded-full text-sm font-semibold">
              ✨ Your Shopping Destination
            </span>

            <h1 className="text-4xl md:text-6xl font-bold mt-7 leading-tight">
              Find Your Style.
              <span className="text-pink-600">
                {" "}Love Every Moment.
              </span>
            </h1>

            <p className="text-gray-600 text-lg mt-5 leading-8">
              Explore fashion, beauty, electronics and more.
              Discover products you'll love at amazing prices.
            </p>

            <a href="#products" className="inline-block bg-pink-600 text-white px-9 py-4 rounded-xl mt-8 font-semibold">
              Explore Collection →
            </a>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <div className="bg-white/70 rounded-3xl p-10 md:p-16 shadow-xl text-center">
              <div className="text-8xl">🛍️</div>
              <p className="text-pink-700 font-bold text-xl mt-5">
                Shop. Smile. Repeat.
              </p>
              <p className="text-gray-500 mt-2">
                Everything you love in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="px-6 md:px-12 lg:px-20 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            ["🚚", "Free Delivery", "On selected orders"],
            ["🔒", "Secure Shopping", "Safe shopping experience"],
            ["💖", "Quality Products", "Products you'll love"]
          ].map(([emoji, title, description]) => (
            <div key={title} className="p-6 rounded-xl bg-gray-50">
              <div className="text-3xl">{emoji}</div>
              <h3 className="font-bold mt-3">{title}</h3>
              <p className="text-gray-500 text-sm mt-1">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="w-full bg-gray-50 py-16">
        <div className="px-6 md:px-12 lg:px-20">
          <div className="text-center mb-12">
            <p className="text-pink-600 font-semibold tracking-widest">
              HANDPICKED FOR YOU
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Trending Products
            </h2>
            <p className="text-gray-500 mt-3">
              Discover our most loved products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
                tag={product.tag}
                rating={product.rating}
                onAddToCart={() => onAddToCart(product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section className="px-6 md:px-12 lg:px-20 py-16">
        <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl p-10 md:p-16 text-white text-center">
          <p className="font-semibold tracking-widest text-pink-100">
            SPECIAL OFFER
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            A Little More Shopping, A Lot More Smiles!
          </h2>
          <p className="mt-4 text-pink-100">
            Discover amazing finds across all your favourite categories.
          </p>
          <a href="#products" className="inline-block bg-white text-pink-700 px-8 py-3 rounded-xl font-bold mt-7">
            Shop Now
          </a>
        </div>
      </section>

    </div>
  );
}

export default Home;


