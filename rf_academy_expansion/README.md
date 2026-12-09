# RF Academy — full-course expansion draft

**Scope:** Chapters 1–16, 50 instructional lessons, 16 chapter assessment/design-exercise pages, 43 executable analytical model kernels with UI specifications. Chapter Zero is deliberately not included or replaced. This is an import package, not a standalone React application or a public release.

## Quick start

1. Keep the existing `antenna-engineering-academy` folder intact. Extract this archive into the project root, so the new directory is `rf_academy_expansion/`.
2. From the project root, run `node rf_academy_expansion/models/validate.mjs`. This requires Node 18+ and no new dependencies.
3. Open Codex in the project. Paste `CODEX_IMPORT.md` into its chat. Have it inspect the existing v0.1.1 code and `AGENTS.md` before adapting this package. The manifest is a proposal, not a drop-in replacement for the chapter registry.
4. Review the imported chapters locally (port 5174). Do not deploy or tag a stable release until approved. Preserve the existing public preview.

## Curriculum

| Chapter | Topic |
|---|---|
| 1 | Maxwell’s Equations |
| 2 | Electromagnetic Waves, Materials and Polarization |
| 3 | Radiation Mechanisms and Field Regions |
| 4 | Antenna Parameters and Power Accounting |
| 5 | Wire Antennas: Dipoles, Monopoles and Loops |
| 6 | Patch, PIFA, Slot and Aperture Antennas |
| 7 | Transmission Lines and S-Parameters |
| 8 | Impedance Matching and Antenna Tuning |
| 9 | Coupling, Isolation, Chassis and Multiport Antennas |
| 10 | Arrays, Beamforming and Directional Antennas |
| 11 | Propagation, Link Budgets and Channel Effects |
| 12 | RF Components, Modulation and Nonlinearity |
| 13 | Receiver and Transmitter Systems, Noise and Sensitivity |
| 14 | Full-Wave Simulation and Model Correlation |
| 15 | VNA, OTA and Antenna Measurement Engineering |
| 16 | Product RF Design Integration and Capstone |

Statistics is not a prerequisite for Chapter 1. Preserve Chapter Zero's optional section; probability returns in propagation, thermal noise in receiver systems, and statistics in measurement engineering.

## File format

Each chapter contains `lessons.md`, `assessment.md`, `labs.json`, `references.md`, `README.md`. Top-level `# N.M` headings identify lesson sections. `manifest.json` lists stable lesson IDs and labels. New lab IDs are namespaced `chN-modelId`. The model ID selects the pure function `evaluateLab(modelId, inputs)` in `models/analytical.mjs`; inputs are numbers keyed by the declared control keys and in declared units. Outputs are `{metrics, series, note}`. The lab metadata contains control bounds/defaults, LaTeX formula, visualization kind, lesson ID and a numerical benchmark. UI integration must map metric labels and units, not display internal identifiers as final learner-facing labels.

### Chart contract

- `line`: x is the independent variable described in model note; other numeric keys are curves. For selected-point controls, overlay a marker and show dependent metrics even when the sweep curve is unchanged. Do not make a chart change artificially.
- `dual-line`: independent units require separate y scales or stacked plots; x is elapsed cycles.
- `polar`: x in theta degrees; radial data is **linear power/intensity**, not field amplitude. Show the axis convention and mirror azimuthally symmetric elevation cuts only when appropriate. Label normalized versus absolute power.
- `xy`: plot Ex against Ey with equal axis scale and receiver polarization axis. `complex`: re against im, equal scales with reflection unit circle, selected complex point and reference plane.
- `heatmap`: x=u, y=v; power is color, outside visible disk blank, mark target (u0,0).
- `geometry`: patch W and L, to-scale rectangular diagram, show effective fringing length and substrate dimensions separately; no generic chart needed.
- `bar`: map x categories to human-readable stages or power components per note; signed dB deltas not linear power. `stems`: use frequency axis and spectral amplitudes.
- `null` means infinite/undefined or logarithmic zero according to the metric and note, not zero. Render appropriate ±∞ or N/A and explain. Handle roundoff near exact zeros. Validate bounds and required keys in UI before calling model. Do not evaluate arbitrary formula strings.

### Validation scope

Node validation covers one expected numerical benchmark per model, finite outputs for minimum and maximum of each control with others at defaults, all-min/all-max combinations, and six additional analytical invariants. It does not prove every physical assumption, every parameter combination, React rendering, accessibility, or lesson accuracy. See `VALIDATION.txt`. All labs are pedagogical analytical models, not full-wave EM simulations. Chapter 14 requires an external solver exercise; the included mesh lab is a synthetic convergence law. Detailed design models for Yagi, helices, chassis, real PIFAs, nonlinear devices, TIS procedures, and arbitrary multiport structures remain future extensions rather than falsely accurate solvers.

## Source and publication boundary

See `SOURCE_REVIEW.md` and chapter references. This is new writing, with original synthetic examples rather than reproductions of class slides, assignments or employer materials. No source PDFs are embedded. Review your rights and content before publishing. No actual product design, proprietary measurements, or internal employer identifiers are included. The local v0.1.1 repository is not present in this workspace; Codex must adapt the draft to the current app and run local checks.
