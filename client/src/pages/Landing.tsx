import { Link } from "react-router-dom";
import { motion } from "motion/react";

import {
  ArrowRight,
  Shirt,
  Sparkles,
  CalendarDays,
  Camera,
  Heart,
  CloudSun,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";
import { useAppSelector } from "../app/hooks";
import Logo from "../components/common/Logo";

const features = [
  {
    icon: Shirt,
    title: "Your digital wardrobe",
    description:
      "Organise your clothes in one beautiful space and rediscover forgotten favourites.",
  },
  {
    icon: Sparkles,
    title: "AI outfit recommendations",
    description:
      "Discover personalised outfit combinations using the clothes you already own.",
  },
  {
    icon: Camera,
    title: "Smart clothing recognition",
    description:
      "Upload a clothing photo and let AI identify its colour, category and style.",
  },
  {
    icon: CloudSun,
    title: "Weather-ready styling",
    description:
      "Find comfortable and stylish outfits suited to the weather.",
  },
  {
    icon: CalendarDays,
    title: "Plan your outfits",
    description:
      "Organise your looks ahead of time and simplify your daily routine.",
  },
  {
    icon: Heart,
    title: "Save your favourites",
    description:
      "Build a personal collection of outfits that make you feel confident.",
  },
];

const steps = [
  {
    number: "01",
    title: "Upload your clothes",
    description:
      "Take photos of your favourite clothing items and add them to your digital wardrobe.",
  },
  {
    number: "02",
    title: "Let AI understand your style",
    description:
      "Discover smart clothing tags and personalised recommendations.",
  },
  {
    number: "03",
    title: "Dress with confidence",
    description:
      "Generate outfits for your mood, occasion and personal preferences.",
  },
];

const Landing = () => {
  const user = useAppSelector(
    (state) => state.auth.user
  );

  const [menuOpen, setMenuOpen] = useState(false);

  const startLink = user ? "/dashboard" : "/register";

  return (
    <div className="min-h-screen bg-ivory">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-ivory/95 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Logo />

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#features"
              className="text-sm text-stone-600 hover:text-charcoal"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="text-sm text-stone-600 hover:text-charcoal"
            >
              How it works
            </a>
          </div>

          <div className="hidden items-center gap-5 md:flex">
            {!user && (
              <Link
                to="/login"
                className="text-sm font-medium"
              >
                Sign in
              </Link>
            )}

            <Link
              to={startLink}
              className="rounded-full bg-charcoal px-6 py-3 text-sm text-white transition hover:bg-stone-700"
            >
              {user ? "Dashboard" : "Get started"}
            </Link>
          </div>

          <button
            className="md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-5 border-t border-stone-200 px-6 py-5 md:hidden">
            <a
              href="#features"
              onClick={() => setMenuOpen(false)}
            >
              Features
            </a>

            <a
              href="#how-it-works"
              onClick={() => setMenuOpen(false)}
            >
              How it works
            </a>

            {!user && <Link to="/login">Sign in</Link>}

            <Link
              to={startLink}
              className="rounded-xl bg-charcoal px-5 py-3 text-center text-white"
            >
              {user ? "Dashboard" : "Get started"}
            </Link>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sage bg-sage/15 px-4 py-2 text-xs font-medium tracking-wide">
            <Sparkles size={14} />
            YOUR PERSONAL AI STYLIST
          </div>

          <h1 className="font-display text-5xl leading-[1.12] sm:text-6xl xl:text-7xl">
            Great style starts with
            <span className="italic text-[#65754d]">
              {" "}what you own.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone-500">
            Rediscover your wardrobe, create beautiful
            outfits and dress confidently every day
            with your personal AI-powered fashion stylist.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={startLink}
              className="inline-flex items-center gap-3 rounded-full bg-charcoal px-7 py-4 text-white transition hover:bg-stone-700"
            >
              Discover your style
              <ArrowRight size={18} />
            </Link>

            <a
              href="#how-it-works"
              className="rounded-full border border-stone-300 px-7 py-4 transition hover:bg-white"
            >
              How it works
            </a>
          </div>

          <p className="mt-5 text-sm text-stone-500">
            More outfit possibilities. Less wardrobe confusion.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="/images/fashion-hero.jpg"
            alt="Curated neutral fashion wardrobe"
            className="h-[450px] w-full rounded-[2rem] bg-beige object-cover lg:h-[570px]"
          />

          <div className="absolute bottom-6 left-4 flex items-center gap-4 rounded-2xl bg-white/95 p-4 shadow-lg sm:left-6">
            <div className="rounded-xl bg-sage/30 p-3">
              <Sparkles size={24} />
            </div>

            <div>
              <p className="text-sm font-semibold">
                Smart outfit styling
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Inspired by your personal style
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 bg-white px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#65754d]">
              DESIGNED FOR YOU
            </p>

            <h2 className="font-display text-4xl md:text-5xl">
              Your wardrobe, reimagined.
            </h2>

            <p className="mt-4 text-stone-500">
              Everything you need to make everyday styling
              simpler, smarter and more personal.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <motion.article
                key={feature.title}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-stone-200 bg-ivory p-7"
              >
                <div className="mb-5 inline-flex rounded-2xl bg-sage/25 p-4">
                  <feature.icon size={25} strokeWidth={1.7} />
                </div>

                <h3 className="font-display text-2xl">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-stone-500">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 px-6 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#65754d]">
              SIMPLE BY DESIGN
            </p>

            <h2 className="font-display text-4xl md:text-5xl">
              Three steps to better style.
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number}>
                <span className="font-display text-6xl text-[#84946b]">
                  {step.number}
                </span>

                <h3 className="mt-5 font-display text-2xl">
                  {step.title}
                </h3>

                <p className="mt-3 leading-relaxed text-stone-500">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[2rem] bg-sage px-6 py-16 text-center">

          <Sparkles className="mx-auto mb-5" size={32} />

          <h2 className="font-display text-4xl md:text-5xl">
            A little AI. A lot more you.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-charcoal/80">
            Discover new ways to wear the clothes you love.
            Your personal style journey starts here.
          </p>

          <Link
            to={startLink}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-charcoal px-8 py-4 text-white"
          >
            Get started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
          <Logo />

          <p className="text-sm text-stone-500">
            © {new Date().getFullYear()} StyleMate AI.
            Made for your personal style.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;