import { Link } from "react-router-dom";
import { Heart, Shirt, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import type {
  ClothingItem,
} from "../../types/wardrobe.types";

import {
  useUpdateFavoriteMutation,
} from "../../features/wardrobe/wardrobeApi";

import {
  WARDROBE_COLORS,
} from "../../constants/wardrobeOptions";

interface ClothingCardProps {
  item: ClothingItem;
}

const ClothingCard = ({ item }: ClothingCardProps) => {
  const [updateFavorite, { isLoading }] =
    useUpdateFavoriteMutation();

  const handleFavorite = async () => {
    try {
      await updateFavorite({
        id: item._id,
        isFavorite: !item.isFavorite,
      }).unwrap();

      toast.success(
        item.isFavorite
          ? "Removed from favourites"
          : "Added to favourites"
      );

    } catch {
      toast.error("Unable to update favourite");
    }
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      <div className="relative">

        <Link to={`/wardrobe/${item._id}`}>

          <div className="aspect-[3/4] overflow-hidden bg-stone-100">
            <img
              src={item.image.url}
              alt={item.name}
              loading="lazy"
              className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
            />
          </div>

        </Link>

        <button
          type="button"
          aria-label={
            item.isFavorite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          aria-pressed={item.isFavorite}
          disabled={isLoading}
          onClick={handleFavorite}
          className="absolute right-3 top-3 rounded-full bg-white p-2.5 shadow transition hover:scale-110 disabled:opacity-50"
        >
          <Heart
            size={19}
            className={
              item.isFavorite
                ? "fill-rose text-rose"
                : "text-stone-600"
            }
          />
        </button>

        {item.aiGenerated && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs">
            <Sparkles size={12} />
            AI tagged
          </span>
        )}

      </div>

      <Link
        to={`/wardrobe/${item._id}`}
        className="block space-y-3 p-4"
      >
        <div>
          <h3 className="truncate font-medium">
            {item.name}
          </h3>

          <p className="mt-1 text-xs text-stone-500">
            {item.category} · {item.subcategory}
          </p>
        </div>

        <div className="flex items-center justify-between">

          <div className="flex gap-1.5">

            {item.colors.map((color) => (
              <span
                key={color}
                title={color}
                aria-label={color}
                className="h-4 w-4 rounded-full border border-stone-200"
                style={{
                  background:
                    WARDROBE_COLORS.find(
                      (option) => option.name === color
                    )?.hex ?? "#D6D3D1",
                }}
              />
            ))}

          </div>

          <span className="flex items-center gap-1 text-xs text-stone-500">
            <Shirt size={14} />
            Worn {item.timesWorn}x
          </span>

        </div>
      </Link>

    </article>
  );
};

export default ClothingCard;