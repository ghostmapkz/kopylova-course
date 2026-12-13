"use client";

import { Course } from "@/data/courses";

interface CourseCardProps {
  course: Course;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onSelectCourse: (course: Course, triggerEl: HTMLElement | null) => void;
}

export default function CourseCard({
  course,
  isFavorite,
  onToggleFavorite,
  onSelectCourse,
}: CourseCardProps) {
  const toneSurface: Record<Course["cardTone"], string> = {
    mint: "bg-(--color-tone-mint)",
    sand: "bg-(--color-tone-sand)",
    sky: "bg-(--color-tone-sky)",
  };

  return (
    <article
      onClick={(e) => onSelectCourse(course, e.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectCourse(course, e.currentTarget);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open details for ${course.title}`}
      className="surface-card card-enter group flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-3xl transition-all duration-200 hover:-translate-y-0.5 hover:border-(--color-primary)"
    >
      <div>
        <div className={`${toneSurface[course.cardTone]} p-5`}>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-(--color-text-main)">
              {course.badge} · {course.level}
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(course.id);
              }}
              onKeyDown={(e) => e.stopPropagation()}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? `Remove ${course.title} from saved` : `Save ${course.title}`}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all active:scale-90 ${
                isFavorite
                  ? "bg-(--color-primary) text-white hover:bg-(--color-primary-hover)"
                  : "bg-white/90 text-(--color-text-main) hover:bg-white"
              }`}
            >
              {isFavorite ? "♥" : "♡"}
            </button>
          </div>

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-(--color-text-muted) mb-1">
                {course.category}
              </p>
              <h3 className="text-lg sm:text-xl font-bold leading-snug text-(--color-text-main) transition-colors group-hover:text-(--color-primary) mb-1.5 line-clamp-2">
                {course.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 line-clamp-2">
                {course.shortDescription}
              </p>
            </div>

            <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-2xl bg-white/80 p-2">
              <img
                src={course.image}
                alt={`${course.title} illustration`}
                className="max-h-full w-auto object-contain"
              />
            </div>
          </div>
        </div>

        <div className="px-5 pt-4 pb-2 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-(--color-text-muted)">
            <span>{course.duration}</span>
            <span aria-hidden="true">•</span>
            <span>{course.modulesCount} modules</span>
            <span aria-hidden="true">•</span>
            <span>{course.lessonsCount} lessons</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-(--color-text-muted)">
            <span className="rounded-md bg-(--color-bg-subtle) px-2 py-0.5 font-medium text-(--color-text-main)">
              {course.formatLabel}
            </span>
            <span className="rounded-md bg-(--color-bg-subtle) px-2 py-0.5">
              {course.hasPractice ? "Practice tasks" : "Guided notes"}
            </span>
            <span className="rounded-md bg-(--color-bg-subtle) px-2 py-0.5">
              {course.hasCertificate ? "Certificate" : "No certificate"}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-(--color-border) px-5 py-4">
        <div>
          <span className="block text-[11px] font-medium uppercase tracking-wide text-(--color-text-muted)">
            Price
          </span>
          <span className="text-base font-bold text-(--color-text-main)">
            {course.priceKzt.toLocaleString("en-US")} ₸
          </span>
        </div>

        <span className="inline-flex items-center justify-center rounded-xl bg-(--color-secondary) px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors group-hover:bg-(--color-primary)">
          Open →
        </span>
      </div>
    </article>
  );
}
