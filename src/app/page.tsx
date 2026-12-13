"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { COURSES, CATEGORIES, FAQ_ITEMS } from "@/data/courses";
import type {
  Course,
  CourseCategory,
  CourseLevel,
  AudienceMode,
} from "@/data/courses";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import CourseCard from "@/components/CourseCard";
import CourseModal from "@/components/CourseModal";
import FaqAccordion from "@/components/FaqAccordion";

const STORAGE_KEY = "kopylova_course_saved_ids_v1";
const DEFAULT_SAVED_IDS: number[] = [];

export default function HomePage() {
  const [audience, setAudience] = useState<AudienceMode>("Students");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | CourseCategory>("All");
  const [selectedLevel, setSelectedLevel] = useState<"All" | CourseLevel>("All");
  const [favoriteIds, setFavoriteIds] = useState<number[]>(DEFAULT_SAVED_IDS);
  const [storageReady, setStorageReady] = useState(false);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  const modalTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const validIds = parsed.filter(
            (id): id is number =>
              typeof id === "number" && COURSES.some((course) => course.id === id)
          );
          setFavoriteIds(validIds);
        }
      }
    } catch {
      setFavoriteIds(DEFAULT_SAVED_IDS);
    } finally {
      setStorageReady(true);
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }, [favoriteIds, storageReady]);

  const filteredCourses = useMemo(() => {
    return COURSES.filter((course) => {
      const matchCat = selectedCategory === "All" || course.category === selectedCategory;
      const matchLvl = selectedLevel === "All" || course.level === selectedLevel;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        q === "" ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.skills.some((s) => s.toLowerCase().includes(q));

      return matchCat && matchLvl && matchSearch;
    });
  }, [searchQuery, selectedCategory, selectedLevel]);

  const savedCourses = useMemo(() => {
    return COURSES.filter((c) => favoriteIds.includes(c.id));
  }, [favoriteIds]);

  const handleToggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedLevel("All");
  };

  const handleOpenCourse = (course: Course, triggerEl: HTMLButtonElement | null) => {
    modalTriggerRef.current = triggerEl;
    setActiveCourse(course);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header favoritesCount={favoriteIds.length} />

      <main className="flex-1">
        <section className="border-b border-(--color-border) bg-white py-10 sm:py-16">
          <div className="page-container">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 mb-10">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center rounded-full bg-(--color-accent-soft) px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-(--color-primary) mb-4">
                  Course Catalogue · Demo Edition
                </p>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(--color-text-main) leading-[1.12] mb-4">
                  Build practical web &amp; UI skills step by step
                </h1>
                <p className="text-base sm:text-lg text-(--color-text-muted) max-w-2xl mb-6">
                  Browse sample courses in web design, React and TypeScript, UI/UX prototyping and AI
                  workflows. Filter tracks, save favorites and inspect syllabus details.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-(--color-primary-hover) active:scale-[0.98]"
                  >
                    Browse 10 courses
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center rounded-xl border border-(--color-border) bg-white px-5 py-3 text-sm font-semibold text-(--color-text-main) transition-colors hover:bg-(--color-bg-page)"
                  >
                    How it works
                  </a>
                </div>

                <div className="mb-4">
                  <label htmlFor="hero-quick-search" className="sr-only">
                    Quick search courses
                  </label>
                  <input
                    id="hero-quick-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Quick search: Next.js, Figma, grids..."
                    className="w-full rounded-xl border border-(--color-border) bg-(--color-bg-page) px-4 py-2.5 text-sm text-(--color-text-main) placeholder:text-(--color-text-muted) transition-colors focus:bg-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.slice(1).map((category) => (
                      <a
                        key={category}
                        href="#catalog"
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
                          selectedCategory === category
                            ? "border-(--color-primary) bg-(--color-accent-soft) text-(--color-primary)"
                            : "border-(--color-border) bg-white text-(--color-text-muted) hover:border-slate-300 hover:text-(--color-text-main)"
                        }`}
                      >
                        {category}
                      </a>
                    ))}
                  </div>

                  <div
                    role="group"
                    aria-label="Audience note view"
                    className="inline-flex items-center gap-1 rounded-full border border-(--color-border) bg-(--color-bg-page) p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={audience === "Students"}
                      onClick={() => setAudience("Students")}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all active:scale-[0.98] ${
                        audience === "Students"
                          ? "bg-(--color-secondary) text-white"
                          : "text-(--color-text-muted) hover:text-(--color-text-main)"
                      }`}
                    >
                      Students view
                    </button>
                    <button
                      type="button"
                      aria-pressed={audience === "Teams"}
                      onClick={() => setAudience("Teams")}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all active:scale-[0.98] ${
                        audience === "Teams"
                          ? "bg-(--color-secondary) text-white"
                          : "text-(--color-text-muted) hover:text-(--color-text-main)"
                      }`}
                    >
                      Teams view
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-(--color-border) bg-(--color-tone-sky) p-4 sm:p-6">
                  <img
                    src="/hero-art.svg"
                    alt="Course card layout preview showing syllabus blocks and action button"
                    className="w-full rounded-2xl"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-3xl bg-(--color-tone-mint) p-6">
                <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-(--color-text-main) mb-3">
                  Design &amp; Grids
                </span>
                <h2 className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  Visual &amp; Layout Tracks
                </h2>
                <p className="text-sm text-slate-700">
                  {audience === "Students"
                    ? "Sample tracks on spacing, typography scales and responsive grids for early portfolio pieces."
                    : "Sample tracks on consistent card grids, tokens and clean interface hierarchy."}
                </p>
              </div>

              <div className="rounded-3xl bg-(--color-tone-sand) p-6">
                <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-(--color-text-main) mb-3">
                  Frontend &amp; State
                </span>
                <h2 className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  React &amp; TypeScript
                </h2>
                <p className="text-sm text-slate-700">
                  {audience === "Students"
                    ? "Sample tracks focused on components, filtering, saved items and modal interactions."
                    : "Sample tracks focused on modular UI components, typed props and predictable state."}
                </p>
              </div>

              <div className="rounded-3xl bg-(--color-tone-sky) p-6">
                <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-(--color-text-main) mb-3">
                  UI/UX &amp; AI Tools
                </span>
                <h2 className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  Prototypes &amp; Workflows
                </h2>
                <p className="text-sm text-slate-700">
                  {audience === "Students"
                    ? "Sample tracks on Figma flows, accessibility basics and structured study routines."
                    : "Sample tracks on fast prototyping, usability checks and clear team handoffs."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-block border-b border-(--color-border) bg-(--color-bg-page)">
          <div className="page-container">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                About Kopylova Course
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                A demo course catalogue built for a web design course to organize sample learning
                tracks in one clear interface.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <article className="surface-card rounded-3xl p-6">
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  What is Kopylova Course?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  An interactive demo catalogue presenting 10 sample courses across web design,
                  frontend, UI/UX and AI workflows with illustrative durations and KZT prices.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6">
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  Who are our courses for?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Designed around beginners building foundational web and UI skills, as well as
                  intermediate learners exploring React, TypeScript and interface structure.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6">
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  How does learning work?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Visitors can filter sample tracks by category and level, save items to local
                  storage and open a detail modal with module counts and a demo request form.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="catalog" className="section-block bg-white border-b border-(--color-border)">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-1.5">
                  Course catalogue
                </h2>
                <p className="text-sm sm:text-base text-(--color-text-muted)">
                  Sample course cards with module counts, format tags, KZT pricing and filters.
                </p>
              </div>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              totalFound={filteredCourses.length}
              totalCourses={COURSES.length}
              onResetFilters={handleResetFilters}
            />

            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isFavorite={favoriteIds.includes(course.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectCourse={handleOpenCourse}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-(--color-bg-page) p-10 text-center">
                <p className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  No matching courses found
                </p>
                <p className="text-sm text-(--color-text-muted) max-w-md mx-auto mb-5">
                  Your current search text or category/level filter returned zero tracks. Reset
                  filters to view all 10 sample courses.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-xl bg-(--color-primary) px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--color-primary-hover) active:scale-[0.98]"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="favorites" className="section-block border-b border-(--color-border) bg-(--color-bg-page)">
          <div className="page-container">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-1">
                  Saved courses
                </h2>
                <p className="text-sm text-(--color-text-muted)">
                  Persisted locally in your browser so your selection stays after refresh.
                </p>
              </div>
              <span className="rounded-full bg-(--color-accent-soft) px-3.5 py-1 text-xs font-bold text-(--color-primary)">
                {savedCourses.length} saved
              </span>
            </div>

            {savedCourses.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {savedCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    isFavorite={true}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectCourse={handleOpenCourse}
                  />
                ))}
              </div>
            ) : (
              <div className="surface-card rounded-3xl p-8 sm:p-10 text-center">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-(--color-accent-soft) text-xl font-bold text-(--color-primary)"
                >
                  ♡
                </div>
                <h3 className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  Your saved list is empty
                </h3>
                <p className="text-sm text-(--color-text-muted) max-w-md mx-auto mb-5">
                  Save any course card with the heart icon to compare its duration, modules and
                  sample price here.
                </p>
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--color-primary-hover)"
                >
                  Go to catalogue
                </a>
              </div>
            )}
          </div>
        </section>

        <section id="benefits" className="section-block bg-white border-b border-(--color-border)">
          <div className="page-container">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                Platform benefits
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                Key strengths of the catalogue structure and sample learning tracks.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <article className="surface-card rounded-3xl p-6">
                <span className="inline-block rounded-lg bg-(--color-tone-mint) px-2.5 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  01
                </span>
                <h3 className="text-base font-bold text-(--color-text-main) mb-2">
                  Practical learning
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Tracks highlight hands-on exercises, layout blocks and interactive UI examples
                  rather than theory alone.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6">
                <span className="inline-block rounded-lg bg-(--color-tone-sand) px-2.5 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  02
                </span>
                <h3 className="text-base font-bold text-(--color-text-main) mb-2">
                  Flexible learning paths
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Combine category filters, difficulty levels and keyword search to explore topics in
                  the order that fits you.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6">
                <span className="inline-block rounded-lg bg-(--color-tone-sky) px-2.5 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  03
                </span>
                <h3 className="text-base font-bold text-(--color-text-main) mb-2">
                  Portfolio-oriented projects
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Sample course briefs center on tangible deliverables such as landing grids, UI
                  kits and React interfaces.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6">
                <span className="inline-block rounded-lg bg-(--color-accent-soft) px-2.5 py-1 text-xs font-bold text-(--color-primary) mb-3">
                  04
                </span>
                <h3 className="text-base font-bold text-(--color-text-main) mb-2">
                  Beginner-friendly programs
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Clear labels mark beginner tracks so newcomers can start with core layout and
                  styling fundamentals.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="faq" className="section-block bg-(--color-bg-page)">
          <div className="page-container">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                Frequently asked questions
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                Details on the demo catalogue, saved items and request form.
              </p>
            </div>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>
      </main>

      <footer className="border-t border-(--color-border) bg-white py-7">
        <div className="page-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-(--color-text-muted)">
          <p>
            2026 <strong className="font-semibold text-(--color-text-main)">Kopylova Course</strong>{" "}
            · Viktoriya Kopylova · Sample catalogue data
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-(--color-text-main)">
              About
            </a>
            <a
              href="https://github.com/ghostmapkz/kopylova-course"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-(--color-primary) underline hover:text-(--color-primary-hover)"
            >
              GitHub Repository
            </a>
            <a href="#top" className="hover:text-(--color-text-main)">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
      <CourseModal
        course={activeCourse}
        isFavorite={activeCourse ? favoriteIds.includes(activeCourse.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setActiveCourse(null)}
        returnFocusRef={modalTriggerRef}
      />
    </div>
  );
}
