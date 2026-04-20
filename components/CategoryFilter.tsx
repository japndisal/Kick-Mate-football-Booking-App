"use client";
import { CATEGORIES } from "@/lib/data";

interface CategoryFilterProps {
  active: string;
  onChange: (cat: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.label}
          onClick={() => onChange(cat.label)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
            active === cat.label
              ? "orange-gradient text-white shadow-lg shadow-orange-500/20"
              : "bg-[#1A1A1A] text-gray-400 hover:text-white hover:bg-[#242424] border border-[#2E2E2E]"
          }`}
        >
          <span className="text-sm">{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  );
}
