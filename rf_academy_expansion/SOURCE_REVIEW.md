# Source review and limitations

I inspected the original RF_Academy_v0.1.0_source.zip file list and the chapter registration and lab-spec structure; I also read the supplied Codex v0.1.1 implementation report (Pasted text.txt). The actual updated local React source is not available here. The implementation report states 15 passing tests, 13 labs and 34 checked controls, with eight required Chapter Zero lessons and optional statistics/noise. These are reported results, not independently reproduced here.

## Project materials actually inspected

The following PDFs were opened via local text extraction. I reviewed selected relevant page text and headings, not every page or every image. Page numbers below are PDF pages (1-based). Image-heavy slide pages and handwritten extraction were incomplete; equations from those pages were not transcribed mechanically. References describe topical alignment, not proof of every formula. The governing equations and derivations are newly written from standard engineering principles; numerical model checks are separate.

| Source | Selected pages / evidence | Application |
|---|---|---|
| Antenna  Propagation.pdf (EE645, 352 pages) | pp. 2–3 course goals/outline, 11 Maxwell, 16/21 radiation, 31 field regions, 36/41/61 parameters, 81/91 field review, 101/111 dipoles, 151/156/161 loops, 221/256 arrays, 276/281 patches | Core sequence Ch. 1–6, 10, 14–15 |
| Ee440 Notes.pdf (82 pages) | pp. 2–3, 10, 20, 40, 60 extracted handwriting fragments (fields, phasors, induction, displacement, energy, lines) | Ch. 1–2; conceptual alignment only |
| AntennasRadioWave2025_updatedMarch13.pdf (67 pages) | pp. 4, 8, 11–12, 16, 21, 36, 41, 46, 56, 61 | Patterns, polarization, canonical simulation, propagation Ch. 2–6, 11, 14 |
| ReviewofMicrowaveEngineeringEE540.pdf (37 pages) | pp. 2, 5–6, 10, 21–23; matching section headings | Ch. 7–8 |
| NoiseinWirelessComm.pdf (29 pages) | pp. 5–6, 8–9, 11–12, 16, 26 | Ch. 12–13 |
| Receiver_transmitter_RFsystemSpring2025.pdf (53 pages) | pp. 2–6, 8, 21, 31, 36, 46, 51 | RF architectures, MIMO, beamforming Ch. 9–10, 13 |
| SomeDesignOfRFComponents_Spring2025.pdf (71 pages) | pp. 5–6, 36, 41, 46; much of slide deck is image-only | Ch. 12 topics, not a complete circuit-design review |
| Analogand DigitalModulation_Spring2025_updatedFeb4 (1).pdf (47 pages) | pp. 16, 21, 26, 31, 36 | Ch. 12 modulation topics |
| rs_db.pdf (35 pages, R&S 1MA98) | pp. 2–4, 8, 10 | dB terminology and reference conventions |

## Not used as substantive evidence

`Power And integrity.pdf`: extracted opening page, no detailed review; signal integrity remains supplemental. `EE641_Assignment#1_Solution_S25.pdf`: inspected opening question text only. `EE641_Assignment #2_solution.pdf` and `EE641_Assignment3_Solution.pdf`: extraction exposed little beyond headings; solutions not reviewed. No assignment content copied. No claim of complete source coverage. No external full-wave simulator was run.

## Original additions

Product-oriented chassis and PIFA proxies, coherent multiport excitation, measurement uncertainty and fixture labs, synthetic design trade-off and capstone, solver convergence workflow and all example datasets. Course organization and chapter numbering are proposed, with EE645 wire/array/aperture progression adapted for product RF. The source materials can support deeper future reviews chapter by chapter. Suggested reference for deeper antenna derivations: Balanis, *Antenna Theory: Analysis and Design*, 4th ed., listed in the EE645 syllabus; the book itself was not consulted here.
