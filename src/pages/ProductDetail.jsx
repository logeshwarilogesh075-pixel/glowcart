
function ProductDetail({ product, onAddToCart, onBack }) {
  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">
          Product not found!
        </h2>
        <button
          onClick={onBack}
          className="mt-5 bg-pink-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-pink-50 px-6 md:px-16 py-12">
      <button
        onClick={onBack}
        className="text-pink-600 font-semibold mb-8"
      >
        ← Back to Products
      </button>

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg p-6 md:p-10 grid md:grid-cols-2 gap-10">

        <div className="bg-pink-50 rounded-2xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-96 object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-pink-600 font-semibold">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800 mt-3">
            {product.name}
          </h1>

          <p className="text-yellow-500 mt-4">
            {product.rating}
          </p>

          <p className="text-3xl font-bold text-pink-600 mt-5">
            {product.price}
          </p>

          <p className="text-gray-600 mt-5 leading-7">
            Discover quality and style with this amazing product
            from GlowCart. Add it to your collection today!
          </p>

          <div className="space-y-3 mt-6 text-gray-700">
            <p>✓ Quality Product</p>
            <p>✓ Great Value</p>
            <p>✓ Customer Favourite</p>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl font-bold mt-8"
          >
            🛒 Add to Cart
          </button>
        </div>

      </div>
    </section>
  );
}

export default ProductDetail;
