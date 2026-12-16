import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  description: string;
  icon: LucideIcon;
  color: string;
}

const StatCard = ({
  title,
  value,
  description,
  icon: Icon,
  color,
}: StatCardProps) => {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 transition hover:shadow-md">

      <div
        className={`mb-4 inline-flex rounded-xl p-3 ${color}`}
      >
        <Icon size={23} />
      </div>

      <p className="text-sm text-stone-500">
        {title}
      </p>

      <h3 className="mt-2 font-display text-3xl font-semibold">
        {value}
      </h3>

      <p className="mt-2 text-xs text-stone-400">
        {description}
      </p>

    </article>
  );
};

export default StatCard;