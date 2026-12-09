# Chapter 13 assessment

Attempt the questions before opening the answers. Use the stated assumptions and show units.

## 1. Receiver and transmitter architectures
Why might a zero-IF architecture need DC-offset correction?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

LO leakage and self-mixing can produce DC terms. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 2. Thermal noise and cascaded noise figure
What happens to noise floor when bandwidth doubles?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

It increases by 3.01 dB. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## 3. Sensitivity and dynamic range
Does narrowing bandwidth always improve communication throughput?

**Additional calculation:** Reproduce the lesson’s worked example from the governing equation; change one input by a factor of two (where valid), predict the result before computing, and explain which assumptions remain valid.

<details>
<summary>Answer and grading guidance</summary>

No; it lowers thermal noise but limits symbol rate and may change SNR requirement. The worked example gives the baseline answer; accept a revised result only with a correct formula, changed parameter, units and assumption check.

</details>

## Design exercise

Build a three-stage synthetic receiver budget with pre-LNA filter; compare noise and linearity trade-offs.

### Rubric (100 points)
- Physics and equations: 30
- Numerical accuracy and units: 25
- Assumptions and limitations: 20
- Verification or proposed experiment: 15
- Clarity and engineering decision: 10
