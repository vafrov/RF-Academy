# 8.1 L-network synthesis

## Physical intuition
Two ideal reactances can transform one positive resistance to another at a single frequency. Reactive networks do not create power.

## Governing equations

$$
Q=\sqrt{R_H/R_L-1},\quad |X_s|=Q R_L,\quad |B_p|=Q/R_H
$$

## Derivation, symbols and assumptions
For real unequal resistances, shunt element on high-resistance side, series on low side, series inductance and shunt capacitance in the low-pass realization. Complex loads require cancellation or generalized synthesis.

## Worked example

$$
R_L=25\ \Omega,\ R_H=50\ \Omega,\ f=1\ \mathrm{GHz}:\quad L_s=3.979\ \mathrm{nH},\ C_p=3.183\ \mathrm{pF}
$$

## Engineering application
Account for component Q, package parasitics, placement and frequency-dependent antenna impedance.

## Knowledge check
What happens to required Q as resistance ratio increases?

<details>
<summary>Answer</summary>

It increases.

</details>

# 8.2 Quarter-wave transformers and stubs

## Physical intuition
A quarter-wave line inverts impedance; open and short stubs add frequency-dependent susceptance or reactance.

## Governing equations

$$
Z_t=\sqrt{R_S R_L},\qquad Z_{\rm short}=jZ_0\tan\beta l,\quad Z_{\rm open}=-jZ_0\cot\beta l
$$

## Derivation, symbols and assumptions
Transformer formula for real positive load and source, lossless line exactly lambda_g/4. Shunt stubs combine admittances. Real lines have loss and discontinuities.

## Worked example

$$
R_S=50\ \Omega,\ R_L=100\ \Omega:\quad Z_t=70.71\ \Omega
$$

## Engineering application
Useful for narrowband distributed matching when physical dimensions permit.

## Knowledge check
Why is the transformer less effective away from its center frequency?

<details>
<summary>Answer</summary>

Electrical length no longer equals a quarter wavelength.

</details>

# 8.3 Tuning, loss and bandwidth trade-offs

## Physical intuition
A tuner changes the input impedance and may alter radiator current distribution. Better match does not guarantee better radiated power.

## Governing equations

$$
Z_{\rm RLC}=R+j(\omega L-1/(\omega C)),\quad f_0=1/(2\pi\sqrt{LC}),\quad Q_s=\omega_0 L/R
$$

## Derivation, symbols and assumptions
Series RLC is a local model of a resonance, not a whole antenna. R includes specified radiation and loss resistances. Separate tuner loss and mismatch in power accounting.

## Worked example

$$
L=5\ \mathrm{nH},\ C=1\ \mathrm{pF}:\quad f_0=2.251\ \mathrm{GHz}
$$

## Engineering application
Sweep tuning state versus frequency and validate realized efficiency, not just return loss.

## Knowledge check
If C increases at constant L, what happens to resonance?

<details>
<summary>Answer</summary>

It decreases as C to the negative one-half.

</details>

# 8.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
