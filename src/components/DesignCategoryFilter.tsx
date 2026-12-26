"use client";

export interface DesignCategoryOption {
  id: string;
  label: string;
}

export function DesignCategoryFilter({
  categories,
  value,
  onChange,
  ariaLabel,
  selectedLabel,
}: {
  categories: DesignCategoryOption[];
  value: string;
  onChange: (category: string) => void;
  ariaLabel: string;
  selectedLabel: string;
}) {
  return (
    <div
      className="flex gap-2 overflow-x-auto pb-1"
      role="group"
      aria-label={ariaLabel}
    >
      {categories.map((category) => {
        const selected = category.id === value;
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(category.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              selected
                ? "border-[#783B43] bg-[#783B43] text-[#F3E8D2]"
                : "border-[#795C43]/25 bg-[#F7EFE0]/70 text-[#5C4534] hover:border-[#783B43]/50"
            }`}
          >
            {category.label}
          </button>
        );
      })}
      <span className="shrink-0 self-center text-xs text-[#795C43]">
        {selectedLabel}
      </span>
    </div>
  );
}
