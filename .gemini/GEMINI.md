# Project: hamproductions.github.io

## Overview
This is the personal portfolio/showcase website for Ham Productions. It is built using Next.js 16 (App Router), React 19, and TypeScript. It features a 3D immersive experience using Three.js (@react-three/fiber) combined with standard HTML content.

## Tech Stack
- **Framework:** Next.js 16.1.1 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **3D/Animation:**
    - `three.js`
    - `@react-three/fiber`
    - `@react-three/drei`
    - `framer-motion`
- **Internationalization:** `next-intl`
- **Testing:** `vitest`, `@testing-library/react`
- **Deployment:** Static export (likely for GitHub Pages, given the repo name) or Vercel.

## Key Directories & Files
- `app/`: Source code using Next.js App Router.
    - `(index)/`: Landing page layout/route.
    - `[locale]/`: Localized routes.
    - `components/`: React components.
        - `Scene.tsx`: Entry point for the 3D Canvas.
        - `Experience.tsx`: The 3D world content.
        - `Overlay.tsx`: HTML content overlay (repo list).
    - `data/repos.json`: Static JSON data containing project details (name, description, tech stack, screenshots).
- `public/`: Static assets.
    - `screenshots/`: Project screenshots referenced in `repos.json`.
- `messages/`: Localization files (`en.json`, `ja.json`).

## Architecture Patterns
- **3D + HTML Hybrid:** The app uses `@react-three/drei`'s `ScrollControls` to sync 3D camera movement/animations with HTML scroll.
- **Data Driven:** Project content is driven by `app/data/repos.json`.
    - **Highlights:** Specific projects are manually highlighted in `app/components/Overlay.tsx` via the `HIGHLIGHTS` constant.
    - **Categorization:** Projects are automatically split into "Deployed Apps" (has `homepageUrl`) and "Libraries/Archives" (no `homepageUrl`).
- **Localization:** Content is localized using `next-intl`.
- **Theming:** Dark/Light mode supported via `next-themes`, with a custom toggle in the UI.

## Data Structures
### Repo Interface (`app/components/Overlay.tsx`)
```typescript
interface Repo {
  name: string
  description: string
  url: string
  homepageUrl: string
  stargazerCount: number
  languages: { size: number, node: { name: string } }[]
  openGraphImageUrl: string
  screenshotPath?: string | null
}
```

## Development Conventions
- **Strict Typing:** Use TypeScript interfaces/types for all components and data structures.
- **Tailwind:** Use Utility classes for styling.
- **Testing:** Unit tests are colocated or in `*.test.tsx` files. Run via `npm test`.
- **Linting:** Standard Next.js ESLint config.

## Scripts
- `npm run dev`: Start dev server.
- `npm run build`: Build for production.
- `npm test`: Run tests with Vitest.
- `npm run update-screenshots`: Runs `scripts/update-screenshots.js` to crawl project URLs and regenerate full-page screenshots in `public/screenshots/`.

# PROTOCOL: AI Self-Tracking
This project uses a file-based system for AI agents to maintain context and track progress autonomously.

## The Planning Directory
- **`planning/mission.md`**: The North Star. High-level goals and philosophy. Read this to stay aligned.
- **`planning/active.md`**: **THE SINGLE SOURCE OF TRUTH.**
    - This file contains the *current* objective, requirements checklist, execution plan, and a chronological progress log.
    - **MANDATE:** At the start of every session, read this file first.
    - **MANDATE:** Before finishing a turn or session, update the "Progress Log" and checklists in this file.
- **`planning/backlog.md`**: Future tasks and ideas. When `active.md` is empty/finished, pull the next highest priority item from here.
- **`planning/archive/`**: Store completed `active.md` files here (rename them to `task-name-YYYYMMDD.md`).

## Workflow
1. **Initialize**: Read `planning/active.md`. If it describes a finished task, archive it and pull a new one from `backlog.md`.
2. **Ingest**: If the user provides "new ideas and shit" (informal requests, future features, or brainstorming), immediately add them to `planning/backlog.md` under "Future Ideas" or "High Priority" as appropriate.
3. **Plan**: If the plan is empty or outdated, update the "Plan" section in `active.md`.
3. **Execute**: Perform code changes.
4. **Log**: Update the "Progress Log" in `active.md` with what you did.
5. **Verify**: Check off items in the "Requirements" section of `active.md` as they are completed.

