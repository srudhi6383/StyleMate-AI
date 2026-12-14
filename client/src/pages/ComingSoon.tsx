import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface ComingSoonProps {
  title: string;
  description: string;
}

const ComingSoon = ({
  title,
  description,
}: ComingSoonProps) => {
  return (
    <section className="flex min-h-[65vh] items-center justify-center">

      <div className="max-w-lg text-center">

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-sage/25">
          <Sparkles size={34} strokeWidth={1.5} />
        </div>

        <span className="text-xs font-semibold tracking-widest text-[#65754d]">
          IN DEVELOPMENT
        </span>

        <h2 className="mt-4 font-display text-4xl">
          {title}
        </h2>

        <p className="mt-4 leading-relaxed text-stone-500">
          {description}
        </p>

        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm text-white"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

      </div>
    </section>
  );
};

export default ComingSoon;