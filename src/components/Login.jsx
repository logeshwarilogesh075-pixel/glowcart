
import { useState } from "react";

function Login({ onBack }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (email && password) {
      setMessage("Login successful! Welcome to GlowCart.");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-purple-100 flex items-center justify-center px-6 py-12">

      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 md:p-10">

        {/* LOGO */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-pink-600">
            GlowCart
          </h1>

          <p className="text-gray-500 mt-3">
            Welcome back! Sign in to continue shopping.
          </p>
        </div>

        {/* SUCCESS MESSAGE */}
        {message && (
          <div className="bg-green-100 text-green-700 p-3 rounded-xl text-center mb-5">
            {message}
          </div>
        )}

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 pr-16 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-pink-600 font-semibold text-sm"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-pink-600" />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setMessage("Password recovery is coming soon!")}
              className="text-pink-600 font-semibold"
            >
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-bold shadow-md transition"
          >
            Login →
          </button>

        </form>

        <div className="text-center mt-7">
          <p className="text-gray-500 text-sm">
            Don't have an account?
            <button
              type="button"
              onClick={() => setMessage("Registration page is coming soon!")}
              className="text-pink-600 font-bold ml-1"
            >
              Sign Up
            </button>
          </p>
        </div>

        <button
          onClick={onBack}
          className="w-full text-gray-500 hover:text-pink-600 font-semibold mt-7"
        >
          ← Back to Home
        </button>

      </div>
    </section>
  );
}

export default Login;
