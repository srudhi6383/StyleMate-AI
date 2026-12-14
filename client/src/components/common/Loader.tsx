import { LoaderCircle } from "lucide-react";

const Loader = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-ivory gap-4">
      <LoaderCircle
        size={36}
        className="animate-spin text-charcoal"
      />

      <p className="font-display text-xl">
        StyleMate AI
      </p>

      <p className="text-sm text-stone-500">
        Getting things ready...
      </p>
    </div>
  );
};

export default Loader;