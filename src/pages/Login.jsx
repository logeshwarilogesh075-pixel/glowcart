
import { useState } from "react";

function Login({ onBack, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    if (onLogin) {
      onLogin();
    } else {
      alert("Login successful! (Frontend demo)");
    }
  };

  return (
    <section className="min-h-screen bg-pink-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-center mt-3">
          Login to your GlowCart account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">

          <label className="block font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 mb-5 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <label className="block font-semibold text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded-xl font-bold mt-7"
          >
            Login
          </button>

        </form>

        <button
          onClick={onBack}
          className="w-full text-pink-600 font-semibold mt-5"
        >
          ← Back to Home
        </button>

        <p className="text-xs text-gray-400 text-center mt-5">
          Frontend demonstration only. No real authentication.
        </p>

      </div>
    </section>
  );
}

export default Login;
