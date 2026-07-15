import { Pencil, Trash2, Shirt } from "lucide-react";

const SEASON_LABEL = { all: "All-season", summer: "Summer", winter: "Winter" };

export default function WardrobeCard({ item, onEdit, onDelete }) {
  return (
    <div className="hang-tag group bg-ivory-100 dark:bg-plum-900 border border-plum-800/10 dark:border-ivory-100/10 rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
      <div className="aspect-square bg-ivory-200 dark:bg-plum-800 flex items-center justify-center overflow-hidden">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <Shirt size={40} className="text-plum-700/30 dark:text-ivory-200/20" />
        )}
      </div>
      <div className="p-3">
        <p className="font-display font-semibold text-plum-950 dark:text-ivory-100 truncate">{item.name}</p>
        <p className="text-xs text-plum-700/70 dark:text-ivory-200/60 capitalize mt-0.5">{item.type}</p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-plum-600/10 text-plum-700 dark:bg-brass-400/15 dark:text-brass-300 capitalize">
            {item.color}
          </span>
          <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sage-500/15 text-sage-500 capitalize">
            {SEASON_LABEL[item.season] || item.season}
          </span>
        </div>
        <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(item)}
            className="flex-1 flex items-center justify-center gap-1 text-xs font-medium py-1.5 rounded-lg bg-plum-800/5 dark:bg-ivory-100/10 text-plum-800 dark:text-ivory-100 hover:bg-plum-800/10 dark:hover:bg-ivory-100/20 transition-colors"
          >
            <Pencil size={12} /> Edit
          </button>
          <button
            onClick={() => onDelete(item)}
            className="flex-1 flex items-center justify-center gap-1 text-xs font-medium py-1.5 rounded-lg bg-rust-500/10 text-rust-500 hover:bg-rust-500/20 transition-colors"
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
