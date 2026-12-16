import {
  Lightbulb,
  Heart,
  Shirt,
  Layers,
} from "lucide-react";

import type {
  WardrobeStats,
} from "../../types/wardrobe.types";

interface WardrobeInsightsProps {
  stats: WardrobeStats;
}

const WardrobeInsights = ({
  stats,
}: WardrobeInsightsProps) => {

  const {
    totalItems,
    favoriteItems,
    categoryBreakdown,
  } = stats;

  const topCategory = [...categoryBreakdown]
    .sort((a, b) => b.count - a.count)[0];

  const favoritePercentage =
    totalItems > 0
      ? Math.round((favoriteItems / totalItems) * 100)
      : 0;

  const insights = [];

  if (totalItems === 0) {

    insights.push({
      icon: Shirt,
      title: "Start your style journey",
      description:
        "Add your favourite clothing pieces to start building your digital wardrobe.",
    });

  } else {

    if (topCategory) {
      insights.push({
        icon: Layers,
        title: `${topCategory.category} dominate your wardrobe`,
        description:
          `You have ${topCategory.count} items in this category. Discover different ways to style them.`,
      });
    }

    if (favoriteItems > 0) {
      insights.push({
        icon: Heart,
        title: "Your favourite pieces",
        description:
          `${favoritePercentage}% of your wardrobe is marked as favourites. Use these pieces as inspiration for new outfits.`,
      });
    } else {
      insights.push({
        icon: Heart,
        title: "Discover your favourites",
        description:
          "Mark the clothing you love most to access your favourite pieces quickly.",
      });
    }

    if (categoryBreakdown.length < 3) {
      insights.push({
        icon: Shirt,
        title: "Complete your digital wardrobe",
        description:
          "Upload clothing from more categories to unlock a wider variety of outfit combinations.",
      });
    } else {
      insights.push({
        icon: Shirt,
        title: "Make the most of what you own",
        description:
          `Your wardrobe contains ${categoryBreakdown.length} clothing categories. Experiment with new combinations before buying more.`,
      });
    }

  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6">

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-sage/20 p-3">
          <Lightbulb size={22} />
        </div>

        <div>
          <h2 className="font-display text-xl font-semibold">
            Style insights
          </h2>

          <p className="text-xs text-stone-500">
            Based on your wardrobe
          </p>
        </div>

      </div>

      <div className="space-y-3">

        {insights.map((insight) => {
          const Icon = insight.icon;

          return (
            <div
              key={insight.title}
              className="flex items-start gap-3 rounded-xl bg-ivory p-4"
            >

              <Icon
                size={19}
                className="mt-0.5 shrink-0 text-stone-500"
              />

              <div>

                <h3 className="text-sm font-medium">
                  {insight.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-stone-500">
                  {insight.description}
                </p>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
};

export default WardrobeInsights;