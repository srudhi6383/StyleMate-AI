import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import ClothingForm from "../../components/wardrobe/ClothingForm";

import {
  useAddClothingMutation,
} from "../../features/wardrobe/wardrobeApi";

const AddClothing = () => {
  const navigate = useNavigate();

  const [addClothing, { isLoading }] =
    useAddClothingMutation();

  const handleSubmit = async (data: FormData) => {
    try {
      const response = await addClothing(data).unwrap();

      toast.success("Clothing added to your wardrobe!");

      navigate(`/wardrobe/${response.item._id}`);

    } catch (error) {
      const apiError = error as {
        data?: { message?: string };
      };

      toast.error(
        apiError.data?.message ??
          "Unable to add clothing"
      );
    }
  };

  return (
    <div className="space-y-6">

      <Link
        to="/wardrobe"
        className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-charcoal"
      >
        <ArrowLeft size={18} />
        Back to wardrobe
      </Link>

      <div>
        <h1 className="font-display text-3xl font-semibold md:text-4xl">
          Add clothing
        </h1>

        <p className="mt-2 text-stone-500">
          Give your favourite pieces a place in your
          digital wardrobe.
        </p>
      </div>

      <ClothingForm
        isLoading={isLoading}
        onSubmit={handleSubmit}
      />

    </div>
  );
};

export default AddClothing;