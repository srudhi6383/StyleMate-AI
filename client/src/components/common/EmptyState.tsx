import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionLink?: string;
}

const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionLink,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">

      <div className="mb-5 rounded-2xl bg-ivory p-5">
        <Icon
          size={32}
          strokeWidth={1.5}
          className="text-stone-500"
        />
      </div>

      <h3 className="font-display text-2xl">
        {title}
      </h3>

      <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-500">
        {description}
      </p>

      {actionLabel && actionLink && (
        <Link
          to={actionLink}
          className="mt-6 rounded-xl bg-charcoal px-5 py-3 text-sm text-white hover:bg-stone-700"
        >
          {actionLabel}
        </Link>
      )}

    </div>
  );
};

export default EmptyState;