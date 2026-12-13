# Kopylova Course

An interactive online course catalogue web application built for an Introduction to Web Design course project.

## Project Overview

Kopylova Course presents a sample catalogue of 10 courses across Web Design, Frontend, UI/UX and AI & No-Code. Users can search courses, filter by category and level, toggle saved courses persisted in `localStorage`, switch audience copy, open a detailed syllabus modal with a demo request form and expand FAQ items. All course metrics, prices in KZT and flags represent illustrative demo data.

## Technologies

- **Next.js** (App Router)
- **React** (Client components, `useState`, `useEffect`, `useMemo`, `useRef`)
- **TypeScript** (Strict interfaces and union types)
- **Tailwind CSS** (`@theme inline`) & custom CSS variables (`globals.css`)
- **Inter** via `next/font/google`

## Features

- Keyword search across course titles, summaries and skills with a clear button
- Category pills and difficulty level filter with result count and reset control
- Persistent saved courses list via `localStorage` and live header counter
- Accessible modal dialog (`Escape`, backdrop click, focus management, keyboard tab trap and demo status feedback)
- Expandable FAQ accordion and responsive layout across mobile, tablet and desktop viewports

## Project Structure

```text
kopylova-course/
├── public/
│   ├── hero-art.svg
│   ├── card-design.svg
│   ├── card-code.svg
│   ├── card-ux.svg
│   └── card-ai.svg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── CourseCard.tsx
│   │   ├── CourseModal.tsx
│   │   ├── FaqAccordion.tsx
│   │   ├── FilterBar.tsx
│   │   └── Header.tsx
│   └── data/
│       └── courses.ts
└── README.md

```bash
## Installation & Setup
```
Clone the repository:

```bash
git clone https://github.com/ghostmapkz/kopylova-course.git
cd kopylova-course
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

To create a production build:

```bash
npm run build
npm run start
```

## Live Demo

The live demo will be available here:

