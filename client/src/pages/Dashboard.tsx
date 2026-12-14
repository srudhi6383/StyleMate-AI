import { Link } from "react-router-dom";
import { motion } from "motion/react";

import {
  Shirt,
  Sparkles,
  Heart,
  CalendarDays,
  Plus,
  ArrowRight,
  MessageCircle,
  Camera,
} from "lucide-react";

import { useAppSelector } from "../app/hooks";

import StatCard from "../components/dashboard/StatCard";
import EmptyState from "../components/common/EmptyState";

const stats = [
  {
    title: "Wardrobe Items",
    value: 0,
    description: "Clothes in your collection",
    icon: Shirt,
    color: "bg-sage/25",
  },
  {
    title: "Generated Outfits",
    value: 0,
    description: "AI-styled combinations",
    icon: Sparkles,
    color: "bg-beige/40",
  },
  {
    title: "Saved Outfits",
    value: 0,
    description: "Your favourite looks",
    icon: Heart,
    color: "bg-rose/20",
  },
  {
    title: "Planned Outfits",
    value: 0,
    description: "Looks for upcoming days",
    icon: CalendarDays,
    color: "bg-stone-100",
  },
];

const quickActions = [
  {
    title: "Add clothing",
    description: "Grow your digital wardrobe",
    icon: Camera,
    path: "/wardrobe/add",
  },
  {
    title: "Generate outfit",
    description: "Discover a new combination",
    icon: Sparkles,
    path: "/outfit-generator",
  },
  {
    title: "Ask AI stylist",
    description: "Get personal fashion advice",
    icon: MessageCircle,
    path: "/stylist",
  },
  {
    title: "Plan your week",
    description: "Organise upcoming outfits",
    icon: CalendarDays,
    path: "/calendar",
  },
];

const Dashboard = () => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  const firstName = user?.name.trim().split(/\s+/)[0];

  const date = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >

      {/* Welcome */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm text-stone-500">
            {date}
          </p>

          <h2 className="font-display text-4xl md:text-5xl">
            Hello, {firstName || "there"}!
          </h2>

          <p className="mt-3 text-stone-500">
            What are we wearing today?
          </p>
        </div>

        <Link
          to="/wardrobe/add"
          className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm text-white"
        >
          <Plus size={18} />
          Add clothing
        </Link>
      </section>

      {/* AI styling banner */}
      <section className="relative overflow-hidden rounded-[2rem] bg-sage p-7 md:p-10">

        <div className="relative z-10 max-w-xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/40 px-3 py-2 text-xs font-medium">
            <Sparkles size={15} />
            YOUR AI STYLIST
          </div>

          <h2 className="font-display text-3xl leading-tight md:text-5xl">
            Your next favourite outfit awaits.
          </h2>

          <p className="mt-4 max-w-md leading-relaxed text-charcoal/80">
            Discover beautiful combinations using your own
            wardrobe. Personalised for your style, mood
            and occasion.
          </p>

          <Link
            to="/outfit-generator"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-charcoal px-6 py-3.5 text-sm text-white"
          >
            <Sparkles size={17} />
            Generate an outfit
            <ArrowRight size={16} />
          </Link>
        </div>

        <Shirt
          aria-hidden="true"
          size={250}
          strokeWidth={0.6}
          className="absolute -bottom-12 -right-8 rotate-12 text-white/25"
        />
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      {/* Quick actions */}
      <section>
        <h2 className="mb-5 font-display text-2xl">
          Quick actions
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.path}
              to={action.path}
              className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="rounded-xl bg-ivory p-3">
                  <action.icon size={22} />
                </div>

                <ArrowRight
                  size={17}
                  className="text-stone-400 transition group-hover:translate-x-1"
                />
              </div>

              <h3 className="mt-5 font-semibold">
                {action.title}
              </h3>

              <p className="mt-2 text-xs text-stone-500">
                {action.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Wardrobe and outfit preview */}
      <section className="grid gap-6 xl:grid-cols-2">

        <article className="rounded-3xl border border-stone-200 bg-white p-6">

          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl">
              My wardrobe
            </h2>

            <Link
              to="/wardrobe"
              className="flex items-center gap-1 text-xs text-stone-500 hover:text-charcoal"
            >
              View all
              <ArrowRight size={15} />
            </Link>
          </div>

          <EmptyState
            icon={Shirt}
            title="Let's build your wardrobe"
            description="Upload your first clothing item and start discovering new ways to style your favourite pieces."
            actionLabel="Add clothing"
            actionLink="/wardrobe/add"
          />
        </article>

        <article className="rounded-3xl border border-stone-200 bg-white p-6">

          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-2xl">
              Outfit inspiration
            </h2>

            <Link
              to="/saved-outfits"
              className="flex items-center gap-1 text-xs text-stone-500 hover:text-charcoal"
            >
              View saved
              <ArrowRight size={15} />
            </Link>
          </div>

          <EmptyState
            icon={Sparkles}
            title="Find your signature look"
            description="Let AI create personalised outfit combinations from the clothes in your wardrobe."
            actionLabel="Explore AI styling"
            actionLink="/outfit-generator"
          />
        </article>

      </section>

      <footer className="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        Your Wardrobe. Your Style. Powered by AI.
      </footer>

    </motion.div>
  );
};

export default Dashboard;