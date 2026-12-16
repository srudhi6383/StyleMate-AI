import { Link } from "react-router-dom";
import { motion } from "motion/react";

import {
  Shirt,
  Heart,
  Layers,
  Sparkles,
  Plus,
  ArrowRight,
  MessageCircle,
  CalendarDays,
  ScanFace,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { useAppSelector } from "../app/hooks";

import {
  useGetWardrobeStatsQuery,
} from "../features/wardrobe/wardrobeApi";

import StatCard from "../components/dashboard/StatCard";
import WardrobeChart from "../components/dashboard/WardrobeChart";
import WardrobeInsights from "../components/dashboard/WardrobeInsights";
import DashboardSkeleton from "../components/dashboard/DashboardSkeleton";

import ClothingCard from "../components/wardrobe/ClothingCard";
import EmptyState from "../components/common/EmptyState";

const Dashboard = () => {

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const {
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetWardrobeStatsQuery();

  const firstName =
    user?.name?.split(" ")[0] ?? "there";

  const currentDate = new Intl.DateTimeFormat(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  ).format(new Date());

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError || !data?.stats) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">

        <div className="mb-5 rounded-full bg-rose/15 p-5">
          <AlertCircle size={36} />
        </div>

        <h1 className="font-display text-2xl font-semibold">
          Unable to load your dashboard
        </h1>

        <p className="mt-2 text-sm text-stone-500">
          Please check your connection and try again.
        </p>

        <button
          onClick={() => refetch()}
          disabled={isFetching}
          className="mt-5 flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-white disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={isFetching ? "animate-spin" : ""}
          />

          Try again

        </button>

      </div>
    );
  }

  const stats = data.stats;

  const statCards = [
    {
      title: "Wardrobe items",
      value: stats.totalItems,
      description: "Your clothing collection",
      icon: Shirt,
      color: "bg-sage/25 text-charcoal",
    },
    {
      title: "Favourite items",
      value: stats.favoriteItems,
      description: "Pieces you love most",
      icon: Heart,
      color: "bg-rose/25 text-charcoal",
    },
    {
      title: "Clothing categories",
      value: stats.categoryBreakdown.length,
      description: "Variety in your wardrobe",
      icon: Layers,
      color: "bg-beige/50 text-charcoal",
    },
    {
      title: "AI outfits",
      value: "Soon",
      description: "AI-powered outfit combinations",
      icon: Sparkles,
      color: "bg-purple-100 text-purple-700",
    },
  ];

  const quickActions = [
    {
      title: "Add clothing",
      description: "Grow your wardrobe",
      icon: Plus,
      path: "/wardrobe/add",
      color: "bg-sage/20",
    },
    {
      title: "Generate outfit",
      description: "Discover new looks",
      icon: Sparkles,
      path: "/outfit-generator",
      color: "bg-beige/40",
    },
    {
      title: "Ask AI stylist",
      description: "Get fashion advice",
      icon: MessageCircle,
      path: "/stylist",
      color: "bg-rose/20",
    },
    {
      title: "Plan your outfits",
      description: "Organise your week",
      icon: CalendarDays,
      path: "/calendar",
      color: "bg-purple-100",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >

      {/* Greeting */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <p className="mb-2 text-xs text-stone-400">
            {currentDate}
          </p>

          <h1 className="font-display text-3xl font-semibold md:text-4xl">
            Hello, {firstName}!
          </h1>

          <p className="mt-2 text-stone-500">
            A little inspiration for your everyday style.
          </p>

        </div>

        <Link
          to="/wardrobe/add"
          className="flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm font-medium text-white"
        >
          <Plus size={19} />
          Add clothing
        </Link>

      </div>

      {/* AI Banner */}

      <section className="relative overflow-hidden rounded-3xl bg-sage p-7 md:p-10">

        <div className="relative z-10 max-w-xl">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/40 px-3 py-1.5 text-xs font-medium">
            <Sparkles size={14} />
            YOUR PERSONAL STYLIST
          </div>

          <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
            Your next favourite outfit awaits.
          </h2>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-700">
            Discover new ways to style what you already
            own and make every outfit feel like you.
          </p>

          <Link
            to="/outfit-generator"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm text-white"
          >
            Explore AI styling
            <ArrowRight size={17} />
          </Link>

        </div>

        <Shirt
          aria-hidden="true"
          size={230}
          strokeWidth={0.7}
          className="absolute -bottom-12 right-8 hidden rotate-12 text-white/25 md:block"
        />

      </section>

      {/* Live Statistics */}

      <div>

        <div className="mb-4 flex items-center justify-between">

          <h2 className="font-display text-xl font-semibold">
            Your wardrobe at a glance
          </h2>

          {isFetching && (
            <span className="text-xs text-stone-400">
              Updating...
            </span>
          )}

        </div>

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

          {statCards.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}

        </div>

      </div>

      {/* Quick Actions */}

      <section>

        <h2 className="mb-4 font-display text-xl font-semibold">
          Quick actions
        </h2>

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">

          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                to={action.path}
                className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-sage hover:shadow-sm"
              >

                <div
                  className={`mb-4 inline-flex rounded-xl p-3 ${action.color}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="text-sm font-medium">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs text-stone-500">
                  {action.description}
                </p>

              </Link>
            );
          })}

        </div>

      </section>

      {/* Recently Added Clothing */}

      <section>

        <div className="mb-5 flex items-center justify-between gap-3">

          <div>

            <h2 className="font-display text-xl font-semibold">
              Recently added
            </h2>

            <p className="mt-1 text-xs text-stone-500">
              The latest additions to your wardrobe.
            </p>

          </div>

          <Link
            to="/wardrobe"
            className="flex shrink-0 items-center gap-1 text-sm font-medium"
          >
            View wardrobe
            <ArrowRight size={16} />
          </Link>

        </div>

        {stats.recentlyAdded.length > 0 ? (

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {stats.recentlyAdded.map((item) => (
              <ClothingCard
                key={item._id}
                item={item}
              />
            ))}

          </div>

        ) : (

          <EmptyState
            icon={Shirt}
            title="Your wardrobe is waiting"
            description="Upload your first clothing item and start your personal style journey."
            actionLabel="Add clothing"
            actionLink="/wardrobe/add"
          />

        )}

      </section>

      {/* Wardrobe Analytics */}

      <div className="grid items-start gap-6 xl:grid-cols-2">

        <WardrobeChart
          categories={stats.categoryBreakdown}
          total={stats.totalItems}
        />

        <WardrobeInsights stats={stats} />

      </div>

      {/* Virtual Try-On Preview */}

      <section className="rounded-2xl border border-beige bg-beige/20 p-6 md:p-8">

        <div className="flex flex-wrap items-center gap-5">

          <div className="rounded-2xl bg-white p-5">
            <ScanFace size={38} />
          </div>

          <div className="flex-1">

            <span className="text-xs font-medium text-stone-500">
              COMING SOON
            </span>

            <h2 className="mt-2 font-display text-2xl font-semibold">
              Your virtual fitting room
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Upload your photograph and explore how
              your favourite wardrobe pieces could
              look on you with AI-powered virtual try-on.
            </p>

          </div>

        </div>

      </section>

      <footer className="pb-3 text-center text-xs text-stone-400">
        Your wardrobe. Your style. Powered by AI.
      </footer>

    </motion.div>
  );
};

export default Dashboard;