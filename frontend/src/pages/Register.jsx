import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register, loading, error } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLocalError(null);
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }
    const ok = await register(name, email, password);
    if (ok) navigate("/dashboard");
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="font-display text-3xl font-semibold text-plum-950 dark:text-ivory-100 mb-2">Create your account</h1>
      <p className="text-plum-800/70 dark:text-ivory-200/60 mb-8">Start cataloguing your wardrobe.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500"
          />
        </div>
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

        {(localError || error) && <p className="text-sm text-rust-500">{localError || error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-lg bg-plum-600 hover:bg-plum-700 disabled:opacity-50 text-ivory-50 font-semibold transition-colors"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-plum-800/70 dark:text-ivory-200/60 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="text-plum-600 dark:text-brass-300 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
