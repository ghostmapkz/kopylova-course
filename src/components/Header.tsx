"use client";

import { useState } from "react";

interface HeaderProps {
  favoritesCount: number;
}

export default function Header({ favoritesCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#catalog", label: "Courses" },
    { href: "#favorites", label: "Saved", badge: favoritesCount },
    { href: "#benefits", label: "Benefits" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-(--color-border) bg-white/95 backdrop-blur">
      <div className="page-container flex items-center justify-between gap-3 py-3.5">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-(--color-text-main) transition-colors hover:text-(--color-primary) active:scale-[0.99]"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-(--color-secondary) text-xs font-bold text-white"
          >
            KC
          </span>
          <span className="truncate">
            Kopylova <span className="text-(--color-primary)">Course</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-(--color-text-muted)">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 rounded-lg py-1 transition-colors hover:text-(--color-text-main)"
            >
              <span>{link.label}</span>
              {typeof link.badge === "number" && (
                <span className="rounded-full bg-(--color-accent-soft) px-2 py-0.5 text-xs font-bold text-(--color-primary)">
                  {link.badge}
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#catalog"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-(--color-primary) px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-(--color-primary-hover) active:scale-[0.98]"
          >
            Explore courses
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-(--color-border) bg-white text-sm font-semibold text-(--color-text-main) transition-colors hover:bg-(--color-bg-subtle) active:scale-[0.98]"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-(--color-border) bg-white px-4 py-3"
        >
          <ul className="flex flex-col gap-1 text-sm font-medium text-(--color-text-main)">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-(--color-bg-subtle)"
                >
                  <span>{link.label}</span>
                  {typeof link.badge === "number" && (
                    <span className="rounded-full bg-(--color-accent-soft) px-2 py-0.5 text-xs font-bold text-(--color-primary)">
                      {link.badge}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
