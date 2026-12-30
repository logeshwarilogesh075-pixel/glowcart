
function ProductCard({ image, name, price, tag, rating, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
      <div className="relative h-64 overflow-hidden bg-pink-50">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        <span className="absolute top-4 left-4 bg-pink-600 text-white text-xs font-bold px-4 py-2 rounded-full">
          {tag}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-800">
          {name}
        </h3>

        <p className="text-yellow-500 mt-2">{rating}</p>

        <p className="font-bold text-xl text-pink-600 mt-3">
          {price}
        </p>

        <button
          onClick={onAddToCart}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl mt-5 font-semibold transition-colors"
        >
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

