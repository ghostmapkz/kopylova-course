"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { COURSES, FAQ_ITEMS, Course, CourseCategory, CourseLevel } from "@/data/courses";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import CourseCard from "@/components/CourseCard";
import CourseModal from "@/components/CourseModal";
import BenefitsSwipe from "@/components/BenefitsSwipe";
import FaqAccordion from "@/components/FaqAccordion";

const STORAGE_KEY = "kopylova_course_saved_ids_v1";
const DEFAULT_SAVED_IDS: number[] = [];

function DoodleStar({ className = "h-7 w-7 text-[#1b1d21]" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      className={className}
    >
      <path
        d="M24 4L27.5 18.5L43 16L30.5 25.5L38 40L24 30.5L10 40L17.5 25.5L5 16L20.5 18.5L24 4Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DoodleSpark({ className = "h-5 w-5 text-[#d95d24]" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <path
        d="M16 3V29M3 16H29M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | CourseCategory>("All");
  const [selectedLevel, setSelectedLevel] = useState<"All" | CourseLevel>("All");
  const [favoriteIds, setFavoriteIds] = useState<number[]>(DEFAULT_SAVED_IDS);
  const [storageReady, setStorageReady] = useState(false);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  const modalTriggerRef = useRef<HTMLElement | null>(null);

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
      // Ignore storage errors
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

  const handleOpenCourse = (course: Course, triggerEl: HTMLElement | null) => {
    modalTriggerRef.current = triggerEl;
    setActiveCourse(course);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header favoritesCount={favoriteIds.length} />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-(--color-border) bg-dot-paper py-10 sm:py-16">
          <div className="page-container relative">
            <DoodleStar className="hidden sm:block doodle-float absolute -top-4 left-2 h-6 w-6 text-(--color-primary)" />

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-(--color-text-main) leading-[1.14] mb-4">
                  Kopylova Course —{" "}
                  <span className="marker-underline">web &amp; UI tracks</span> that make sense
                </h1>
                <p className="text-base sm:text-lg text-(--color-text-muted) max-w-xl mb-7">
                  Practical courses on layouts, React and TypeScript, Figma UI and everyday
                  workflow tools — no fluff, straight to building real screens.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#catalog"
                    className="inline-flex items-center gap-2 justify-center rounded-xl bg-(--color-primary) px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-(--color-primary-hover) active:scale-[0.98]"
                  >
                    <span>Browse 10 courses</span>
                    <span aria-hidden="true">✦</span>
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center justify-center rounded-xl border border-(--color-border) bg-white px-5 py-3 text-sm font-semibold text-(--color-text-main) transition-colors hover:bg-(--color-bg-subtle)"
                  >
                    About the project
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative flex justify-center">
                <DoodleStar className="doodle-float absolute top-2 left-4 sm:left-10 h-9 w-9 text-[#1b1d21]" />
                <DoodleSpark className="doodle-float-delayed absolute top-8 right-6 sm:right-12 h-6 w-6 text-(--color-primary)" />
                <DoodleStar className="doodle-float-delayed absolute bottom-6 left-2 sm:left-8 h-11 w-11 text-[#1b1d21]" />
                <DoodleSpark className="doodle-float absolute bottom-10 right-4 sm:right-10 h-5 w-5 text-[#1b1d21]" />

                <img
                  src="/hero-dog.png"
                  alt="Golden retriever in glasses sitting at a desk with a monitor showing Paint sketches and a plush toy"
                  className="relative z-10 max-h-[400px] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="catalog" className="section-block bg-white border-b border-(--color-border)">
          <div className="page-container">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-1.5">
                  <span className="marker-underline">All courses</span>
                </h2>
                <p className="text-sm sm:text-base text-(--color-text-muted)">
                  Click any card to open full course details, or save it to your list.
                </p>
              </div>
              <DoodleStar className="hidden sm:block doodle-float h-8 w-8 shrink-0 text-(--color-primary)" />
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
                  Nothing matched that search or filter combination. Reset filters to see all 10
                  courses.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-xl bg-(--color-primary) px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--color-primary-hover) active:scale-[0.98]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <section
          id="favorites"
          className="section-block border-b border-(--color-border) bg-dot-paper"
        >
          <div className="page-container">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-1">
                    Saved courses
                  </h2>
                  <p className="text-sm text-(--color-text-muted)">
                    Saved right in your browser so your list stays after refresh.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-(--color-border) bg-white px-3.5 py-1 text-xs font-bold text-(--color-primary)">
                <span aria-hidden="true">✦</span>
                <span>{savedCourses.length} saved</span>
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
              <div className="surface-card relative rounded-3xl p-8 sm:p-10 text-center">
                <DoodleSpark className="doodle-float absolute top-5 right-6 h-5 w-5 text-(--color-primary)" />
                <div
                  aria-hidden="true"
                  className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-(--color-accent-soft) text-xl font-bold text-(--color-primary)"
                >
                  ♡
                </div>
                <h3 className="text-lg font-bold text-(--color-text-main) mb-1.5">
                  No saved courses yet
                </h3>
                <p className="text-sm text-(--color-text-muted) max-w-md mx-auto mb-5">
                  Tap the heart on any course card to keep it here for later.
                </p>
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-(--color-primary-hover)"
                >
                  Browse courses
                </a>
              </div>
            )}
          </div>
        </section>

        <section id="about" className="section-block bg-white border-b border-(--color-border)">
          <div className="page-container">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                About Kopylova Course
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                A student web design and frontend catalogue built around clear interfaces and
                hands-on skills.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <article className="surface-card rounded-3xl p-6 transition-transform duration-200 hover:-rotate-1">
                <span className="inline-block rounded-full bg-(--color-tone-mint) px-3 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  ✦ 01
                </span>
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  What is Kopylova Course?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  A collection of 10 structured tracks covering web design, frontend engineering,
                  UI/UX and practical AI workflows with transparent durations, modules and prices in
                  tenge.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6 transition-transform duration-200 hover:rotate-1">
                <span className="inline-block rounded-full bg-(--color-tone-sand) px-3 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  ✦ 02
                </span>
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  Who are our courses for?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Built for beginners learning how pages, grids and components fit together, as well
                  as learners leveling up in React, TypeScript and interface polish.
                </p>
              </article>

              <article className="surface-card rounded-3xl p-6 transition-transform duration-200 hover:-rotate-1">
                <span className="inline-block rounded-full bg-(--color-tone-sky) px-3 py-1 text-xs font-bold text-(--color-text-main) mb-3">
                  ✦ 03
                </span>
                <h3 className="text-lg font-bold text-(--color-text-main) mb-2">
                  How does learning work?
                </h3>
                <p className="text-sm leading-relaxed text-(--color-text-muted)">
                  Browse by topic or skill level, save favorite tracks, open any card for full
                  details and request a syllabus overview in a couple of clicks.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          id="benefits"
          className="section-block bg-dot-paper border-b border-(--color-border)"
        >
          <div className="page-container">
            <div className="relative text-center max-w-2xl mx-auto mb-8">
              <DoodleStar className="hidden sm:block doodle-float-delayed absolute -top-2 left-8 h-7 w-7 text-[#1b1d21]" />
              <DoodleSpark className="hidden sm:block doodle-float absolute top-1 right-10 h-5 w-5 text-(--color-primary)" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                Benefits
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                Swipe or use the arrows to flip through the main highlights.
              </p>
            </div>

            <BenefitsSwipe />
          </div>
        </section>

        <section id="faq" className="section-block bg-white">
          <div className="page-container">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-(--color-text-main) mb-2">
                Asked questions
              </h2>
              <p className="text-sm sm:text-base text-(--color-text-muted)">
                Open any question you need — each item toggles independently.
              </p>
            </div>
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>
      </main>

      <footer className="border-t border-(--color-border) bg-(--color-bg-page) py-7">
        <div className="page-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-(--color-text-muted)">
          <p>
            2026 <strong className="font-semibold text-(--color-text-main)">Kopylova Course</strong>{" "}
            · Viktoriya Kopylova ✦
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#catalog"
              className="transition-colors hover:text-(--color-primary)"
            >
              Courses
            </a>
            <a
              href="#about"
              className="transition-colors hover:text-(--color-primary)"
            >
              About
            </a>
            <a
              href="https://github.com/ghostmapkz/kopylova-course"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-(--color-primary) underline hover:text-(--color-primary-hover)"
            >
              GitHub
            </a>
            <a
              href="#top"
              className="transition-colors hover:text-(--color-primary)"
            >
              Top ↑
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
