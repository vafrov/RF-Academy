# 2.1 Plane waves and phase velocity

## Physical intuition
A uniform plane wave has transverse electric and magnetic fields. The phase fronts move at the phase velocity.

## Governing equations

$$
\tilde E_x(z)=E_0e^{-j\beta z},\quad\beta=\omega\sqrt{\mu\epsilon},\quad\eta=\sqrt{\mu/\epsilon},\quad H_y=E_x/\eta
$$

## Derivation, symbols and assumptions
Use e^{j omega t}; positive z propagation has negative spatial phase. H is in A/m, beta rad/m, eta ohms. Lossless homogeneous isotropic medium.

## Worked example

$$
f=2.4\ \mathrm{GHz},\ \epsilon_r=4:\quad\lambda=\frac{c}{2f}=62.46\ \mathrm{mm}
$$

## Engineering application
Electrical length, not just physical length, controls phase on antennas and cables.

## Knowledge check
What is phase delay over one half wavelength?

<details>
<summary>Answer</summary>

180 degrees.

</details>

# 2.2 Loss and skin depth

## Physical intuition
A conductor dissipates energy; in a good conductor current crowds near the surface.

## Governing equations

$$
\gamma=\sqrt{j\omega\mu(\sigma+j\omega\epsilon)},\quad\delta\approx\sqrt{2/(\omega\mu\sigma)}
$$

## Derivation, symbols and assumptions
Choose the passive square-root branch with nonnegative real part. sigma S/m; delta m; good-conductor approximation sigma much greater than omega epsilon. Field amplitude falls by e at one skin depth.

## Worked example

$$
f=2.4\ \mathrm{GHz},\ \sigma=5.8\times10^7\ \mathrm{S/m}:\quad\delta\approx1.35\ \mu\mathrm m
$$

## Engineering application
Plating, surface roughness, and contact resistance may matter at RF; skin depth alone is not a full loss model.

## Knowledge check
How does delta change if frequency quadruples?

<details>
<summary>Answer</summary>

It halves.

</details>

# 2.3 Boundary conditions and reflection

## Physical intuition
Tangential E and H are continuous across an interface without surface current; mismatch produces a reflected wave.

## Governing equations

$$
\Gamma_E=\frac{\eta_2-\eta_1}{\eta_2+\eta_1},\quad R=|\Gamma_E|^2,\quad T=1-R
$$

## Derivation, symbols and assumptions
Normal incidence between lossless media; solve E_i+E_r=E_t and (E_i−E_r)/eta1=E_t/eta2. T is power fraction, not field coefficient.

## Worked example

$$
\eta_2=\eta_1/2:\quad\Gamma_E=-1/3,\quad R=11.11\%,\quad T=88.89\%
$$

## Engineering application
Radomes and nearby dielectrics can reflect and redirect fields. Oblique incidence needs TE/TM Fresnel coefficients.

## Knowledge check
What happens at equal impedances?

<details>
<summary>Answer</summary>

No reflection.

</details>

# 2.4 Polarization ellipse and mismatch

## Physical intuition
Relative phase and amplitude of orthogonal E components determine the trajectory of the field tip.

## Governing equations

$$
E_x=A\cos\omega t,\ E_y=B\cos(\omega t+\phi),\quad\mathrm{PLF}=|\hat{\mathbf e}_r^{\dagger}\hat{\mathbf e}_t|^2
$$

## Derivation, symbols and assumptions
For normalized complex Jones vectors in the same transverse basis, the squared overlap gives power fraction. Equal amplitudes and quadrature produce circular polarization. Handedness depends on viewing and convention.

## Worked example

$$
\mathrm{PLF}=\cos^2(60^\circ)=0.25\quad\Rightarrow\quad L_{\rm pol}=6.02\ \mathrm{dB}
$$

## Engineering application
A rotating handset or changing antenna orientation can reduce received power independently of match.

## Knowledge check
What is the ideal linear-to-circular mismatch?

<details>
<summary>Answer</summary>

One half power, or 3.01 dB.

</details>

# 2.5 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
