# 4.1 Patterns, solid angle and directivity

## Physical intuition
A radiation pattern describes angular distribution, not total power. Directivity compares intensity to its spherical average.

## Governing equations

$$
U=r^2\langle S_r\rangle,\quad P_{\rm rad}=\int_0^{2\pi}\int_0^\pi U\sin\theta\,d\theta d\phi,\quad D=4\pi U/P_{\rm rad}
$$

## Derivation, symbols and assumptions
U W/sr. The sine weighting is the spherical area Jacobian. A normalized sin² theta intensity has integral 8 pi/3; its peak directivity is 1.5.

## Worked example

$$
D_{\max}=1.5\quad\Rightarrow\quad 10\log_{10}D=1.761\ \mathrm{dBi}
$$

## Engineering application
Do not estimate total radiation from one pattern cut without a symmetry assumption.

## Knowledge check
Can a lossless antenna have negative gain in some directions?

<details>
<summary>Answer</summary>

Yes, directional gain can be below isotropic even though its spherical mean is unity.

</details>

# 4.2 Gain, efficiency and realized gain

## Physical intuition
Mismatch determines accepted power; material loss determines how much accepted power radiates. Directionality redistributes radiation.

## Governing equations

$$
\eta_m=1-|\Gamma|^2,\quad\eta_r=P_{\rm rad}/P_{\rm acc},\quad\eta_{\rm tot}=\eta_m\eta_r,\quad G_{\rm realized}=\eta_{\rm tot}D
$$

## Derivation, symbols and assumptions
Single passive port, real positive reference impedance. Gain G=eta_r D excludes mismatch. All ratios linear; dB sums correspond to multiplying ratios.

## Worked example

$$
S_{11}=-10\ \mathrm{dB},\ \eta_r=0.7:\quad\eta_{\rm tot}=0.9(0.7)=0.63
$$

## Engineering application
A deep S11 minimum can coexist with poor radiation efficiency if loss absorbs power.

## Knowledge check
For 1 W incident, how much is reflected and dissipated in this example?

<details>
<summary>Answer</summary>

0.1 W reflected; 0.27 W dissipated; 0.63 W radiated.

</details>

# 4.3 Bandwidth, Q, aperture and reciprocity

## Physical intuition
Bandwidth must specify a criterion. An antenna’s receive effective aperture links incident flux to available received power.

## Governing equations

$$
\mathrm{FBW}=(f_H-f_L)/f_c,\quad A_e=\lambda^2G/(4\pi)
$$

## Derivation, symbols and assumptions
For reciprocal receiving antenna, matched load and polarization match, Ae m². Use gain excluding mismatch. Resonant Q relates stored energy to loss/radiation; bandwidth relation depends on response and threshold.

## Worked example

$$
f_L=2.4,\ f_H=2.5\ \mathrm{GHz}:\quad\mathrm{FBW}=4.08\%\ (f_c=2.45\ \mathrm{GHz})
$$

## Engineering application
Specify impedance bandwidth and efficiency bandwidth separately; both matter in a product.

## Knowledge check
Why is 10 dB return-loss bandwidth insufficient to establish usable bandwidth?

<details>
<summary>Answer</summary>

It does not establish radiation efficiency, pattern, polarization or system performance.

</details>

# 4.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
