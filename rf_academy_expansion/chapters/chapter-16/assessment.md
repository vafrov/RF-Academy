# Chapter 16 assessment

Attempt the questions before opening the answers. Use the stated assumptions and show units.

## 1. Requirements and antenna architecture
What should accompany a target efficiency number?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

Frequency range, operating state, reference plane, test method and acceptance threshold. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 2. Multi-objective tuning and trade studies
Why is summing dBm wrong?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

dBm is logarithmic; sum linear powers first. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 3. Debugging and evidence-based design decisions
If S11 improves but TRP drops, what are plausible explanations?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

Radiation efficiency dropped, conducted incident power changed, or measurement setup changed; investigate each. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## Design exercise

Capstone: propose a generic 900 MHz/2.4 GHz connected device. Deliver dimensions, matching calculations, synthetic multiport trade table, link and NF budgets, solver plan, OTA plan, uncertainty and design decision memo.

### Rubric (100 points)
- Physics and equations: 30
- Numerical accuracy and units: 25
- Assumptions and limitations: 20
- Verification or proposed experiment: 15
- Clarity and engineering decision: 10
