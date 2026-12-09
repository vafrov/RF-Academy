# RF Academy

RF Academy is an interactive learning platform for antenna and RF engineering, built with React, TypeScript, and Vite. Its current development release is **v0.1.1**.

## Local development

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

The local Vite URL is printed in the terminal.

## Validation

```sh
npm test
npm run build
npm run lint
```

Vitest checks analytical RF models and lab calculations. The production build runs TypeScript project checks before bundling.

## Project layout

- `src/App.tsx` — course dashboard, navigation, progress, Markdown and KaTeX rendering.
- `src/chapters/` — chapter registration, lessons, assessment, references, and lab specifications.
- `src/labs/` — interactive controls and SVG visualizations.
- `src/physics/` — reusable analytical engineering models.
- `src/tests/` — mathematical and lab regression tests.
- `AGENTS.md` — architecture, instructional, accuracy, testing, and workflow conventions.

Learner progress is stored locally in the browser under `rf-academy-progress-v1`. Supplementary lessons remain accessible but do not count toward required course completion.

## Model scope

Interactive demonstrations use idealized analytical models for teaching. They are not full-wave electromagnetic simulations and should not be treated as measurement results.

## Release status

Chapter Zero is available. Chapter One is not part of this release. No deployment is performed by the local development workflow.
