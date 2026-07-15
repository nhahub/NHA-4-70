import { useState, useEffect } from "react";
import { Trash2, Shirt, Heart } from "lucide-react";
import api from "../api/axios";
import EmptyState from "../components/EmptyState";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/favorites")
      .then(({ data }) => setFavorites(data))
      .catch(() => setError("Couldn't load favorites."))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id) {
    try {
      await api.delete(`/favorites/${id}`);
      setFavorites((prev) => prev.filter((f) => f.id !== id));
    } catch {
      setError("Failed to delete favorite.");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="font-display text-3xl font-semibold text-plum-950 dark:text-ivory-100 mb-1">Favorites</h1>
      <p className="text-plum-800/70 dark:text-ivory-200/60 mb-8">Outfits you've saved for later.</p>

      {error && <p className="text-sm text-rust-500 mb-4">{error}</p>}

      {loading ? (
        <p className="text-sm text-plum-800/60 dark:text-ivory-200/50">Loading…</p>
      ) : favorites.length === 0 ? (
        <EmptyState message="No favorites yet" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => (
            <div
              key={fav.id}
              className="rounded-2xl bg-ivory-100 dark:bg-plum-900 border border-plum-800/5 dark:border-ivory-100/5 p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5 text-brass-500">
                  <Heart size={14} className="fill-brass-500" />
                  <span className="text-xs font-medium text-plum-700/60 dark:text-ivory-200/50">
                    {new Date(fav.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(fav.id)}
                  className="text-plum-700/40 dark:text-ivory-200/40 hover:text-rust-500 transition-colors"
                  aria-label="Delete favorite"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {["top", "bottom", "shoes"].map((slot) => (
                  <div key={slot} className="aspect-square rounded-lg bg-ivory-200 dark:bg-plum-800 flex items-center justify-center overflow-hidden">
                    {fav.outfitData[slot]?.imageUrl ? (
                      <img src={fav.outfitData[slot].imageUrl} alt={fav.outfitData[slot].name} className="w-full h-full object-cover" />
                    ) : (
                      <Shirt size={20} className="text-plum-700/30 dark:text-ivory-200/20" />
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs italic text-plum-800/70 dark:text-ivory-200/60 leading-relaxed">
                "{fav.outfitData.description}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
