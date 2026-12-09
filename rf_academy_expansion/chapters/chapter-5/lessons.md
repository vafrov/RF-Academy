# 5.1 Half-wave dipole

## Physical intuition
Standing current is largest near the center and small at the ends. The pattern is broadside, with an axial null.

## Governing equations

$$
F(\theta)=\frac{\cos[(\pi/2)\cos\theta]}{\sin\theta},\qquad L\approx\lambda/2
$$

## Derivation, symbols and assumptions
Thin, straight, lossless isolated half-wave current approximation; use limiting zero at poles. Feed impedance near resonant thin dipole is roughly 70 ohms; exact half-wave length is not exactly resonant.

## Worked example

$$
f=2.4\ \mathrm{GHz}:\quad L_{\rm ideal}=62.46\ \mathrm{mm}
$$

## Engineering application
Start with length estimate, then account for conductor diameter, feed, enclosure and surroundings.

## Knowledge check
Why is the pattern zero on the wire axis?

<details>
<summary>Answer</summary>

The transverse far-field contributions vanish along the current direction.

</details>

# 5.2 Quarter-wave monopole and image theory

## Physical intuition
An ideal conducting plane supplies an image, producing half a dipole’s field geometry in the upper hemisphere.

## Governing equations

$$
L\approx\lambda/4,\quad R_{\rm in}\approx R_{\rm dipole}/2,\quad D_{\rm mono}\approx2D_{\rm dipole}
$$

## Derivation, symbols and assumptions
Infinite perfectly conducting plane, vertical thin wire, equal current. Lower hemisphere is zero. Finite ground changes current, pattern and impedance.

## Worked example

$$
f=915\ \mathrm{MHz}:\quad L\approx81.91\ \mathrm{mm}
$$

## Engineering application
Counterpoise and enclosure become part of a practical antenna.

## Knowledge check
Why can changing ground size detune a monopole?

<details>
<summary>Answer</summary>

It changes return currents and electromagnetic boundary conditions.

</details>

# 5.3 Electrically small loop

## Physical intuition
A small loop behaves like a magnetic dipole; its radiation resistance scales strongly with area and electrical size.

## Governing equations

$$
R_r=320\pi^4(N A/\lambda^2)^2
$$

## Derivation, symbols and assumptions
Uniform in-phase current, small loop perimeter compared with lambda, N turns, area A m². Ignore turn spacing and conductor/proximity losses in this formula.

## Worked example

$$
A=5\times10^{-5}\ \mathrm{m^2},\ f=1\ \mathrm{GHz},\ N=1:\quad R_r\approx0.00964\ \Omega
$$

## Engineering application
Low Rr can make small-loop efficiency limited by conductor loss. Larger loops have nonuniform current and need a different model.

## Knowledge check
If loop area doubles in the small-loop regime, how does Rr change?

<details>
<summary>Answer</summary>

It quadruples.

</details>

# 5.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
