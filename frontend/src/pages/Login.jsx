import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-plum-950 dark:text-ivory-100 mb-2">Welcome back</h1>
      <p className="text-plum-800/70 dark:text-ivory-200/60 mb-8">Log in to your wardrobe.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>

        {error && <p className="text-sm text-rust-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-plum-600 hover:bg-plum-700 disabled:opacity-50 text-ivory-50 font-semibold transition-colors"
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="text-sm text-plum-800/70 dark:text-ivory-200/60 mt-6">
        No account yet?{" "}
        <Link to="/register" className="text-plum-600 dark:text-brass-300 font-semibold hover:underline">
          Register
        </Link>
      </p>
    </div>
  );
}
