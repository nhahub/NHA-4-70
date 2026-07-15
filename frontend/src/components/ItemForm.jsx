import { useState, useEffect } from "react";
import { X } from "lucide-react";

const TYPES = ["shirt", "t-shirt", "blouse", "sweater", "jacket", "pants", "jeans", "skirt", "shorts", "shoes", "sneakers", "boots", "sandals","dress"];
const SEASONS = ["all", "summer", "winter"];
const OCCASIONS = ["neutral", "casual", "formal"];

export default function ItemForm({ initialItem, onSubmit, onClose, isSaving }) {
  const [form, setForm] = useState({
    name: "",
    type: "shirt",
    color: "",
    season: "all",
    occasion: "neutral",
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (initialItem) {
      setForm({
        name: initialItem.name || "",
        type: initialItem.type || "shirt",
        color: initialItem.color || "",
        season: initialItem.season || "all",
        occasion: initialItem.occasion || "neutral",
      });
      setPreview(initialItem.imageUrl || null);
    }
  }, [initialItem]);

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.color) return;
    onSubmit(form, imageFile);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-plum-950/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-ivory-50 dark:bg-plum-900 rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-plum-700/60 dark:text-ivory-200/60 hover:text-plum-950 dark:hover:text-ivory-100"
        >
          <X size={20} />
        </button>
        <h2 className="font-display text-xl font-semibold text-plum-950 dark:text-ivory-100 mb-4">
          {initialItem ? "Edit item" : "Add a new item"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 cursor-pointer">
              <div className="w-full aspect-[3/2] rounded-xl bg-ivory-200 dark:bg-plum-800 flex items-center justify-center overflow-hidden border border-dashed border-plum-700/30 dark:border-ivory-200/20">
                {preview ? (
                  <img src={preview} alt="preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm text-plum-700/60 dark:text-ivory-200/50">Click to upload a photo</span>
                )}
              </div>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Navy Oxford Shirt"
              className="w-full px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500 capitalize"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Color</label>
              <input
                type="text"
                required
                value={form.color}
                onChange={(e) => setForm({ ...form, color: e.target.value })}
                placeholder="e.g. navy"
                className="w-full px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Season</label>
              <select
                value={form.season}
                onChange={(e) => setForm({ ...form, season: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500 capitalize"
              >
                {SEASONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-plum-800 dark:text-ivory-200 mb-1">Occasion</label>
              <select
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 outline-none focus:ring-2 focus:ring-brass-500 capitalize"
              >
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full py-2.5 rounded-lg bg-plum-600 hover:bg-plum-700 disabled:opacity-50 text-ivory-50 font-semibold transition-colors"
          >
            {isSaving ? "Saving…" : initialItem ? "Save changes" : "Add item"}
          </button>
        </form>
      </div>
    </div>
  );
}
