import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun, Shirt, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-plum-800/10 dark:border-ivory-100/10 bg-ivory-50/90 dark:bg-plum-950/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-plum-700 dark:text-brass-300">
          <Shirt size={22} className="text-brass-500" strokeWidth={2} />
          OutfitOracle
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-plum-800 dark:text-ivory-200">
          {user && (
            <>
              <Link to="/dashboard" className="hover:text-brass-600 dark:hover:text-brass-400 transition-colors">
                Dashboard
              </Link>
              <Link to="/wardrobe" className="hover:text-brass-600 dark:hover:text-brass-400 transition-colors">
                Wardrobe
              </Link>
              <Link to="/favorites" className="hover:text-brass-600 dark:hover:text-brass-400 transition-colors">
                Favorites
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-full text-plum-700 dark:text-brass-300 hover:bg-plum-800/10 dark:hover:bg-ivory-100/10 transition-colors"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-plum-800 dark:text-ivory-100 hover:bg-plum-800/10 dark:hover:bg-ivory-100/10 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-full text-sm font-medium text-plum-800 dark:text-ivory-100 hover:bg-plum-800/10 dark:hover:bg-ivory-100/10 transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="px-4 py-1.5 rounded-full text-sm font-semibold bg-plum-600 text-ivory-50 hover:bg-plum-700 transition-colors"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
