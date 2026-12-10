# 11.1 Friis and link budgets

## Physical intuition
Free-space spherical spreading reduces flux density with distance; receiving aperture captures a fraction.

## Governing equations

$$
P_r=P_tG_tG_r(\lambda/4\pi r)^2,\quad L_{\rm FS}=20\log_{10}(4\pi r/\lambda)
$$

## Derivation, symbols and assumptions
Matched polarization and loads, free-space far field. Use gains excluding mismatch if mismatch separately accounted for. dB budget: Pt dBm+Gt dBi+Gr dBi−losses dB.

## Worked example

$$
f=2.4\ \mathrm{GHz},\ r=100\ \mathrm m:\quad L_{\rm FS}=80.05\ \mathrm{dB},\ P_r=-60.05\ \mathrm{dBm}\ (P_t=20\ \mathrm{dBm},\ G_t=G_r=0\ \mathrm{dBi})
$$

## Engineering application
Avoid double-counting realized gain and mismatch.

## Knowledge check
What happens to free-space loss when range doubles?

<details>
<summary>Answer</summary>

It increases by 6.02 dB.

</details>

# 11.2 Two-ray interference and Fresnel clearance

## Physical intuition
Multiple propagation paths add as complex fields. Reflection may enhance or cancel a line-of-sight signal.

## Governing equations

$$
E_{\rm rel}=1+a e^{j\phi},\quad P_{\rm rel}=1+a^2+2a\cos\phi,\quad r_1=\sqrt{\lambda d_1d_2/(d_1+d_2)}
$$

## Derivation, symbols and assumptions
a is reflected-to-direct amplitude, phi includes path and reflection phase. Fresnel radius in m. This two-ray expression normalizes to direct field and omits detailed geometry.

## Worked example

$$
a=0.5,\ \phi=180^\circ:\quad P_{\rm rel}=0.25,\qquad 10\log_{10}P_{\rm rel}\approx-6.02\ \mathrm{dB}
$$

## Engineering application
Indoor and outdoor chamber multipath can produce ripple; controlled environments suppress unwanted reflections.

## Knowledge check
What happens with equal amplitudes and opposite phase?

<details>
<summary>Answer</summary>

Ideal complete cancellation.

</details>

# 11.3 Path-loss models, fading and availability

## Physical intuition
Empirical path loss captures average environment behavior; random fading and shadowing capture residual variability.

## Governing equations

$$
L(d)=L(d_0)+10n\log_{10}(d/d_0)+X_\sigma
$$

## Derivation, symbols and assumptions
n path-loss exponent; X_sigma is a zero-mean Gaussian dB shadowing model with standard deviation sigma, not universal. Rayleigh fading models complex diffuse components with no dominant LOS; Rician includes dominant component.

## Worked example

$$
n=3,\ d/d_0=10:\quad L-L(d_0)=30\ \mathrm{dB}\ (X_\sigma=0)
$$

## Engineering application
Report link margin, outage assumptions and channel model rather than promising coverage from a single deterministic number.

## Knowledge check
Why is statistical modeling relevant here rather than required in Chapter Zero?

<details>
<summary>Answer</summary>

Channel variation and outage are intrinsically probabilistic.

</details>

# 11.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
