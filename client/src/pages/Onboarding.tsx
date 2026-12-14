import { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  LoaderCircle,
  Palette,
  Shirt,
  Target,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import Logo from "../components/common/Logo";
import PreferenceSelector from "../components/profile/PreferenceSelector";

import {
  useAppDispatch,
  useAppSelector,
} from "../app/hooks";

import { setCredentials } from "../features/auth/authSlice";
import { useUpdatePreferencesMutation } from "../features/user/userApi";

import {
  STYLE_OPTIONS,
  COLOR_OPTIONS,
  CLOTHING_OPTIONS,
  GOAL_OPTIONS,
} from "../constants/styleOptions";

import type { Preferences } from "../types/auth.types";

const steps = [
  {
    title: "What's your personal style?",
    description:
      "Choose the fashion styles that feel most like you.",
    icon: Sparkles,
    field: "styles",
  },
  {
    title: "Which colours do you love?",
    description:
      "Choose the colours you enjoy wearing.",
    icon: Palette,
    field: "favoriteColors",
  },
  {
    title: "What do you love wearing?",
    description:
      "Select your favourite clothing categories.",
    icon: Shirt,
    field: "clothingPreferences",
  },
  {
    title: "What are your styling goals?",
    description:
      "Tell us what you want to achieve with StyleMate AI.",
    icon: Target,
    field: "stylingGoals",
  },
] as const;

const Onboarding = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const user = useAppSelector(
    (state) => state.auth.user
  );

  const [step, setStep] = useState(0);

  const [preferences, setPreferences] =
    useState<Preferences>(() => ({
      styles: user?.preferences?.styles ?? [],
      favoriteColors:
        user?.preferences?.favoriteColors ?? [],
      clothingPreferences:
        user?.preferences?.clothingPreferences ?? [],
      stylingGoals:
        user?.preferences?.stylingGoals ?? [],
    }));

  const [updatePreferences, { isLoading }] =
    useUpdatePreferencesMutation();

  const currentStep = steps[step];

  const StepIcon = currentStep.icon;

  const canContinue =
    preferences[currentStep.field].length > 0;

  const updateSelection = (
    field: keyof Preferences,
    values: string[]
  ) => {
    setPreferences((previous) => ({
      ...previous,
      [field]: values,
    }));
  };

  const toggleColor = (color: string) => {
    setPreferences((previous) => ({
      ...previous,
      favoriteColors:
        previous.favoriteColors.includes(color)
          ? previous.favoriteColors.filter(
              (value) => value !== color
            )
          : [...previous.favoriteColors, color],
    }));
  };

  const handleContinue = async () => {
    if (!canContinue || isLoading) return;

    if (step < steps.length - 1) {
      setStep((previous) => previous + 1);
      return;
    }

    try {
      const response = await updatePreferences(
        preferences
      ).unwrap();

      dispatch(setCredentials(response.user));

      toast.success("Your style profile is ready!");

      navigate("/dashboard", { replace: true });
    } catch (error) {
      const err = error as {
        data?: { message?: string };
      };

      toast.error(
        err.data?.message ||
          "Unable to save your preferences"
      );
    }
  };

  return (
    <main className="min-h-screen bg-ivory px-5 py-8">

      <div className="mx-auto max-w-3xl">

        <header className="mb-10 flex items-center justify-between gap-4">
          <Logo />

          <span className="text-sm text-stone-500">
            Step {step + 1} of {steps.length}
          </span>
        </header>

        {/* Progress bar */}
        <div className="mb-10 flex gap-2">
          {steps.map((item, index) => (
            <div
              key={item.field}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                index <= step
                  ? "bg-[#84946b]"
                  : "bg-stone-200"
              }`}
            />
          ))}
        </div>

        <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm md:p-10">

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mb-6 inline-flex rounded-2xl bg-sage/25 p-4">
                <StepIcon size={30} strokeWidth={1.7} />
              </div>

              <h1 className="font-display text-3xl leading-tight md:text-4xl">
                {currentStep.title}
              </h1>

              <p className="mt-3 text-stone-500">
                {currentStep.description}
              </p>

              <p className="mt-2 text-xs text-stone-400">
                You can select multiple options.
              </p>

              <div className="mt-8">

                {step === 0 && (
                  <PreferenceSelector
                    options={STYLE_OPTIONS}
                    selected={preferences.styles}
                    onChange={(values) =>
                      updateSelection("styles", values)
                    }
                  />
                )}

                {step === 1 && (
                  <div className="grid grid-cols-3 gap-5 sm:grid-cols-4">

                    {COLOR_OPTIONS.map((color) => {
                      const selected =
                        preferences.favoriteColors.includes(
                          color.name
                        );

                      return (
                        <button
                          key={color.name}
                          type="button"
                          aria-pressed={selected}
                          onClick={() =>
                            toggleColor(color.name)
                          }
                          className="flex flex-col items-center gap-3"
                        >
                          <span
                            style={{
                              backgroundColor: color.hex,
                            }}
                            className={`relative flex h-16 w-16 items-center justify-center rounded-full border border-stone-200 transition sm:h-20 sm:w-20 ${
                              selected
                                ? "ring-2 ring-[#84946b] ring-offset-4"
                                : "hover:scale-105"
                            }`}
                          >
                            {selected && (
                              <span className="rounded-full bg-white p-1.5 text-charcoal shadow-sm">
                                <Check size={16} />
                              </span>
                            )}
                          </span>

                          <span className="text-sm">
                            {color.name}
                          </span>
                        </button>
                      );
                    })}

                  </div>
                )}

                {step === 2 && (
                  <PreferenceSelector
                    options={CLOTHING_OPTIONS}
                    selected={
                      preferences.clothingPreferences
                    }
                    onChange={(values) =>
                      updateSelection(
                        "clothingPreferences",
                        values
                      )
                    }
                  />
                )}

                {step === 3 && (
                  <PreferenceSelector
                    options={GOAL_OPTIONS}
                    selected={preferences.stylingGoals}
                    onChange={(values) =>
                      updateSelection(
                        "stylingGoals",
                        values
                      )
                    }
                  />
                )}

              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-stone-100 pt-6">

            <button
              type="button"
              disabled={step === 0 || isLoading}
              onClick={() =>
                setStep((previous) => previous - 1)
              }
              className="flex items-center gap-2 rounded-xl border border-stone-200 px-5 py-3 text-sm disabled:opacity-40"
            >
              <ArrowLeft size={17} />
              Back
            </button>

            <button
              type="button"
              disabled={!canContinue || isLoading}
              onClick={handleContinue}
              className="flex items-center gap-2 rounded-xl bg-charcoal px-6 py-3 text-sm text-white transition hover:bg-stone-700 disabled:opacity-40"
            >
              {isLoading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                  Saving...
                </>
              ) : (
                <>
                  {step === steps.length - 1
                    ? "Complete profile"
                    : "Continue"}

                  <ArrowRight size={17} />
                </>
              )}
            </button>

          </div>

        </section>

        <p className="mt-6 text-center text-xs text-stone-500">
          You can always change your preferences
          from your profile.
        </p>

      </div>

    </main>
  );
};

export default Onboarding;