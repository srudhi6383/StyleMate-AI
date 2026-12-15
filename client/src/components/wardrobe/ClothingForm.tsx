import { useState } from "react";
import type { FormEvent } from "react";

import {
  Check,
  LoaderCircle,
  Save,
  Sparkles,
} from "lucide-react";

import toast from "react-hot-toast";

import ImageUploader from "./ImageUploader";

import {
  CATEGORIES,
  SUBCATEGORIES,
  WARDROBE_COLORS,
  PATTERNS,
  MATERIALS,
  OCCASIONS,
  SEASONS,
} from "../../constants/wardrobeOptions";

import type {
  ClothingItem,
  ClothingFormData,
} from "../../types/wardrobe.types";

interface ClothingFormProps {
  initialData?: ClothingItem;
  isLoading: boolean;
  onSubmit: (data: FormData) => Promise<void>;
}

const inputClass =
  "w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-sage focus:ring-2 focus:ring-sage/20";

const labelClass =
  "mb-2 block text-sm font-medium text-charcoal";

interface SelectFieldProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}

const SelectField = ({
  label,
  value,
  options,
  onChange,
  required,
  disabled,
}: SelectFieldProps) => (
  <label className="block">
    <span className={labelClass}>{label}</span>

    <select
      value={value}
      required={required}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value)}
      className={inputClass}
    >
      <option value="">Select {label.toLowerCase()}</option>

      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </label>
);

interface MultiSelectProps {
  options: string[];
  selected: string[];
  onChange: (value: string[]) => void;
}

const MultiSelect = ({
  options,
  selected,
  onChange,
}: MultiSelectProps) => (
  <div className="flex flex-wrap gap-2">
    {options.map((option) => {
      const active = selected.includes(option);

      return (
        <button
          key={option}
          type="button"
          aria-pressed={active}
          onClick={() =>
            onChange(
              active
                ? selected.filter((value) => value !== option)
                : [...selected, option]
            )
          }
          className={`flex items-center gap-1 rounded-full border px-4 py-2 text-sm transition ${
            active
              ? "border-sage bg-sage/20"
              : "border-stone-200 bg-white hover:border-sage"
          }`}
        >
          {active && <Check size={14} />}
          {option}
        </button>
      );
    })}
  </div>
);

const ClothingForm = ({
  initialData,
  isLoading,
  onSubmit,
}: ClothingFormProps) => {
  const [file, setFile] = useState<File | null>(null);

  const [form, setForm] = useState<ClothingFormData>({
    name: initialData?.name ?? "",
    description: initialData?.description ?? "",
    category: initialData?.category ?? "",
    subcategory: initialData?.subcategory ?? "",
    colors: initialData?.colors ?? [],
    pattern: initialData?.pattern ?? "Solid",
    material: initialData?.material ?? "Unknown",
    occasions: initialData?.occasions ?? [],
    seasons: initialData?.seasons ?? ["All seasons"],
    brand: initialData?.brand ?? "",
  });

  const updateField = <K extends keyof ClothingFormData,>(
    key: K,
    value: ClothingFormData[K]
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const toggleColor = (color: string) => {
    if (form.colors.includes(color)) {
      updateField(
        "colors",
        form.colors.filter((value) => value !== color)
      );
      return;
    }

    if (form.colors.length >= 5) {
      toast.error("You can select up to 5 colours");
      return;
    }

    updateField("colors", [...form.colors, color]);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isLoading) return;

    if (!file && !initialData?.image.url) {
      toast.error("Please upload a clothing image");
      return;
    }

    if (form.name.trim().length < 2) {
      toast.error("Please enter a valid clothing name");
      return;
    }

    if (!form.category || !form.subcategory) {
      toast.error("Please select category and subcategory");
      return;
    }

    if (form.colors.length === 0) {
      toast.error("Please select at least one colour");
      return;
    }

    const data = new FormData();

    if (file) {
      data.append("image", file);
    }

    Object.entries(form).forEach(([key, value]) => {
      data.append(
        key,
        Array.isArray(value)
          ? JSON.stringify(value)
          : value.trim()
      );
    });

    await onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid items-start gap-6 xl:grid-cols-[1fr_1.4fr]"
    >
      <section className="rounded-2xl border border-stone-200 bg-white p-5">

        <h2 className="mb-5 font-display text-xl font-semibold">
          Clothing photograph
        </h2>

        <ImageUploader
          file={file}
          onChange={setFile}
          existingImage={initialData?.image.url}
        />

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-sage/40 bg-sage/10 p-4">
          <Sparkles size={20} className="shrink-0" />

          <div>
            <p className="text-sm font-medium">
              AI clothing recognition
            </p>

            <p className="mt-1 text-xs text-stone-500">
              Coming soon — automatically identify colours,
              categories and patterns from your photograph.
            </p>
          </div>
        </div>

      </section>

      <section className="space-y-6 rounded-2xl border border-stone-200 bg-white p-5 md:p-7">

        <h2 className="font-display text-xl font-semibold">
          Clothing details
        </h2>

        <label className="block">
          <span className={labelClass}>Clothing name *</span>

          <input
            value={form.name}
            onChange={(event) =>
              updateField("name", event.target.value)
            }
            placeholder="e.g. White linen shirt"
            required
            maxLength={100}
            className={inputClass}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">

          <SelectField
            label="Category"
            value={form.category}
            options={CATEGORIES}
            required
            onChange={(value) =>
              setForm((previous) => ({
                ...previous,
                category: value,
                subcategory: "",
              }))
            }
          />

          <SelectField
            label="Subcategory"
            value={form.subcategory}
            options={SUBCATEGORIES[form.category] ?? []}
            disabled={!form.category}
            required
            onChange={(value) =>
              updateField("subcategory", value)
            }
          />

        </div>

        <div>
          <p className={labelClass}>
            Colours * ({form.colors.length}/5)
          </p>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">

            {WARDROBE_COLORS.map((color) => {
              const active = form.colors.includes(color.name);

              return (
                <button
                  type="button"
                  key={color.name}
                  aria-pressed={active}
                  onClick={() => toggleColor(color.name)}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                      active
                        ? "ring-2 ring-sage ring-offset-2"
                        : "border-stone-200"
                    }`}
                    style={{ background: color.hex }}
                  >
                    {active && (
                      <Check
                        size={16}
                        className="rounded-full bg-white p-0.5 text-charcoal"
                      />
                    )}
                  </span>

                  <span className="text-xs text-stone-500">
                    {color.name}
                  </span>
                </button>
              );
            })}

          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          <SelectField
            label="Pattern"
            value={form.pattern}
            options={PATTERNS}
            required
            onChange={(value) =>
              updateField("pattern", value)
            }
          />

          <SelectField
            label="Material"
            value={form.material}
            options={MATERIALS}
            required
            onChange={(value) =>
              updateField("material", value)
            }
          />

        </div>

        <div>
          <p className={labelClass}>Suitable occasions</p>

          <MultiSelect
            options={OCCASIONS}
            selected={form.occasions}
            onChange={(value) =>
              updateField("occasions", value)
            }
          />
        </div>

        <div>
          <p className={labelClass}>Suitable seasons</p>

          <MultiSelect
            options={SEASONS}
            selected={form.seasons}
            onChange={(value) => {
              if (
                value.includes("All seasons") &&
                !form.seasons.includes("All seasons")
              ) {
                updateField("seasons", ["All seasons"]);
              } else {
                updateField(
                  "seasons",
                  value.length > 1
                    ? value.filter((season) => season !== "All seasons")
                    : value
                );
              }
            }}
          />
        </div>

        <label className="block">
          <span className={labelClass}>Brand (optional)</span>

          <input
            value={form.brand}
            maxLength={100}
            onChange={(event) =>
              updateField("brand", event.target.value)
            }
            placeholder="e.g. H&M, Zudio"
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className={labelClass}>
            Description (optional)
          </span>

          <textarea
            value={form.description}
            maxLength={500}
            rows={4}
            onChange={(event) =>
              updateField("description", event.target.value)
            }
            placeholder="Anything special about this clothing item..."
            className={`${inputClass} resize-none`}
          />

          <span className="mt-1 block text-right text-xs text-stone-400">
            {form.description.length}/500
          </span>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-charcoal px-6 py-4 font-medium text-white transition hover:bg-stone-700 disabled:opacity-60"
        >
          {isLoading ? (
            <LoaderCircle size={20} className="animate-spin" />
          ) : (
            <Save size={20} />
          )}

          {isLoading
            ? "Saving clothing..."
            : initialData
              ? "Save changes"
              : "Add to wardrobe"}
        </button>

      </section>
    </form>
  );
};

export default ClothingForm;