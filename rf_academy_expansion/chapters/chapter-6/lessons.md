# 6.1 Rectangular microstrip patch

## Physical intuition
A patch supports a cavity-like resonance; fringing fields at open edges radiate. Effective permittivity accounts approximately for fields in air and substrate.

## Governing equations

$$
W=\frac{c}{2f}\sqrt{\frac{2}{\epsilon_r+1}},\quad\epsilon_{\rm eff}=\frac{\epsilon_r+1}{2}+\frac{\epsilon_r-1}{2}(1+12h/W)^{-1/2},\quad L=\frac{c}{2f\sqrt{\epsilon_{\rm eff}}}-2\Delta L
$$

## Derivation, symbols and assumptions
Use standard thin-substrate fringing approximation: Delta L/h=0.412(e_eff+0.3)(W/h+0.264)/[(e_eff−0.258)(W/h+0.8)]. Dominant mode, isolated rectangular patch, no feed correction. Dimensions m.

## Worked example

$$
f=2.45\ \mathrm{GHz},\ \epsilon_r=4.4,\ h=1.6\ \mathrm{mm}:\quad W\approx37.23\ \mathrm{mm},\ L\approx28.81\ \mathrm{mm}
$$

## Engineering application
Substrate loss, feed placement, fabrication and ground dimensions require EM validation.

## Knowledge check
Why is physical L smaller than half the guided wavelength?

<details>
<summary>Answer</summary>

Fringing increases the effective electrical length.

</details>

# 6.2 PIFA and chassis modes

## Physical intuition
Short and open boundaries can establish a quarter-wave-like current path. A finite chassis can participate strongly, so the radiator is not independent of its platform.

## Governing equations

$$
L_{\rm eff}\sim\frac{c}{4f\sqrt{\epsilon_{\rm eff}}},\qquad f\sim\frac{c}{4L_{\rm eff}\sqrt{\epsilon_{\rm eff}}}
$$

## Derivation, symbols and assumptions
Only a one-path resonance estimate, not a PIFA input-impedance formula. Feed location, short width, height, chassis modes and coupling must be solved or measured.

## Worked example

$$
f=900\ \mathrm{MHz},\ \epsilon_{\rm eff}=1.5:\quad L_{\rm eff}\sim68.0\ \mathrm{mm}
$$

## Engineering application
Evaluate feed/short position, ground current maps, mechanical loading and tuning state.

## Knowledge check
Does an electrically short element imply the entire device radiates weakly?

<details>
<summary>Answer</summary>

Not necessarily; it can excite a larger chassis mode.

</details>

# 6.3 Slots, horns and reflector apertures

## Physical intuition
Aperture size sets the angular scale of radiation. A slot can be interpreted through field equivalence; horns and reflectors shape aperture fields.

## Governing equations

$$
G\approx\eta_a\frac{4\pi A}{\lambda^2},\qquad G_{\rm dish}\approx\eta_a(\pi D/\lambda)^2
$$

## Derivation, symbols and assumptions
Aperture area A m²; aperture efficiency eta_a includes illumination and other specified losses. Approximation for electrically large apertures. Slot complementary patterns require ideal Babinet conditions; not a generic finite-chassis formula.

## Worked example

$$
D=0.6\ \mathrm m,\ f=10\ \mathrm{GHz},\ \eta_a=0.6:\quad G\approx33.75\ \mathrm{dBi}
$$

## Engineering application
Aperture illumination trades sidelobes, beamwidth and efficiency.

## Knowledge check
At fixed dish diameter, what happens to ideal gain if f doubles?

<details>
<summary>Answer</summary>

It rises by 6.02 dB if aperture efficiency is unchanged.

</details>

# 6.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
