# 1.1 Electric flux and Gauss’s law

## Physical intuition
Charge is a source or sink of electric flux. A closed surface measures net enclosed charge, not every field crossing it.

## Governing equations

$$
\nabla\cdot\mathbf D=\rho_v,\qquad\oint_S\mathbf D\cdot d\mathbf S=Q_{\rm enc}
$$

## Derivation, symbols and assumptions
D is electric flux density (C/m²), rho_v charge density (C/m³). Integrate over volume and apply the divergence theorem. In a homogeneous linear dielectric D=epsilon E; spherical symmetry makes D constant over a centered sphere.

## Worked example

$$
Q=1\ \mathrm{nC},\ r=0.1\ \mathrm m:\quad E=\frac{Q}{4\pi\epsilon_0r^2}=898.8\ \mathrm{V/m}
$$

## Engineering application
Charge concentration near antenna edges can yield large local fields; Gauss’s law alone cannot determine arbitrary geometry fields.

## Knowledge check
If the sphere radius doubles, what happens to E and total flux?

<details>
<summary>Answer</summary>

E falls by 4; flux remains Q.

</details>

# 1.2 Magnetic flux and Faraday induction

## Physical intuition
Magnetic flux lines have no net source in classical electromagnetism. Changing flux induces a circulating electric field.

## Governing equations

$$
\nabla\cdot\mathbf B=0,\qquad\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t},\qquad \mathcal E=-\frac{d\Phi_B}{dt}
$$

## Derivation, symbols and assumptions
B is magnetic flux density (T), emf is volts. Stokes’ theorem converts curl to circulation; choose surface normal and contour by right-hand rule. For uniform normal B over a fixed area A, flux=A B.

## Worked example

$$
A=10^{-4}\ \mathrm{m^2},\ B=10^{-3}\cos(2\pi 10^6t)\ \mathrm T:\quad |\mathcal E|_{\rm peak}=0.6283\ \mathrm V
$$

## Engineering application
A small loop can receive magnetic flux; loading and self-inductance change terminal voltage.

## Knowledge check
Why is the induced emf not maximum when B is maximum?

<details>
<summary>Answer</summary>

The time derivative of B is zero at its extrema.

</details>

# 1.3 Ampère–Maxwell law and continuity

## Physical intuition
Conduction current and time-varying electric displacement both generate magnetic circulation. Displacement current makes a charging capacitor consistent with charge conservation.

## Governing equations

$$
\nabla\times\mathbf H=\mathbf J+\partial_t\mathbf D,\qquad\nabla\cdot\mathbf J=-\partial_t\rho_v
$$

## Derivation, symbols and assumptions
H in A/m, J in A/m². Take divergence of the curl (zero), substitute Gauss’s law. In an ideal capacitor I=C dv/dt; current through the wire equals displacement current integrated across the gap.

## Worked example

$$
C=1\ \mathrm{pF},\ v=1\cos(2\pi\,10^9t)\ \mathrm V:\quad I_{\rm peak}=6.283\ \mathrm{mA}
$$

## Engineering application
A capacitive feed or gap can transfer RF current without galvanic connection. Lumped approximation requires electrically small dimensions.

## Knowledge check
What inconsistency appears if the displacement term is omitted?

<details>
<summary>Answer</summary>

A surface cutting the capacitor gap would predict zero current, unlike one cutting the wire.

</details>

# 1.4 Wave equation and electromagnetic energy

## Physical intuition
The coupled curls allow a disturbance to propagate through a source-free medium; energy flows with E cross H.

## Governing equations

$$
\nabla^2\mathbf E-\mu\epsilon\,\partial_t^2\mathbf E=0,\quad v=1/\sqrt{\mu\epsilon},\quad\langle\mathbf S\rangle=\tfrac12\operatorname{Re}(\tilde{\mathbf E}\times\tilde{\mathbf H}^{*})
$$

## Derivation, symbols and assumptions
For uniform lossless source-free media, curl Faraday, substitute Ampère and use curl curl E=grad div E−Laplacian E. Div E=0. Poynting vector W/m² uses peak phasors here; RMS phasors omit 1/2.

## Worked example

$$
\epsilon_r=4,\ \mu_r=1:\quad v=c/2,\quad \eta=\eta_0/2\approx188.4\ \Omega
$$

## Engineering application
Fields carry energy through space around conductors; current alone is not a complete power-flow description.

## Knowledge check
If permittivity quadruples at fixed permeability, how does wave speed change?

<details>
<summary>Answer</summary>

It halves.

</details>

# 1.5 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
