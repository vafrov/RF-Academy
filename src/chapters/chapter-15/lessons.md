# 15.1 VNA calibration and de-embedding

## Physical intuition
Calibration removes repeatable systematic errors to a specified reference plane. De-embedding removes a modeled fixture after calibration.

## Governing equations

$$
\Gamma_{\rm meas}=\Gamma_L e^{-2(\alpha+j\beta)l}\quad\text{(ideal matched uniform fixture)}
$$

## Derivation, symbols and assumptions
Alpha Np/m; beta rad/m. General fixture requires network de-embedding, not scalar phase correction. SOLT or TRL choice depends on standards, geometry and frequency.

## Worked example

$$
\alpha l=0.1:\quad 20\log_{10}|\Gamma_{\rm meas}/\Gamma_L|=-1.737\ \mathrm{dB}
$$

## Engineering application
Cable movement, connector repeatability and fixture coupling can create apparent changes.

## Knowledge check
Can fixture loss make a poor match look better?

<details>
<summary>Answer</summary>

Yes; it attenuates the returning wave.

</details>

# 15.2 Radiation patterns, gain, TRP and TIS

## Physical intuition
OTA measures radiated behavior, not just port match. TRP integrates directional radiated intensity over the sphere.

## Governing equations

$$
\mathrm{TRP}=\int U\,d\Omega=\frac1{4\pi}\int \mathrm{EIRP}(\theta,\phi)\,d\Omega
$$

## Derivation, symbols and assumptions
Integrate linear watts, both orthogonal polarizations as applicable, with solid-angle weighting. TIS is a receiver metric derived from directional sensitivity by specified inverse-power integration; measurement protocol matters.

## Worked example

$$
\mathrm{TRP}=0.1\ \mathrm W:\quad\mathrm{TRP}_{\rm dBm}=20\ \mathrm{dBm}
$$

## Engineering application
Check chamber range, polarization calibration, angular sampling, cable influence and reference power.

## Knowledge check
Why is averaging dBm over angles incorrect for TRP?

<details>
<summary>Answer</summary>

Logarithmic values are not linear power and equal theta increments do not subtend equal solid angles.

</details>

# 15.3 Repeatability, uncertainty and correlation

## Physical intuition
Repeated measurements separate random variation from shifts. Bias and uncertainty cannot be eliminated merely by averaging.

## Governing equations

$$
\bar x=\frac1n\sum_i x_i,\quad s=\sqrt{\frac{\sum_i(x_i-\bar x)^2}{n-1}},\quad u_{\bar x}=s/\sqrt n
$$

## Derivation, symbols and assumptions
Independent repeat measurements, sample standard deviation and standard error of mean; correlated or systematic errors require separate terms. Compare linear efficiency or explicitly defined dB deltas.

## Worked example

$$
x=[58,60,62]\ \%:\quad\bar x=60\%,\ s=2\ \mathrm{pp},\ u_{\bar x}=1.155\ \mathrm{pp}
$$

## Engineering application
Use golden devices, randomized retest, fixture controls and uncertainty budgets.

## Knowledge check
Does repeated measurement eliminate calibration bias?

<details>
<summary>Answer</summary>

No.

</details>

# 15.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
