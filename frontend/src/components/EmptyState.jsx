import { Shirt, Plus } from "lucide-react";

export default function EmptyState({ onAdd, message, actionLabel }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4 rounded-2xl border border-dashed border-plum-700/20 dark:border-ivory-200/15 bg-ivory-100/50 dark:bg-plum-900/40">
      <div className="w-16 h-16 rounded-full bg-plum-600/10 dark:bg-brass-400/10 flex items-center justify-center mb-4">
        <Shirt size={28} className="text-plum-600 dark:text-brass-400" />
      </div>
      <p className="font-display text-lg font-semibold text-plum-950 dark:text-ivory-100 mb-1">
        {message || "Your wardrobe is empty"}
      </p>
      <p className="text-sm text-plum-700/70 dark:text-ivory-200/60 mb-5 max-w-xs">
        Add your first item and OutfitOracle will start putting outfits together for you.
      </p>
      {onAdd && (
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-plum-600 hover:bg-plum-700 text-ivory-50 text-sm font-semibold transition-colors"
        >
          <Plus size={16} /> {actionLabel || "Add first item"}
        </button>
      )}
    </div>
  );
}
