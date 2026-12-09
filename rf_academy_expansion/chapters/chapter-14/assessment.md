# Chapter 14 assessment

Attempt the questions before opening the answers. Use the stated assumptions and show units.

## 1. Geometry, materials, ports and boundaries
Why can port placement change S11 even if geometry is unchanged?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

Reference plane, mode content or excitation geometry can change. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 2. Mesh convergence and power balance
Does stable S11 alone establish convergence?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

No; fields, power, and other performance metrics may still vary. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 3. Parametric sweeps, sensitivity and optimization
What is the difference between verification and validation?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

Verification checks numerical solution; validation checks agreement with physical behavior. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## Design exercise

External solver exercise: create a canonical monopole, sweep mesh, boundary distance and feed location, document convergence and limitations. No full-wave solver is included.

### Rubric (100 points)
- Physics and equations: 30
- Numerical accuracy and units: 25
- Assumptions and limitations: 20
- Verification or proposed experiment: 15
- Clarity and engineering decision: 10
