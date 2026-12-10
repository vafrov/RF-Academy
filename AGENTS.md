# RF Academy development guide

## Application architecture

- The application is a React 19, TypeScript, and Vite single-page learning platform.
- `src/App.tsx` owns course navigation, lesson completion, dashboard, and Markdown rendering.
- `src/chapters/index.ts` registers chapters. Chapter lesson content and assessment/reference material live under `src/chapters/chapter-*/`; `labs.json` declares the lab catalogue and model assumptions.
- `src/labs/Lab.tsx` owns reusable lab controls and visualizations. Keep analytical calculations in `src/physics/` so they can be independently tested.
- `src/physics/models.ts` contains shared engineering calculations. `src/physics/expansionModels.ts` contains the pure expansion kernels. Validate declared numeric inputs with `evaluateLab` before dispatch. Return named metrics, numeric chart series, and a learner-facing model note. Use `null` for logarithmic zero, infinity or undefined outputs and label each case in the readout.
- `src/tests/` contains Vitest tests for benchmarks, input bounds and interior cases, model invariants, parameter dependencies, course navigation, progress compatibility and KaTeX. `rf_academy_expansion/models/validate.mjs` is the original standalone package validator.
- Review source attributions with the chapter references and `rf_academy_expansion/SOURCE_REVIEW.md`. Keep source PDFs outside the distributed course.
- Keep chapter registration and supplementary/required learning distinctions explicit so future chapters can be added without changing existing lesson identifiers or learner progress.
- `src-backup/` is archival; do not treat it as the running application.

## Instructional structure

Use these elements where appropriate to the topic and learner level:

1. Physical intuition.
2. Governing equations.
3. Variable definitions and SI units.
4. Mathematical derivation.
5. Worked numerical examples.
6. Practical RF and antenna engineering applications.
7. Interactive demonstrations where they clarify behavior.
8. Knowledge checks.

Do not force a derivation or lab into a topic where it adds no learning value. Prefer concise, technically complete additions over wholesale rewrites.

## Mathematical and engineering accuracy

- Write display equations as `$$ ... $$`, inline mathematics as `$ ... $`, and multi-step derivations with KaTeX-compatible `aligned` environments.
- Use consistent vector notation, subscripts, superscripts, Greek symbols, and SI units. Define symbols and assumptions near major equations.
- State coordinate conventions, reference directions, and sign conventions. Unless a lesson says otherwise, use right-handed Cartesian coordinates, spherical polar angle `theta` from `+z`, azimuth `phi` from `+x` toward `+y`, and the `exp(j omega t)` phasor convention.
- Label peak and RMS phasors explicitly. For RMS phasors use `S = V I*`; for peak phasors include the factor of one half.
- Keep dB power ratios at `10 log10`, and use `20 log10` for amplitude ratios only when the relevant impedance conditions are stated.
- Check dimensional consistency, limiting cases, singularities, sign, and energy/power conservation. State the scope and limitations of each analytical model.
- These browser-based labs are idealized analytical teaching models, not full-wave electromagnetic solvers. Never imply that their output replaces measurement or simulation.
- Use public, generic, or synthetic examples only. Do not include proprietary employer information.

## Rendering and accessibility

- Lessons, assessments, references, and lab formulas use the existing `remark-math` and `rehype-katex` pipeline. Do not render learner-authored content as unsanitized HTML.
- Keep display equations horizontally scrollable on narrow screens without clipping the surrounding lesson.
- Use labeled controls with units, meaningful SVG accessible names, and legible contrast consistent with the existing dark theme.
- Make lab assumptions visible, especially when an input does not affect a particular plotted output.

## Testing standards

- Before release, run `npm test` (Vitest), `npm run build`, and `npm run lint`.
- Add focused tests for new physics behavior, boundaries, singularities, lab parameter dependencies, progress rules, and content classification.
- Verify every control responds to input, reset restores declared defaults, and outputs have correct units. A parameter may leave a curve unchanged only when that is mathematically expected and explained.
- Review rendered math and responsive layouts in a browser; automated model tests do not replace UI verification.
- Do not suppress failed checks or turn invalid values into plausible engineering results.

## Development and release workflow

1. Inspect the existing lesson, model, lab, and tests before changing behavior.
2. Make small, cohesive changes that retain the established visual design and public lesson IDs.
3. Keep existing progress storage compatible: do not rename or clear `rf-academy-progress-v1`.
4. Run targeted tests while iterating, then the full release checks above.
5. Update project documentation when commands, structure, or release details change.
6. Keep application and package versions aligned. A public release or deployment requires explicit approval; do not deploy to Vercel without it.
7. Do not start a later chapter without explicit approval.
