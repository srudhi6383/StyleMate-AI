import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Shirt, Sparkles } from "lucide-react";

interface AuthLayoutProps {
  children: ReactNode;
}

const AuthLayout = ({
  children,
}: AuthLayoutProps) => {
  return (
    <main className="min-h-screen grid lg:grid-cols-2 bg-ivory">
      {/* Branding section */}
      <section className="hidden lg:flex relative overflow-hidden bg-sage p-12 flex-col justify-between">

        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <Shirt size={30} />

          <span className="font-display text-2xl font-semibold">
            StyleMate AI
          </span>
        </Link>

        <div className="max-w-lg relative z-10">
          <Sparkles
            size={40}
            className="mb-6"
          />

          <h1 className="font-display text-6xl leading-tight">
            Your wardrobe.
            <br />
            Your style.
            <br />
            Reimagined.
          </h1>

          <p className="mt-6 leading-relaxed text-charcoal/80">
            Discover endless outfit possibilities
            with your personal AI fashion stylist.
          </p>
        </div>

        <p className="text-sm">
          © {new Date().getFullYear()} StyleMate AI
        </p>

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full border border-white/40" />

        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full border border-white/40" />
      </section>

      {/* Form section */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">

          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 mb-10"
          >
            <Shirt size={26} />

            <span className="font-display text-2xl">
              StyleMate AI
            </span>
          </Link>

          {children}
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;