import { useState } from "react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  Heart,
  Pencil,
  Trash2,
  Shirt,
  Sparkles,
  LoaderCircle,
  CalendarDays,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  useGetClothingQuery,
  useDeleteClothingMutation,
  useUpdateFavoriteMutation,
  useMarkAsWornMutation,
} from "../../features/wardrobe/wardrobeApi";

const ClothingDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showDelete, setShowDelete] = useState(false);

  const { data, isLoading, isError } =
    useGetClothingQuery(id ?? "", {
      skip: !id,
    });

  const [deleteClothing, { isLoading: deleting }] =
    useDeleteClothingMutation();

  const [updateFavorite, { isLoading: updatingFavorite }] =
    useUpdateFavoriteMutation();

  const [markAsWorn, { isLoading: marking }] =
    useMarkAsWornMutation();

  const item = data?.item;

  if (isLoading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <LoaderCircle
          size={36}
          className="animate-spin text-sage"
        />
      </div>
    );
  }

  if (isError || !item) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center">
        <h1 className="font-display text-2xl">
          Unable to load clothing item
        </h1>

        <Link
          to="/wardrobe"
          className="mt-5 inline-block text-sm underline"
        >
          Back to wardrobe
        </Link>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteClothing(item._id).unwrap();

      toast.success("Clothing deleted successfully");

      navigate("/wardrobe", { replace: true });

    } catch {
      toast.error("Unable to delete clothing");
    }
  };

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

  const handleWear = async () => {
    try {
      await markAsWorn(item._id).unwrap();

      toast.success("Clothing marked as worn!");

    } catch {
      toast.error("Unable to update wear history");
    }
  };

  const attributes = [
    { label: "Category", value: item.category },
    { label: "Subcategory", value: item.subcategory },
    { label: "Colours", value: item.colors.join(", ") },
    { label: "Pattern", value: item.pattern },
    { label: "Material", value: item.material },
    { label: "Brand", value: item.brand || "Not specified" },
    {
      label: "Occasions",
      value: item.occasions.join(", ") || "Not specified",
    },
    {
      label: "Seasons",
      value: item.seasons.join(", ") || "Not specified",
    },
  ];

  return (
    <div className="space-y-6">

      <Link
        to="/wardrobe"
        className="inline-flex items-center gap-2 text-sm text-stone-500"
      >
        <ArrowLeft size={18} />
        Back to wardrobe
      </Link>

      <div className="grid items-start gap-6 lg:grid-cols-2">

        <section className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4">

          <img
            src={item.image.url}
            alt={item.name}
            className="max-h-[600px] w-full rounded-xl bg-stone-100 object-contain"
          />

        </section>

        <section className="space-y-6 rounded-2xl border border-stone-200 bg-white p-6">

          <div className="flex items-start justify-between gap-4">

            <div>
              <p className="text-sm text-stone-500">
                {item.category} / {item.subcategory}
              </p>

              <h1 className="mt-2 font-display text-3xl font-semibold">
                {item.name}
              </h1>
            </div>

            <button
              aria-label="Toggle favourite"
              aria-pressed={item.isFavorite}
              disabled={updatingFavorite}
              onClick={handleFavorite}
              className="rounded-full border border-stone-200 p-3 disabled:opacity-50"
            >
              <Heart
                size={22}
                className={
                  item.isFavorite
                    ? "fill-rose text-rose"
                    : "text-stone-500"
                }
              />
            </button>

          </div>

          {item.description && (
            <p className="text-sm leading-relaxed text-stone-600">
              {item.description}
            </p>
          )}

          <div className="grid grid-cols-2 gap-4">

            {attributes.map((attribute) => (
              <div
                key={attribute.label}
                className="rounded-xl bg-ivory p-4"
              >
                <p className="text-xs text-stone-500">
                  {attribute.label}
                </p>

                <p className="mt-1 text-sm font-medium">
                  {attribute.value}
                </p>
              </div>
            ))}

          </div>

          <div className="rounded-xl bg-sage/15 p-4">

            <div className="flex items-center gap-2">
              <Shirt size={20} />

              <p className="font-medium">
                Worn {item.timesWorn} times
              </p>
            </div>

            <p className="mt-2 flex items-center gap-2 text-xs text-stone-500">
              <CalendarDays size={14} />

              Last worn:{" "}
              {item.lastWornAt
                ? new Date(item.lastWornAt).toLocaleDateString("en-IN")
                : "Not recorded yet"}
            </p>

          </div>

          <button
            disabled={marking}
            onClick={handleWear}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-white disabled:opacity-50"
          >
            {marking ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Shirt size={18} />
            )}

            Mark as worn
          </button>

          {item.tryOnCategory !== "unsupported" && (
            <div className="flex items-center gap-3 rounded-xl border border-sage/50 bg-sage/10 p-4">

              <Sparkles size={24} className="shrink-0" />

              <div>
                <p className="text-sm font-medium">
                  AI Virtual Try-On
                </p>

                <p className="mt-1 text-xs text-stone-500">
                  Coming soon — see how this garment
                  looks on you.
                </p>
              </div>

            </div>
          )}

          <div className="grid grid-cols-2 gap-3">

            <Link
              to={`/wardrobe/${item._id}/edit`}
              className="flex items-center justify-center gap-2 rounded-xl border border-stone-200 px-4 py-3 text-sm"
            >
              <Pencil size={17} />
              Edit clothing
            </Link>

            <button
              onClick={() => setShowDelete(true)}
              className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm text-red-600"
            >
              <Trash2 size={17} />
              Delete
            </button>

          </div>

        </section>
      </div>

      {showDelete && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-5">

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 inline-flex rounded-full bg-red-50 p-4 text-red-600">
              <Trash2 size={26} />
            </div>

            <h2
              id="delete-title"
              className="font-display text-2xl font-semibold"
            >
              Delete clothing?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              Are you sure you want to remove {item.name}
              from your wardrobe? This action cannot be undone.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">

              <button
                disabled={deleting}
                onClick={() => setShowDelete(false)}
                className="rounded-xl border border-stone-200 px-4 py-3"
              >
                Cancel
              </button>

              <button
                disabled={deleting}
                onClick={handleDelete}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-white disabled:opacity-50"
              >
                {deleting && (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                )}

                Delete
              </button>

            </div>
          </div>
        </div>

      )}

    </div>
  );
};

export default ClothingDetails;