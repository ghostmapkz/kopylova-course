"use client";

import { useState, useEffect, useRef, FormEvent, RefObject } from "react";
import { Course } from "@/data/courses";

interface CourseModalProps {
  course: Course | null;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export default function CourseModal({
  course,
  isFavorite,
  onToggleFavorite,
  onClose,
  returnFocusRef,
}: CourseModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState<{ name: string; email: string } | null>(
    null
  );

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!course) return;

    setSubmittedSummary(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [course, onClose, returnFocusRef]);

  if (!course) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail) return;

    setSubmittedSummary({ name: cleanName, email: cleanEmail });
    setName("");
    setEmail("");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-5 backdrop-blur-[2px]"
    >
      <div
        ref={dialogRef}
        style={{ boxShadow: "var(--shadow-elevated)" }}
        className="modal-enter max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--color-border)] bg-white p-5 sm:p-7 text-[var(--color-text-main)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4 mb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-primary)]">
                {course.category}
              </span>
              <span className="rounded-full bg-[var(--color-bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]">
                {course.level} · {course.formatLabel}
              </span>
            </div>
            <h2 id="course-modal-title" className="text-xl sm:text-2xl font-bold text-[var(--color-text-main)]">
              {course.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close course details modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-white text-sm font-bold text-[var(--color-text-main)] transition-colors hover:bg-[var(--color-bg-subtle)] active:scale-[0.97]"
          >
            ✕
          </button>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)] mb-5">
          {course.fullDescription}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-3.5 mb-5 text-center">
          <div className="rounded-xl bg-white p-2.5">
            <span className="block text-[11px] text-[var(--color-text-muted)]">Duration</span>
            <strong className="text-sm font-bold text-[var(--color-text-main)]">{course.duration}</strong>
          </div>
          <div className="rounded-xl bg-white p-2.5">
            <span className="block text-[11px] text-[var(--color-text-muted)]">Modules</span>
            <strong className="text-sm font-bold text-[var(--color-text-main)]">
              {course.modulesCount} ({course.lessonsCount} lessons)
            </strong>
          </div>
          <div className="rounded-xl bg-white p-2.5">
            <span className="block text-[11px] text-[var(--color-text-muted)]">Includes</span>
            <strong className="text-sm font-bold text-[var(--color-text-main)]">
              {course.hasPractice ? "Practice" : "Demo"}
              {course.hasCertificate ? " + Cert" : ""}
            </strong>
          </div>
          <div className="rounded-xl bg-white p-2.5">
            <span className="block text-[11px] text-[var(--color-text-muted)]">Sample price</span>
            <strong className="text-sm font-bold text-[var(--color-primary)]">
              {course.priceKzt.toLocaleString("en-US")} ₸
            </strong>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2.5">
            Topics & skills
          </h3>
          <ul className="flex flex-wrap gap-2">
            {course.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3 py-1 text-xs font-semibold text-[var(--color-text-main)]"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-base font-bold text-[var(--color-text-main)]">
              Demo syllabus request
            </h3>
            <span className="text-xs text-[var(--color-text-muted)]">
              Local demo form — no external submission
            </span>
          </div>

          {submittedSummary ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
            >
              <p className="font-semibold mb-1">Demo request submitted</p>
              <p className="text-emerald-900">
                Recorded locally for <strong>{submittedSummary.name}</strong> ({submittedSummary.email})
                regarding <strong>{course.title}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedSummary(null)}
                className="mt-3 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                Fill again
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="modal-student-name"
                    className="block text-xs font-semibold text-[var(--color-text-main)] mb-1"
                  >
                    Your name
                  </label>
                  <input
                    id="modal-student-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Viktoriya"
                    className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2 text-sm text-[var(--color-text-main)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-student-email"
                    className="block text-xs font-semibold text-[var(--color-text-main)] mb-1"
                  >
                    Email address
                  </label>
                  <input
                    id="modal-student-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full rounded-xl border border-[var(--color-border)] bg-white px-3.5 py-2 text-sm text-[var(--color-text-main)]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  aria-pressed={isFavorite}
                  onClick={() => onToggleFavorite(course.id)}
                  className="rounded-xl border border-[var(--color-border)] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--color-text-main)] transition-colors hover:bg-[var(--color-bg-subtle)] active:scale-[0.98]"
                >
                  {isFavorite ? "♥ Saved in list" : "♡ Save course"}
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-[var(--color-primary-hover)] active:scale-[0.98]"
                >
                  Submit demo request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}