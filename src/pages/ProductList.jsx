
import ProductCard from "../components/ProductCard";

function ProductList({ products, onAddToCart }) {
  return (
    <section className="min-h-screen bg-gray-50 px-6 md:px-12 lg:px-20 py-16">
      <div className="text-center mb-12">
        <p className="text-pink-600 font-semibold tracking-widest">
          EXPLORE GLOWCART
        </p>

        <h1 className="text-4xl font-bold mt-3 text-gray-800">
          All Products
        </h1>

        <p className="text-gray-500 mt-3">
          Discover something special for yourself.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
    </section>
  );
}

export default ProductList;
