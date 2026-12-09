# 7.1 Distributed lines and characteristic impedance

## Physical intuition
Voltage and current travel as waves when interconnect length is significant relative to wavelength.

## Governing equations

$$
\gamma=\sqrt{(R\prime+j\omega L\prime)(G\prime+j\omega C\prime)},\quad Z_0=\sqrt{\frac{R\prime+j\omega L\prime}{G\prime+j\omega C\prime}}
$$

## Derivation, symbols and assumptions
R prime ohm/m, L prime H/m, G prime S/m, C prime F/m. Lossless limit Z0=sqrt(L prime/C prime), velocity=1/sqrt(L prime C prime).

## Worked example

$$
L\prime=250\ \mathrm{nH/m},\ C\prime=100\ \mathrm{pF/m}:\quad Z_0=50\ \Omega,\ v_p=2\times10^8\ \mathrm{m/s}
$$

## Engineering application
A cable or flex may transform an impedance rather than just connect nodes.

## Knowledge check
What is the electrical length of 20 mm at 2 GHz for this line?

<details>
<summary>Answer</summary>

72 degrees.

</details>

# 7.2 Reflection coefficient, VSWR and Smith chart

## Physical intuition
The Smith chart is the complex reflection plane mapped from normalized impedance.

## Governing equations

$$
\Gamma=\frac{Z_L-Z_0}{Z_L+Z_0},\quad Z_L=Z_0\frac{1+\Gamma}{1-\Gamma},\quad\mathrm{VSWR}=\frac{1+|\Gamma|}{1-|\Gamma|}
$$

## Derivation, symbols and assumptions
Real positive reference Z0; passive loads have |Gamma|≤1. Return loss is −20 log10 |Gamma|; S11 dB is 20 log10 |Gamma|. Ideal lossless line rotates Gamma by −2 beta l toward generator.

## Worked example

$$
Z_L=25\ \Omega,\ Z_0=50\ \Omega:\quad\Gamma=-1/3,\ \mathrm{VSWR}=2,\ RL=9.54\ \mathrm{dB}
$$

## Engineering application
VNA calibration sets reference plane; a cable phase error rotates impedance.

## Knowledge check
What is Gamma for a short and an open?

<details>
<summary>Answer</summary>

−1 and +1, respectively.

</details>

# 7.3 Input impedance and two-port scattering

## Physical intuition
S parameters relate incident and outgoing normalized waves, with other ports terminated in their reference impedances.

## Governing equations

$$
Z_{\rm in}=Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l},\quad\mathbf b=\mathbf S\mathbf a
$$

## Derivation, symbols and assumptions
Lossless line. Use sin/cos form at quarter-wave to avoid tangent singularities. With matched port 2 termination, S21=b2/a1 and |S21|² is transmitted power ratio for real power-wave references.

## Worked example

$$
Z_0=50\ \Omega,\ Z_L=100\ \Omega,\ l=\lambda/4:\quad Z_{\rm in}=25\ \Omega
$$

## Engineering application
Use calibrated two-port measurements to examine cable loss, filters and antenna coupling.

## Knowledge check
Does S12=S21 imply a network is lossless?

<details>
<summary>Answer</summary>

No; it implies reciprocity for compatible reference definitions.

</details>

# 7.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
