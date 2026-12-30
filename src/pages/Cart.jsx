
function Cart({
  cart,
  totalPrice,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
  onContinueShopping,
}) {
  return (
    <section className="min-h-screen bg-pink-50 px-6 md:px-16 py-12">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Shopping Cart 🛒
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center">
            <div className="text-6xl mb-4">🛍️</div>
            <h2 className="text-xl font-bold">
              Your cart is empty!
            </h2>
            <button
              onClick={onContinueShopping}
              className="bg-pink-600 text-white px-7 py-3 rounded-xl mt-6"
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
                  className="bg-white rounded-2xl p-5 shadow-sm flex flex-col md:flex-row items-center gap-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1 text-center md:text-left">
                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>
                    <p className="text-pink-600 font-bold mt-2">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => onDecrease(item.id)}
                      className="bg-pink-100 text-pink-700 w-9 h-9 rounded-full font-bold"
                    >
                      -
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => onIncrease(item.id)}
                      className="bg-pink-100 text-pink-700 w-9 h-9 rounded-full font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-center">
                    <p className="font-bold">
                      ₹{(
                        item.amount * item.quantity
                      ).toLocaleString("en-IN")}
                    </p>

                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-red-500 text-sm mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl p-6 mt-6">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">
                  Total Amount
                </span>

                <span className="text-2xl font-bold text-pink-600">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-4 rounded-xl mt-6 font-bold"
              >
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Cart;
