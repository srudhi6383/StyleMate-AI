import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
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
    <article className="rounded-2xl border border-stone-200 bg-white p-5">

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-stone-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} strokeWidth={1.8} />
        </div>
      </div>

      <p className="mt-3 font-display text-4xl">
        {value}
      </p>

      <p className="mt-2 text-xs text-stone-400">
        {description}
      </p>

    </article>
  );
};

export default StatCard;