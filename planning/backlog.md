# Project Backlog

## High Priority
- [ ] **Refactor `Experience.tsx`**: Fix "impure function" lint errors (Math.random in render) identified in `npm run lint`.
- [ ] **Refactor `Overlay.tsx`**: Fix `setState` in `useEffect` and `<a>` tag usage issues.
- [ ] **Fix `update-screenshots.js`**: Convert `require` imports to ES modules or configure ESLint/TS to allow CommonJS in scripts.

## Future Ideas
- [ ] Add unit tests for `Experience.tsx` interactions.
- [ ] Implement a CI/CD pipeline (GitHub Actions) to run tests and linting on push.
