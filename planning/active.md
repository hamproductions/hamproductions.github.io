# Current Active Task

## 🎯 Objective

**Enhance Project Page "Vibe" & Fix Build**
The user requested better aesthetics ("vibe") for the project page. This involved integrating 3D elements. During the process, a broken build configuration was discovered and fixed.

## 📋 Requirements

- [x] Refactor `Experience.tsx` to extract 3D elements into `CyberSpace.tsx`.
- [x] Create `ProjectBackground.tsx` using `CyberSpace` for the project page.
- [x] Update `app/[locale]/project/[name]/page.tsx` to use the new 3D background.
- [x] Fix "impure function" lint errors in `CyberSpace` (random generation).
- [x] **CRITICAL:** Fix `next-intl` configuration missing file error.
- [x] **CRITICAL:** Fix `next-intl` static export errors (headers/dynamic usage) by adding `setRequestLocale`.
- [x] Verify `npm run build` passes.

## 📝 Plan

1.  Extract `CyberSpace` from `Experience`.
2.  Implement `ProjectBackground`.
3.  Apply to Project Page.
4.  Fix Build & Lint errors.

## ⏳ Progress Log

- **2026-01-14**: Pulled task.
- **2026-01-14**: Refactored `Experience.tsx`. Created `CyberSpace.tsx`.
- **2026-01-14**: Created `ProjectBackground.tsx`.
- **2026-01-14**: Updated Project Page to use 3D background.
- **2026-01-14**: Fixed lint errors in new components.
- **2026-01-14**: Diagnosed and fixed missing `i18n/request.ts` and `next.config.ts` setup.
- **2026-01-14**: Fixed Static Export generation by adding `setRequestLocale` to all routes.
- **2026-01-14**: Build successful.
- [x] ~~Start dev server~~ (Delegated to user)
- [x] Verify Home Page (Desktop/Mobile, EN/JA)
- [x] Verify Project Pages (sample set)
- [x] Fix "Flying Pretzel" 3D scene -> Replaced with "Data Conduit" Tunnel
- **2026-01-14**: Fixed Context Loss in Overlay component by bridging `useTheme` prop.
- **2026-01-14**: Resolved "Vanishing Scene" bug by fixing Font Loading strategy (CDN + Error Handling).
- **2026-01-14**: Visual & Performance Optimization:
  - Increased particle density (120 text / 500 bits).
  - Tuned Bloom/Glitch for distinct Light/Dark mode aesthetics.
  - Verified "Hacker Vibe" in both themes.
