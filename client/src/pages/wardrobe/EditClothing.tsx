import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";

import toast from "react-hot-toast";

import ClothingForm from "../../components/wardrobe/ClothingForm";

import {
  useGetClothingQuery,
  useUpdateClothingMutation,
} from "../../features/wardrobe/wardrobeApi";

const EditClothing = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data, isLoading, isError } =
    useGetClothingQuery(id ?? "", {
      skip: !id,
    });

  const [updateClothing, { isLoading: updating }] =
    useUpdateClothingMutation();

  const handleSubmit = async (formData: FormData) => {
    if (!id) return;

    try {
      await updateClothing({
        id,
        data: formData,
      }).unwrap();

      toast.success("Clothing updated successfully");

      navigate(`/wardrobe/${id}`, {
        replace: true,
      });

    } catch (error) {
      const apiError = error as {
        data?: { message?: string };
      };

      toast.error(
        apiError.data?.message ??
          "Unable to update clothing"
      );
    }
  };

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

  if (isError || !data?.item) {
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

  return (
    <div className="space-y-6">

      <Link
        to={`/wardrobe/${id}`}
        className="inline-flex items-center gap-2 text-sm text-stone-500"
      >
        <ArrowLeft size={18} />
        Back to clothing details
      </Link>

      <div>
        <h1 className="font-display text-3xl font-semibold">
          Edit clothing
        </h1>

        <p className="mt-2 text-stone-500">
          Update your clothing photograph or details.
        </p>
      </div>

      <ClothingForm
        key={data.item._id}
        initialData={data.item}
        isLoading={updating}
        onSubmit={handleSubmit}
      />

    </div>
  );
};

export default EditClothing;