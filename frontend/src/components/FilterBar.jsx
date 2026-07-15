import { Search } from "lucide-react";

const TYPES = ["all", "shirt", "t-shirt", "blouse", "sweater", "jacket", "pants", "jeans", "skirt", "shorts", "shoes", "sneakers", "boots", "sandals", "dress"];
const SEASONS = ["all", "summer", "winter"];

export default function FilterBar({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div className="relative flex-1 min-w-[200px]">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-700/40 dark:text-ivory-200/40" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          placeholder="Search by name…"
          className="w-full pl-9 pr-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 text-sm outline-none focus:ring-2 focus:ring-brass-500"
        />
      </div>

      <select
        value={filters.type}
        onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        className="px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 text-sm outline-none focus:ring-2 focus:ring-brass-500 capitalize"
      >
        {TYPES.map((t) => (
          <option key={t} value={t}>{t === "all" ? "All types" : t}</option>
        ))}
      </select>

      <select
        value={filters.season}
        onChange={(e) => setFilters({ ...filters, season: e.target.value })}
        className="px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 text-sm outline-none focus:ring-2 focus:ring-brass-500 capitalize"
      >
        {SEASONS.map((s) => (
          <option key={s} value={s}>{s === "all" ? "All seasons" : s}</option>
        ))}
      </select>

      <input
        type="text"
        value={filters.color}
        onChange={(e) => setFilters({ ...filters, color: e.target.value })}
        placeholder="Color…"
        className="w-28 px-3 py-2 rounded-lg bg-ivory-100 dark:bg-plum-800 text-plum-950 dark:text-ivory-100 text-sm outline-none focus:ring-2 focus:ring-brass-500"
      />
    </div>
  );
}
