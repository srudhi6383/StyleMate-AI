import {
  Search,
  Heart,
  RotateCcw,
} from "lucide-react";

import {
  CATEGORIES,
  WARDROBE_COLORS,
  OCCASIONS,
  SORT_OPTIONS,
} from "../../constants/wardrobeOptions";

import type {
  WardrobeQuery,
} from "../../types/wardrobe.types";

interface WardrobeFiltersProps {
  filters: WardrobeQuery;
  onChange: (filters: WardrobeQuery) => void;
  onReset: () => void;
}

const selectClass =
  "min-w-0 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-sage";

const WardrobeFilters = ({
  filters,
  onChange,
  onReset,
}: WardrobeFiltersProps) => {

  const updateFilters = (
    values: Partial<WardrobeQuery>
  ) => {
    onChange({
      ...filters,
      ...values,
      page: 1,
    });
  };

  return (
    <div className="space-y-4">

      <div className="flex flex-col gap-3 sm:flex-row">

        <div className="relative flex-1">
          <Search
            size={20}
            className="absolute left-4 top-3.5 text-stone-400"
          />

          <input
            value={filters.search ?? ""}
            onChange={(event) =>
              updateFilters({
                search: event.target.value,
              })
            }
            aria-label="Search wardrobe"
            placeholder="Search your wardrobe..."
            className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-12 pr-4 text-sm outline-none focus:border-sage"
          />
        </div>

        <button
          type="button"
          aria-pressed={Boolean(filters.favorite)}
          onClick={() =>
            updateFilters({
              favorite: !filters.favorite,
            })
          }
          className={`flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm ${
            filters.favorite
              ? "border-rose bg-rose/15"
              : "border-stone-200 bg-white"
          }`}
        >
          <Heart
            size={18}
            className={filters.favorite ? "fill-rose text-rose" : ""}
          />
          Favourites
        </button>

      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">

        {["All", ...CATEGORIES].map((category) => {
          const active =
            (filters.category || "All") === category;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() =>
                updateFilters({
                  category:
                    category === "All" ? "" : category,
                })
              }
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm transition ${
                active
                  ? "bg-charcoal text-white"
                  : "border border-stone-200 bg-white hover:border-sage"
              }`}
            >
              {category === "All" ? "All items" : category}
            </button>
          );
        })}

      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

        <select
          aria-label="Filter by colour"
          value={filters.color ?? ""}
          onChange={(event) =>
            updateFilters({ color: event.target.value })
          }
          className={selectClass}
        >
          <option value="">All colours</option>

          {WARDROBE_COLORS.map((color) => (
            <option key={color.name} value={color.name}>
              {color.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by occasion"
          value={filters.occasion ?? ""}
          onChange={(event) =>
            updateFilters({ occasion: event.target.value })
          }
          className={selectClass}
        >
          <option value="">All occasions</option>

          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort clothing"
          value={filters.sort ?? "newest"}
          onChange={(event) =>
            updateFilters({ sort: event.target.value })
          }
          className={selectClass}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm hover:border-sage"
        >
          <RotateCcw size={16} />
          Reset filters
        </button>

      </div>

    </div>
  );
};

export default WardrobeFilters;