import { Link } from "react-router-dom";
import { Shirt, Sparkles } from "lucide-react";

import { useAppSelector } from "../app/hooks";

const Landing = () => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  return (
    <main className="min-h-screen flex items-center justify-center bg-ivory">
      <div className="text-center px-6">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-sage text-charcoal">
          <Shirt size={36} />
        </div>

        <h1 className="font-display text-5xl md:text-7xl">
          StyleMate AI
        </h1>

        <p className="mt-4 text-lg text-stone-500">
          Your Wardrobe. Your Style. Powered by AI.
        </p>

        <Link
          to={user ? "/dashboard" : "/register"}
          className="mx-auto mt-8 w-fit flex items-center gap-2 rounded-full bg-charcoal px-8 py-3 text-white transition hover:bg-stone-700"
        >
          <Sparkles size={18} />

          {user
            ? "Go to dashboard"
            : "Discover Your Style"}
        </Link>

        {!user && (
          <Link
            to="/login"
            className="inline-block mt-5 text-sm hover:underline"
          >
            Already have an account? Sign in
          </Link>
        )}
      </div>
    </main>
  );
};

export default Landing;