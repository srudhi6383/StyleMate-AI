import { Shirt } from "lucide-react";

interface CategoryData {
  category: string;
  count: number;
}

interface WardrobeChartProps {
  categories: CategoryData[];
  total: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Tops: "#A3B18A",
  Bottoms: "#DCCBB8",
  Dresses: "#C49A9A",
  Traditional: "#D6B87C",
  Outerwear: "#8C9CAF",
  Activewear: "#A7BFC5",
  Footwear: "#B5A1C7",
  Accessories: "#D9A78C",
  Other: "#A8A29E",
};

const WardrobeChart = ({
  categories,
  total,
}: WardrobeChartProps) => {

  const chartData = categories.map((item, index) => {
    const percentage =
      total > 0 ? (item.count / total) * 100 : 0;

    const previousCount = categories
      .slice(0, index)
      .reduce((sum, category) => sum + category.count, 0);

    const start =
      total > 0 ? (previousCount / total) * 100 : 0;

    return {
      ...item,
      percentage,
      start,
      end: start + percentage,
      color:
        CATEGORY_COLORS[item.category] ?? "#A8A29E",
    };
  });
  const gradient = chartData
    .map(
      (item) =>
        `${item.color} ${item.start}% ${item.end}%`
    )
    .join(", ");

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6">

      <div className="mb-6">
        <h2 className="font-display text-xl font-semibold">
          Wardrobe composition
        </h2>

        <p className="mt-1 text-sm text-stone-500">
          Understand your clothing collection.
        </p>
      </div>

      {total === 0 || chartData.length === 0 ? (

        <div className="flex min-h-64 flex-col items-center justify-center text-center">

          <div className="mb-4 rounded-full bg-sage/15 p-5">
            <Shirt size={32} className="text-stone-500" />
          </div>

          <p className="font-medium">
            No wardrobe data yet
          </p>

          <p className="mt-2 text-sm text-stone-400">
            Add clothing to see your wardrobe breakdown.
          </p>

        </div>

      ) : (

        <div className="flex flex-col items-center gap-8 sm:flex-row">

          <div
            role="img"
            aria-label={`Wardrobe composition: ${chartData
              .map(
                (item) =>
                  `${item.category} ${item.count} items`
              )
              .join(", ")}`}
            className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(${gradient})`,
            }}
          >

            <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">

              <span className="font-display text-4xl font-semibold">
                {total}
              </span>

              <span className="mt-1 text-xs text-stone-500">
                Total items
              </span>

            </div>

          </div>

          <div className="w-full flex-1 space-y-4">

            {chartData.map((item) => (
              <div
                key={item.category}
                className="flex items-center gap-3"
              >

                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span className="flex-1 text-sm text-stone-600">
                  {item.category}
                </span>

                <span className="text-sm font-medium">
                  {item.count}
                </span>

                <span className="w-10 text-right text-xs text-stone-400">
                  {Math.round(item.percentage)}%
                </span>

              </div>
            ))}

          </div>

        </div>

      )}

    </section>
  );
};

export default WardrobeChart;