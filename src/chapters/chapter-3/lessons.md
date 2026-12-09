# 3.1 How time-varying current radiates

## Physical intuition
Accelerating charges and time-varying currents establish fields that can carry energy away. In a closed circuit, opposing nearby currents may largely cancel their far fields.

## Governing equations

$$
\tilde{\mathbf A}(\mathbf r)=\frac{\mu}{4\pi}\int\frac{\tilde{\mathbf J}(\mathbf r\prime)e^{-jk|\mathbf r-\mathbf r\prime|}}{|\mathbf r-\mathbf r\prime|}\,dV\prime
$$

## Derivation, symbols and assumptions
Retarded potential in homogeneous unbounded medium with e^{j omega t}. A is magnetic vector potential (Wb/m). Far from a localized source, approximate denominator by r and retain directional phase in exponent.

## Worked example

$$
\Delta r=\lambda/2:\quad k\Delta r=\pi
$$

## Engineering application
The return current path and geometry matter as much as the feed trace.

## Knowledge check
Why can closely spaced opposite currents radiate weakly?

<details>
<summary>Answer</summary>

Their far fields approximately cancel when path-phase differences are small.

</details>

# 3.2 Hertzian dipole and radiated power

## Physical intuition
A short uniform current element radiates broadside and has nulls along its axis.

## Governing equations

$$
\tilde E_\theta\approx j\eta\frac{kI_0\ell}{4\pi r}e^{-jkr}\sin\theta,\quad R_r=80\pi^2(\ell/\lambda)^2
$$

## Derivation, symbols and assumptions
Peak current I0 and uniform element length ell much smaller than lambda; integrate |E|²/(2 eta) over sphere, equate to I0²Rr/2. Physical short center-fed wire with triangular current instead has approximately one quarter this resistance for same total length.

## Worked example

$$
\ell=0.05\lambda:\quad R_r=1.974\ \Omega
$$

## Engineering application
Small radiation resistance makes conductor and matching losses important.

## Knowledge check
If length halves at fixed frequency, what happens to Rr?

<details>
<summary>Answer</summary>

It falls by four.

</details>

# 3.3 Reactive near field, Fresnel and far field

## Physical intuition
Near-field energy storage and far-field radiation have different radial dependence. A large aperture needs distance for phase curvature to become small.

## Governing equations

$$
r_{\rm FF}\gtrsim\frac{2D^2}{\lambda},\qquad r_{\rm reactive}\approx0.62\sqrt{D^3/\lambda}
$$

## Derivation, symbols and assumptions
Conventional large-antenna region estimates, not hard boundaries. Also require r large compared with D and lambda; electrically small antennas need a different near-field interpretation.

## Worked example

$$
D=0.5\ \mathrm m,\ f=3\ \mathrm{GHz}:\quad r_{\rm FF}\approx5.0\ \mathrm m
$$

## Engineering application
Choose chamber range or near-field transformation according to the largest radiating dimension.

## Knowledge check
Why does increasing frequency increase the conventional far-field distance for fixed D?

<details>
<summary>Answer</summary>

Wavelength falls, increasing phase curvature relative to a wavelength.

</details>

# 3.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
