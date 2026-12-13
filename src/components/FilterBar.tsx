"use client";

import { CATEGORIES, LEVELS, CourseCategory, CourseLevel } from "@/data/courses";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: "All" | CourseCategory;
  onCategoryChange: (category: "All" | CourseCategory) => void;
  selectedLevel: "All" | CourseLevel;
  onLevelChange: (level: "All" | CourseLevel) => void;
  totalFound: number;
  totalCourses: number;
  onResetFilters: () => void;
}

export default function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  totalFound,
  totalCourses,
  onResetFilters,
}: FilterBarProps) {
  const hasQuery = searchQuery.trim().length > 0;
  const hasFilters = hasQuery || selectedCategory !== "All" || selectedLevel !== "All";

  return (
    <div className="surface-card mb-8 rounded-3xl p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end mb-5">
        <div className="lg:col-span-8">
          <label
            htmlFor="course-search-input"
            className="block text-xs font-semibold uppercase tracking-wider text-(--color-text-muted) mb-1.5"
          >
            Search by course title, summary or skill
          </label>
          <div className="relative flex items-center">
            <input
              id="course-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Next.js, Figma, grids, state..."
              className={`w-full rounded-xl border bg-(--color-bg-page) py-2.5 pl-4 text-sm text-(--color-text-main) placeholder:text-(--color-text-muted) transition-colors ${
                hasQuery
                  ? "border-(--color-primary) pr-20 bg-white"
                  : "border-(--color-border) pr-4 hover:border-slate-300"
              }`}
            />
            {hasQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search query"
                className="absolute right-2 rounded-lg bg-(--color-bg-subtle) px-2.5 py-1 text-xs font-semibold text-(--color-text-main) transition-colors hover:bg-slate-200 active:scale-[0.97]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-4">
          <label
            htmlFor="course-level-select"
            className="block text-xs font-semibold uppercase tracking-wider text-(--color-text-muted) mb-1.5"
          >
            Difficulty level
          </label>
          <select
            id="course-level-select"
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value as "All" | CourseLevel)}
            className="w-full rounded-xl border border-(--color-border) bg-(--color-bg-page) px-3.5 py-2.5 text-sm font-medium text-(--color-text-main) transition-colors hover:border-slate-300"
          >
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {level === "All" ? "All levels" : level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-(--color-border) pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(category)}
                className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all active:scale-[0.98] ${
                  active
                    ? "bg-(--color-primary) text-white shadow-xs"
                    : "border border-(--color-border) bg-white text-(--color-text-main) hover:border-(--color-primary) hover:bg-(--color-accent-soft) hover:text-(--color-primary)"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 text-xs sm:text-sm text-(--color-text-muted)">
          <span role="status" aria-live="polite">
            Showing <strong className="font-bold text-(--color-text-main)">{totalFound}</strong>{" "}
            of <strong className="font-bold text-(--color-text-main)">{totalCourses}</strong>
          </span>

          <button
            type="button"
            disabled={!hasFilters}
            onClick={onResetFilters}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
              hasFilters
                ? "text-(--color-primary) underline hover:text-(--color-primary-hover) active:scale-[0.98]"
                : "cursor-not-allowed text-slate-400"
            }`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
