# 14.1 Geometry, materials, ports and boundaries

## Physical intuition
Full-wave solvers discretize Maxwell’s equations with explicit excitation and boundary conditions. A model represents assumptions, not the physical product by default.

## Governing equations

$$
\nabla\times(\mu^{-1}\nabla\times\tilde{\mathbf E})-\omega^2\epsilon_c\tilde{\mathbf E}=-j\omega\tilde{\mathbf J}_s
$$

## Derivation, symbols and assumptions
With e^{j omega t}, epsilon_c=epsilon−j sigma/omega; sourced electric field equation. PEC tangential E=0. Radiation boundary or PML approximates open space; port modes and reference planes must be defined.

## Worked example

$$
f=6\ \mathrm{GHz},\ \epsilon_r=4:\quad\lambda_{\rm dielectric}\approx25\ \mathrm{mm}
$$

## Engineering application
Start with known analytic monopole or patch; inspect ports, material definitions and boundary proximity.

## Knowledge check
Why can port placement change S11 even if geometry is unchanged?

<details>
<summary>Answer</summary>

Reference plane, mode content or excitation geometry can change.

</details>

# 14.2 Mesh convergence and power balance

## Physical intuition
Finer meshes should converge quantities of interest, not merely produce attractive field plots. Small gaps and edges may need local refinement.

## Governing equations

$$
\varepsilon_Q=|Q_{h/2}-Q_h|/\max(|Q_{h/2}|,q_{\min}),\quad P_{\rm inc}=P_{\rm refl}+P_{\rm rad}+P_{\rm loss}
$$

## Derivation, symbols and assumptions
For a driven passive single-port model, include other outgoing port power if present. Numerical error metric requires positive scale floor and consistent output normalization. No universal mesh size or tolerance.

## Worked example

$$
\eta_{h}=0.61,\ \eta_{h/2}=0.62:\quad\varepsilon_Q=1.61\%
$$

## Engineering application
Track resonance frequency, S-parameter complex values, efficiency and pattern versus mesh and domain.

## Knowledge check
Does stable S11 alone establish convergence?

<details>
<summary>Answer</summary>

No; fields, power, and other performance metrics may still vary.

</details>

# 14.3 Parametric sweeps, sensitivity and optimization

## Physical intuition
Sweeps identify trends, but an optimum from a simplified model must survive tolerances and independent measurement.

## Governing equations

$$
\frac{\partial f_0}{\partial L}\approx\frac{f_0(L+\Delta L)-f_0(L-\Delta L)}{2\Delta L},\quad f_0\propto L^{-1}
$$

## Derivation, symbols and assumptions
Finite-difference local sensitivity; step must exceed numerical noise but remain local. Inverse length relation only for ideal fixed-loading resonance proxy.

## Worked example

$$
L=30\ \mathrm{mm},\ f_0=2.45\ \mathrm{GHz}:\quad df_0/dL\approx-81.7\ \mathrm{MHz/mm}
$$

## Engineering application
Use sweep objectives including total efficiency, band coverage and mechanical constraints, not only S11.

## Knowledge check
What is the difference between verification and validation?

<details>
<summary>Answer</summary>

Verification checks numerical solution; validation checks agreement with physical behavior.

</details>

# 14.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
