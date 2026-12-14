import { Check } from "lucide-react";

interface PreferenceSelectorProps {
  options: string[];
  selected: string[];
  onChange: (values: string[]) => void;
}

const PreferenceSelector = ({
  options,
  selected,
  onChange,
}: PreferenceSelectorProps) => {
  const toggleOption = (option: string) => {
    onChange(
      selected.includes(option)
        ? selected.filter((value) => value !== option)
        : [...selected, option]
    );
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const isSelected = selected.includes(option);

        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => toggleOption(option)}
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm transition ${
              isSelected
                ? "border-[#84946b] bg-sage/20 font-medium"
                : "border-stone-200 bg-white hover:border-sage"
            }`}
          >
            <span>{option}</span>

            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                isSelected
                  ? "border-[#84946b] bg-[#84946b] text-white"
                  : "border-stone-300"
              }`}
            >
              {isSelected && <Check size={13} />}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default PreferenceSelector;