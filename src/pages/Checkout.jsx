
function Checkout({ cart, totalPrice, onBack, onPlaceOrder }) {
  return (
    <section className="min-h-screen bg-pink-50 px-6 md:px-16 py-12">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Checkout 🛍️
        </h1>

        <h2 className="text-xl font-bold mb-5">
          Order Summary
        </h2>

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-4 gap-4"
          >
            <span>
              {item.name} × {item.quantity}
            </span>

            <span className="font-semibold">
              ₹{(
                item.amount * item.quantity
              ).toLocaleString("en-IN")}
            </span>
          </div>
        ))}

        <div className="flex justify-between text-xl font-bold mt-6">
          <span>Total</span>
          <span className="text-pink-600">
            ₹{totalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <button
          onClick={onPlaceOrder}
          disabled={cart.length === 0}
          className="w-full bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white py-4 rounded-xl mt-8 font-bold"
        >
          Place Order
        </button>

        <button
          onClick={onBack}
          className="w-full text-pink-600 font-semibold mt-5"
        >
          ← Back to Cart
        </button>

      </div>
    </section>
  );
}

export default Checkout;
