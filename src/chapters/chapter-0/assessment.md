# Diagnostic (answers after questions)
1. What is the magnitude of $\mathbf{r}=(3,4,12)\ \mathrm{m}$?
2. What is the dot product of two perpendicular nonzero vectors?
3. Which vector operator describes local circulation?
4. Give $1+j$ in polar form.
5. What is the free-space wavelength at $3\ \mathrm{GHz}$?
6. Convert $30\ \mathrm{dBm}$ to watts.
7. What does negative reactance indicate for an ideal passive element?

Answers: $13\ \mathrm{m}$; $0$; curl; $\sqrt{2}\angle45^\circ$; approximately $10\ \mathrm{cm}$; $1\ \mathrm{W}$; capacitive.

# Level 1 — Understand
1. Which is a vector: frequency, electric field, power, or efficiency?
2. When is the dot product of nonzero real vectors zero: parallel, perpendicular, antiparallel, or always?
3. Evaluate $\hat{\mathbf{x}}\times\hat{\mathbf{y}}$: $\hat{\mathbf{z}}$, $-\hat{\mathbf{z}}$, $\hat{\mathbf{x}}$, or zero?
4. Which coordinate system is commonly used to describe far-field antenna patterns?
5. Which operator maps a scalar field to a vector field?
6. What physical behavior does divergence describe locally?
7. Which theorem connects curl integrated over a surface to circulation around its boundary?
8. A sinusoidal phasor represents which quantities?
9. Under the $e^{j\omega t}$ convention, what factor represents time differentiation?
10. If free-space frequency doubles, what happens to wavelength?
11. What is the power change when power doubles?
12. What reference power does dBm use?
13. What does positive reactance indicate for an ideal passive element?
14. Does zero reactance guarantee a $50\ \Omega$ match?

Answers: 1. Electric field (magnitude and direction); 2. Perpendicular ($\cos90^\circ=0$); 3. $\hat{\mathbf{z}}$ (right-hand rule); 4. Spherical; 5. Gradient; 6. Net outflow; 7. Stokes' theorem; 8. Amplitude and phase; 9. $j\omega$; 10. Wavelength halves ($\lambda=c/f$); 11. $3.01\ \mathrm{dB}$; 12. $1\ \mathrm{mW}$; 13. Inductive; 14. No, the real part must also be $50\ \Omega$.

# Level 2 — Calculate
1. Find the magnitude of $(6,-2,3)$.
2. Evaluate $(2,3,1)\cdot(4,-1,2)$.
3. Convert $(3,4,0)\ \mathrm{m}$ to spherical coordinates.
4. Find the divergence of $\mathbf{F}=(4x,-2y,3z)$.
5. Give $-3+j3$ in polar form.
6. Find the free-space wavelength at $5\ \mathrm{GHz}$.
7. Convert $27\ \mathrm{dBm}$ to watts.
8. Add independent powers of $15\ \mathrm{dBm}$ and $18\ \mathrm{dBm}$.
9. Find the reactance of a $2\ \mathrm{pF}$ capacitor at $2\ \mathrm{GHz}$.

Solutions:
1. $\sqrt{6^2+(-2)^2+3^2}=7$.
2. $2(4)+3(-1)+1(2)=7$.
3. $r=5\ \mathrm{m},\ \theta=90^\circ,\ \phi=53.13^\circ$.
4. $4-2+3=5$.
5. $4.243\angle135^\circ$.
6. $\lambda=c/f=59.96\ \mathrm{mm}$.
7. $10^{(27-30)/10}=0.5012\ \mathrm{W}$.
8. Convert to linear units before addition:

$$
\begin{aligned}
P_{\mathrm{sum}}&=10^{15/10}+10^{18/10}=94.72\ \mathrm{mW},\\
P_{\mathrm{sum,dBm}}&=10\log_{10}(94.72)=19.76\ \mathrm{dBm}.
\end{aligned}
$$

9. $X_C=-1/(2\pi fC)=-39.79\ \Omega$.

# Level 3 — Synthetic antenna engineering assignment
Given $f=2.4\ \mathrm{GHz}$, $Z_0=50\ \Omega$, $Z_L=35-j15\ \Omega$, incident power $P_{\mathrm{inc}}=23\ \mathrm{dBm}$, radiation efficiency $\eta_{\mathrm{rad}}=70\%$, and ideal linear polarization mismatch angle $\theta=30^\circ$:

A. Find $\lambda$ and $\lambda/4$.
B. Find impedance magnitude and phase.
C. Use the reflection coefficient to calculate $\Gamma$, $|\Gamma|$, $S_{11}$, and return loss.
D. Find mismatch efficiency, accepted power, total efficiency, and total radiated power.
E. Find the polarization factor and loss. Does this change transmitter total radiated power?

Solutions:

$$
\begin{aligned}
\lambda&=\frac{c}{f}=124.91\ \mathrm{mm},&
\lambda/4&=31.23\ \mathrm{mm},\\
|Z_L|&=\sqrt{35^2+15^2}=38.08\ \Omega,&
\angle Z_L&=-23.20^\circ.
\end{aligned}
$$

With the load reflection coefficient referenced to $Z_0$:

$$
\begin{aligned}
\Gamma&=\frac{Z_L-Z_0}{Z_L+Z_0}
=\frac{-15-j15}{85-j15}
=-0.14094-j0.20134,\\
|\Gamma|&=0.24577,\qquad
S_{11}=20\log_{10}|\Gamma|\approx-12.19\ \mathrm{dB},\\
\mathrm{Return\ loss}&=-S_{11}\approx12.19\ \mathrm{dB}.
\end{aligned}
$$

$$
\begin{aligned}
\eta_{\mathrm{m}}&=1-|\Gamma|^2=93.96\%,\\
P_{\mathrm{inc}}&=10^{(23-30)/10}=199.53\ \mathrm{mW},\\
P_{\mathrm{accepted}}&=P_{\mathrm{inc}}\eta_{\mathrm{m}}=187.47\ \mathrm{mW},\\
\eta_{\mathrm{total}}&=\eta_{\mathrm{m}}\eta_{\mathrm{rad}}=65.77\%,\\
\mathrm{TRP}&=P_{\mathrm{inc}}\eta_{\mathrm{total}}
=131.23\ \mathrm{mW}\approx21.18\ \mathrm{dBm}.
\end{aligned}
$$

For ideal linear polarizations, $\mathrm{PLF}=\cos^2\theta=0.75$, a received-power loss of $-10\log_{10}(0.75)=1.25\ \mathrm{dB}$. This changes received power for the stated receiving polarization, not transmitter TRP.

Experiment: set $Z_L=50\ \Omega$ and radiation efficiency to $20\%$. A perfect match still radiates only $20\%$ of incident power. Good matching does not guarantee good radiation efficiency.
