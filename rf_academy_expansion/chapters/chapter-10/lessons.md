# 10.1 Uniform linear array and steering

## Physical intuition
An array shapes radiation by interference between elements. Steering changes progressive phase to align fields in a desired direction.

## Governing equations

$$
AF(\theta)=\frac1N\sum_{n=0}^{N-1}e^{jn[kd\cos\theta+\psi]},\quad\psi=-kd\cos\theta_0
$$

## Derivation, symbols and assumptions
Angle measured from array axis, e^{j omega t} convention and outgoing phase. Identical isotropic elements, no mutual coupling; normalized field array factor. Actual pattern is element pattern times AF only under appropriate assumptions.

## Worked example

$$
d=\lambda/2,\ \theta_0=60^\circ:\quad\psi=-90^\circ
$$

## Engineering application
Phase shifters steer beams; phase quantization and element patterns limit achievable scan.

## Knowledge check
Where is broadside for this convention?

<details>
<summary>Answer</summary>

Theta=90 degrees.

</details>

# 10.2 Grating lobes and taper

## Physical intuition
If spacing is too large, more than one direction satisfies phase alignment. Tapering amplitudes reduces sidelobes at the cost of wider main beam.

## Governing equations

$$
\cos\theta=\cos\theta_0+m\lambda/d,\quad m\in\mathbb Z
$$

## Derivation, symbols and assumptions
Visible solutions satisfy |cos theta|≤1. Equal amplitude uniform array; taper replaces 1/N with normalized weights. Do not label AF peak as realized gain.

## Worked example

$$
d=\lambda,\ \theta_0=60^\circ:\quad\cos\theta=-0.5\Rightarrow\theta=120^\circ
$$

## Engineering application
Half-wavelength spacing helps avoid grating lobes over broad scan angles, subject to endpoint degeneracy.

## Knowledge check
Does amplitude taper remove grating-lobe phase degeneracy?

<details>
<summary>Answer</summary>

No; it changes sidelobes but identical phase alignment persists.

</details>

# 10.3 Planar arrays, traveling-wave and parasitic antennas

## Physical intuition
Planar arrays control two direction cosines. Traveling-wave and parasitic structures create phase progressions through guided propagation or coupling rather than independent drives.

## Governing equations

$$
AF(u,v)=\frac{1}{MN}\sum_{m,n}e^{jk[m d_x(u-u_0)+n d_y(v-v_0)]},\quad u^2+v^2\le1
$$

## Derivation, symbols and assumptions
Ideal rectangular planar array in xy plane; u=sin theta cos phi, v=sin theta sin phi. Yagi, log-periodic, helical and other traveling-wave designs require geometry-specific current solutions; array factor alone is not a design solver.

## Worked example

$$
u_0=0.5,\ v_0=0:\quad\theta_0=30^\circ,\ \phi_0=0^\circ
$$

## Engineering application
Compare broadside patches, electronically steered arrays, end-fire Yagi and wideband log-periodic concepts.

## Knowledge check
Why does a planar array factor alone not distinguish front from back?

<details>
<summary>Answer</summary>

The phase depends only on in-plane direction cosines; element pattern/ground resolves ambiguity.

</details>

# 10.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
