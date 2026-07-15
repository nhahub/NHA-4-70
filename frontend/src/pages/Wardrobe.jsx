import { useState, useEffect, useMemo } from "react";
import { Plus } from "lucide-react";
import api from "../api/axios";
import WardrobeCard from "../components/WardrobeCard";
import ItemForm from "../components/ItemForm";
import FilterBar from "../components/FilterBar";
import EmptyState from "../components/EmptyState";

export default function Wardrobe() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [filters, setFilters] = useState({ search: "", type: "all", season: "all", color: "" });

  async function fetchItems() {
    setLoading(true);
    try {
      const { data } = await api.get("/wardrobe");
      setItems(data);
      setError(null);
    } catch (err) {
      setError("Couldn't load your wardrobe. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (filters.search && !item.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.type !== "all" && item.type !== filters.type) return false;
      if (filters.season !== "all" && item.season !== filters.season && item.season !== "all") return false;
      if (filters.color && !item.color.toLowerCase().includes(filters.color.toLowerCase())) return false;
      return true;
    });
  }, [items, filters]);

  function openAddForm() {
    setEditingItem(null);
    setShowForm(true);
  }

  function openEditForm(item) {
    setEditingItem(item);
    setShowForm(true);
  }

  async function handleFormSubmit(form, imageFile) {
    setIsSaving(true);
    try {
      const body = new FormData();
      Object.entries(form).forEach(([k, v]) => body.append(k, v));
      if (imageFile) body.append("image", imageFile);

      if (editingItem) {
        await api.put(`/wardrobe/${editingItem.id}`, body, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/wardrobe", body, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setShowForm(false);
      setEditingItem(null);
      await fetchItems();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save item.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete "${item.name}"? This can't be undone.`)) return;
    try {
      await api.delete(`/wardrobe/${item.id}`);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      setError("Failed to delete item.");
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum-950 dark:text-ivory-100">Wardrobe</h1>
          <p className="text-plum-800/70 dark:text-ivory-200/60 text-sm mt-1">
            {items.length} item{items.length !== 1 ? "s" : ""} catalogued
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={openAddForm}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-plum-600 hover:bg-plum-700 text-ivory-50 text-sm font-semibold transition-colors"
          >
            <Plus size={16} /> Add item
          </button>
        )}
      </div>

      {error && <p className="text-sm text-rust-500 mb-4">{error}</p>}

      {loading ? (
        <p className="text-plum-800/60 dark:text-ivory-200/50 text-sm">Loading your wardrobe…</p>
      ) : items.length === 0 ? (
        <EmptyState onAdd={openAddForm} />
      ) : (
        <>
          <FilterBar filters={filters} setFilters={setFilters} />
          {filtered.length === 0 ? (
            <p className="text-sm text-plum-800/60 dark:text-ivory-200/50 py-10 text-center">
              No items match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <WardrobeCard key={item.id} item={item} onEdit={openEditForm} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </>
      )}

      {showForm && (
        <ItemForm
          initialItem={editingItem}
          onSubmit={handleFormSubmit}
          onClose={() => setShowForm(false)}
          isSaving={isSaving}
        />
      )}
    </div>
  );
}
