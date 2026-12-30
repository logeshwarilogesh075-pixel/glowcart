
import { useState } from "react";

function Checkout({ cart, totalPrice, onBack }) {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-lg w-full">
          <div className="text-7xl mb-5">🎉</div>

          <h2 className="text-3xl font-bold text-pink-600">
            Order Placed!
          </h2>

          <p className="text-gray-600 mt-4">
            Thank you, {customer.name}! Your order has been placed successfully.
          </p>

          <p className="font-bold text-xl mt-5">
            Total: ₹{totalPrice.toLocaleString("en-IN")}
          </p>

          <button
            onClick={onBack}
            className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-xl mt-7 font-semibold"
          >
            Back to Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        <button
          onClick={onBack}
          className="text-pink-600 font-semibold mb-6"
        >
          ← Back to Cart
        </button>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CUSTOMER DETAILS */}
          <div className="lg:col-span-2 bg-white p-7 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-6">
              Delivery Information
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={customer.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  pattern="[0-9]{10}"
                  required
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Delivery Address
                </label>
                <textarea
                  name="address"
                  value={customer.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                  required
                  rows="3"
                  className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-medium mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                  />
                </div>

                <div>
                  <label className="block font-medium mb-2">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    name="pincode"
                    value={customer.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    pattern="[0-9]{6}"
                    required
                    className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:border-pink-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold transition"
              >
                Place Order →
              </button>

            </form>
          </div>

          {/* ORDER SUMMARY */}
          <div className="bg-white p-7 rounded-2xl shadow-sm h-fit">
            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            {cart.map((item) => (
              <div
                key={item.name}
                className="flex justify-between gap-3 py-3 border-b"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-gray-500 text-sm">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold whitespace-nowrap">
                  ₹{(item.amount * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}

            <div className="flex justify-between mt-6 text-lg font-bold">
              <span>Total</span>
              <span className="text-pink-600">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Checkout;
