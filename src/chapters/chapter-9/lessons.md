# 9.1 Mutual impedance and coupled power

## Physical intuition
Current on one antenna produces field and voltage at another. Mutual impedance relates these in a linear multiport representation.

## Governing equations

$$
\begin{bmatrix}V_1\\V_2\end{bmatrix}=\begin{bmatrix}Z_{11}&Z_{12}\\Z_{21}&Z_{22}\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix},\quad P_{2}/P_{\rm inc,1}=|S_{21}|^2
$$

## Derivation, symbols and assumptions
The impedance parameters $Z_{ij}$ are in ohms. With real power-wave reference impedances and the other ports matched, $S_{21}$ is a complex transmission coefficient and $|S_{21}|^2$ is the coupled power fraction. For a reciprocal network, $Z_{12}=Z_{21}$. Isolation is commonly reported as $-20\log_{10}|S_{21}|$ in dB.

## Worked example

$$
S_{21}=-15\ \mathrm{dB}:\quad |S_{21}|^2=0.03162
$$

## Engineering application
Coupled power can degrade simultaneous radios; mismatch, radiated power and loss are separate.

## Knowledge check
Can two antennas have low isolation yet low pattern correlation?

<details>
<summary>Answer</summary>

Yes; coupling and correlation are different metrics.

</details>

# 9.2 Active reflection and simultaneous excitation

## Physical intuition
The reflected wave at a port includes contributions from other driven ports, so standalone S11 cannot predict every simultaneous state.

## Governing equations

$$
\Gamma_{{\rm active},i}=\frac{(\mathbf S\mathbf a)_i}{a_i},\qquad\mathrm{TARC}=\sqrt{\frac{\sum_i|b_i|^2}{\sum_i|a_i|^2}}
$$

## Derivation, symbols and assumptions
Coherent same-frequency normalized power waves; active coefficient undefined for undriven port. Passive total outgoing port power cannot exceed incident. Different-frequency transmitters need per-frequency evaluation.

## Worked example

$$
S_{11}=S_{22}=0.2,\ S_{12}=S_{21}=0.3,\ a=[1,1]^T:\quad\mathrm{TARC}=0.5
$$

## Engineering application
Use phase-aware model for coherent excitations; do not directly combine unrelated band phasors.

## Knowledge check
What is TARC for the same S matrix and a=[1,−1]?

<details>
<summary>Answer</summary>

0.1.

</details>

# 9.3 Chassis modes and envelope correlation

## Physical intuition
A conducting platform can support several current modes. MIMO diversity depends on how embedded radiation fields overlap in the propagation environment.

## Governing equations

$$
\rho_e=\frac{|\int\mathbf F_1\cdot\mathbf F_2^*\,d\Omega|^2}{\int|\mathbf F_1|^2d\Omega\int|\mathbf F_2|^2d\Omega}
$$

## Derivation, symbols and assumptions
Uniform isotropic angular environment, consistent polarization basis and embedded patterns; weighted environment needs weighted integrals. S-only ECC approximation is unreliable with appreciable losses.

## Worked example

$$
\mathbf F_2=\mathbf F_1:\quad\rho_e=1;\qquad\int\mathbf F_1\cdot\mathbf F_2^*d\Omega=0\Rightarrow\rho_e=0
$$

## Engineering application
Use surface currents and embedded patterns to distinguish modal coupling, mismatch and radiated diversity.

## Knowledge check
Can ECC be inferred from isolation alone?

<details>
<summary>Answer</summary>

No.

</details>

# 9.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
