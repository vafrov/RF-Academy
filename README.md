# RF Academy

RF Academy is a React, TypeScript and Vite learning platform for antenna and RF engineering. **v0.2.0-alpha.1** is a private local review draft with Chapters 0–16 and 56 interactive labs. The expansion adds 50 instructional lessons, 16 chapter assessments and 43 analytical labs.

## Local development

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 5174 --strictPort
```

Open http://127.0.0.1:5174/. If Vite reports another preview for this checkout, use that existing preview or append `--bypass-lock` to run a second one. Learner progress uses the existing `rf-academy-progress-v1` key. Browser storage is scoped to the host and port. To see earlier progress, use the same preview origin as before. Set `RF_ACADEMY_DEVTOOLS=1` to opt into the Vite devtools sidecar. Chapter Zero statistics and noise remain optional. Assessments are required pages and use their stable lesson IDs.

## Validation

```sh
node rf_academy_expansion/models/validate.mjs
npm test
npm run build
npm run lint
```

The standalone validator checks the original package. Vitest exercises the integrated model benchmarks, input bounds, interior combinations, limiting cases, power accounting, chart dependencies, chapter registration, progress compatibility, KaTeX and selected UI interactions. The production build checks TypeScript and loads chapter materials and the Markdown renderer on demand.

### v0.2.0-alpha.1 validation results

| Check | Result |
| --- | --- |
| Standalone validation, original package and TypeScript port | Each passed 43 model benchmarks, 342 finite-output boundary checks and 6 additional invariants. |
| `npm test` | 153 tests passed across 6 files. |
| `npm run build` and `npm run lint` | Both passed. |
| Chromium, development preview and local production build | All 75 course pages and 17 chapter assessments were checked at viewport widths of 1440, 390 and 320 px. Checks covered navigation, references, disclosures, progress persistence, KaTeX rendering and responsive overflow. All 56 labs rendered, and all 162 controls changed a plot or readout and reset to their declared defaults. No browser runtime errors were reported. |

Safari WebDriver automation was disabled, so browser validation used Chromium. Academic and instructional review remain pending. Chapter 14’s external solver exercise remains part of that review.

## Project layout and model contract

- `src/chapters/expansion.json` records the imported lesson IDs and chapter order. Each chapter directory contains the lesson, assessment, references and lab specifications.
- `src/physics/expansionModels.ts` contains the pure analytical kernels. `evaluateLab(modelId, inputs)` checks declared keys and bounds before dispatch. Inputs use the units declared in the matching `labs.json`.
- Model results contain named `metrics`, plot `series` and a learner-facing assumption note. A `null` output represents an exact logarithmic zero, an infinite ratio or an undefined value. Lab readouts interpret it according to the metric.
- `src/labs/ExpansionLab.tsx` renders bounded controls, reset, model warnings and unit-labeled readouts. `ExpansionChart.tsx` renders the declared chart and selected points.
- `rf_academy_expansion/` retains the original draft package and its source review. The running app uses the adapted copies in `src/`.

## Chapter-by-chapter review

- Review derivations, definitions, units, worked examples, source attribution and assessment answers.
- Try the Explore controls at defaults and near their limits. Check limiting-model warnings and the dependencies called out beside the plots.
- Confirm keyboard navigation, readable plot labels and equation scrolling on your preferred device.
- Use an external electromagnetic solver for the Chapter 14 solver exercise. Its browser lab illustrates a synthetic convergence law.

The labs are idealized analytical teaching models. Chapter references identify source material and no source PDFs are distributed. The draft is for local review before any public release.
