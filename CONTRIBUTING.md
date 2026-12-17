# Contributing

Thank you for helping. Small, focused pull requests are easiest to review.

1. Fork, then `npm install`.
2. Keep logic in `src/features/*/logic.ts` (pure, tested) and keep UI components thin.
3. Run `npx tsc --noEmit` and `npm test` before opening a pull request.
4. Respect the design direction: warm, handcrafted, no purple or blue gradients, no dark-first theme, no streaks or daily-reward mechanics.
5. New objects need a real description, historical background and an accurate fact. Please cite a source in the pull request.
6. Keep controls keyboard accessible and never rely on colour alone.

Use one-line commit messages in the form `feat: ...`, `fix: ...` or `docs: ...`.
