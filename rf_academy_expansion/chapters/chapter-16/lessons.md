# 16.1 Requirements and antenna architecture

## Physical intuition
Start from coverage, efficiency, coexistence, size and mechanical constraints. Translate each into measurable acceptance criteria.

## Governing equations

$$
\eta_{\rm tot}=\frac{P_{\rm rad}}{P_{\rm inc}},\qquad M=P_r-P_{\rm sens}\quad\text{(dB)}
$$

## Derivation, symbols and assumptions
Define reference planes, frequencies, states, loads and test conditions before comparison. Link margin M is meaningful for specified conditions and performance criterion.

## Worked example

$$
P_r=-75\ \mathrm{dBm},\ P_{\rm sens}=-88\ \mathrm{dBm}:\quad M=13\ \mathrm{dB}
$$

## Engineering application
A generic dual-band device must balance antenna, radio, mechanical and coexistence requirements.

## Knowledge check
What should accompany a target efficiency number?

<details>
<summary>Answer</summary>

Frequency range, operating state, reference plane, test method and acceptance threshold.

</details>

# 16.2 Multi-objective tuning and trade studies

## Physical intuition
Optimize performance over bands and states, not one isolated trace. Enforce constraints before ranking candidates.

## Governing equations

$$
P_{\rm sum,mW}=\sum_i10^{P_{i,\rm dBm}/10},\quad\Delta_i=P_{i,\rm state,dBm}-P_{i,\rm baseline,dBm}
$$

## Derivation, symbols and assumptions
Sum physically distinct power metrics only for an explicitly defined objective; not a coherent field combination. Example constraints compare per-port degradation in dB.

## Worked example

$$
P_1=20,\ P_2=17\ \mathrm{dBm}:\quad P_{\rm sum}=21.76\ \mathrm{dBm}
$$

## Engineering application
Evaluate simultaneous radio states using synthetic candidate tables and document trade-offs.

## Knowledge check
Why is summing dBm wrong?

<details>
<summary>Answer</summary>

dBm is logarithmic; sum linear powers first.

</details>

# 16.3 Debugging and evidence-based design decisions

## Physical intuition
Start with a reproducible symptom, isolate changes, form competing hypotheses and test one controlled variable at a time.

## Governing equations

$$
\Delta G_{\rm realized,dB}=\Delta D_{\rm dB}+\Delta\eta_{r,\rm dB}+\Delta\eta_{m,\rm dB}
$$

## Derivation, symbols and assumptions
At a specified direction and reference, decompose gain change into pattern, radiation efficiency and mismatch contributions. Distinct directions or changing peak direction require care.

## Worked example

$$
\Delta\eta_m=-1\ \mathrm{dB},\ \Delta\eta_r=-2\ \mathrm{dB},\ \Delta D=0:\quad\Delta G_{\rm realized}=-3\ \mathrm{dB}
$$

## Engineering application
Separate feed problems, enclosure loading, lossy components, coupling and chamber artifacts; seek independent evidence.

## Knowledge check
If S11 improves but TRP drops, what are plausible explanations?

<details>
<summary>Answer</summary>

Radiation efficiency dropped, conducted incident power changed, or measurement setup changed; investigate each.

</details>

# 16.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
