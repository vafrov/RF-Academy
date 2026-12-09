# 0.0 Introduction
Vectors describe fields, calculus describes spatial and temporal variation, complex numbers describe amplitude and phase, differential equations describe propagation, and logarithms simplify RF power. The examples use SI units, right-handed coordinates, polar angle $\theta$ from $+z$, azimuth $\phi$ from $+x$ toward $+y$, and the $e^{j\omega t}$ phasor convention. Use the diagnostic in assessment.md to select review topics.

# 0.1 Vector algebra and coordinates
## 0.1.1 Scalars, vectors and unit vectors
A scalar has magnitude only (frequency, power); a vector has magnitude and direction (electric field). In Cartesian coordinates, the vector $\mathbf{A}$ has components $A_x,A_y,A_z$ along the unit vectors $\hat{\mathbf{x}},\hat{\mathbf{y}},\hat{\mathbf{z}}$:

$$
\mathbf{A}=A_x\hat{\mathbf{x}}+A_y\hat{\mathbf{y}}+A_z\hat{\mathbf{z}},\qquad
\hat{\mathbf{A}}=\frac{\mathbf{A}}{\lVert\mathbf{A}\rVert}\quad(\mathbf{A}\ne\mathbf{0}).
$$

The components have the same units as $\mathbf{A}$; unit vectors are dimensionless.
## 0.1.2 Addition, subtraction and magnitude
Add or subtract corresponding components. The Euclidean magnitude is

$$
\lVert\mathbf{A}\rVert=\sqrt{A_x^2+A_y^2+A_z^2}.
$$

Worked example, with components in metres:

$$
\begin{aligned}
\lVert(3,4,12)\rVert&=\sqrt{3^2+4^2+12^2}=13\ \mathrm{m},\\
(3,4,0)+(1,-2,0)&=(4,2,0)\ \mathrm{m}.
\end{aligned}
$$
## 0.1.3 Dot products and projections
For real vectors $\mathbf{A}$ and $\mathbf{B}$, the dot product gives a scalar and the angle $\theta$ between them. The projection of $\mathbf{A}$ onto a unit direction $\hat{\mathbf{b}}$ is shown below.

$$
\begin{aligned}
\mathbf{A}\cdot\mathbf{B}
&=\lVert\mathbf{A}\rVert\lVert\mathbf{B}\rVert\cos\theta
=A_xB_x+A_yB_y+A_zB_z,\\
A_{\parallel}&=\mathbf{A}\cdot\hat{\mathbf{b}},\qquad
\mathbf{A}_{\parallel}=(\mathbf{A}\cdot\hat{\mathbf{b}})\hat{\mathbf{b}}.
\end{aligned}
$$

Parallel vectors have maximum positive dot product, perpendicular vectors zero, antiparallel vectors maximum negative magnitude. Example: $\mathbf{A}=(3,4,0)$ and $\mathbf{B}=(2,1,0)$ give $\mathbf{A}\cdot\mathbf{B}=10$ and $\theta=\cos^{-1}(10/(5\sqrt{5}))\approx26.57^\circ$. For ideal linear polarization, the polarization factor is $\mathrm{PLF}=\cos^2\theta$; at $60^\circ$ it is $25\%$. This is a preview of Chapter 5, not a general antenna-efficiency formula. Practice: $(2,3,0)\cdot(4,-2,0)=2$.
## 0.1.4 Cross products
The cross product of real vectors is perpendicular to both; its direction follows the right-hand rule. Its components and magnitude are

$$
\mathbf{A}\times\mathbf{B}=
\begin{vmatrix}
\hat{\mathbf{x}}&\hat{\mathbf{y}}&\hat{\mathbf{z}}\\
A_x&A_y&A_z\\
B_x&B_y&B_z
\end{vmatrix},\qquad
\lVert\mathbf{A}\times\mathbf{B}\rVert=
\lVert\mathbf{A}\rVert\lVert\mathbf{B}\rVert\sin\theta.
$$

For example, $\mathbf{E}=(10,0,0)\ \mathrm{V/m}$ and $\mathbf{H}=(0,0.025,0)\ \mathrm{A/m}$ give the instantaneous power-flux density $\mathbf{S}=\mathbf{E}\times\mathbf{H}=0.25\hat{\mathbf{z}}\ \mathrm{W/m^2}$. Time-averaged phasor power follows in Chapter 4.
## 0.1.5 Coordinate systems
Cartesian coordinates $(x,y,z)$ suit planar geometry; cylindrical coordinates $(\rho,\phi,z)$ suit coaxial structures and wires; spherical coordinates $(r,\theta,\phi)$ are common for antenna patterns. The spherical convention is $\theta$ from $+z$ and $\phi$ from $+x$ toward $+y$. Non-Cartesian basis vectors vary with position. In the far field, the electric field is transverse:

$$
\mathbf{E}\approx E_\theta\hat{\boldsymbol{\theta}}+
E_\phi\hat{\boldsymbol{\phi}}.
$$
## 0.1.6 Transformations
For Cartesian position $(x,y,z)$ in metres, cylindrical coordinates are $(\rho,\phi,z)$ and spherical coordinates are $(r,\theta,\phi)$. Here $\theta$ is measured from $+z$ and $\phi$ from $+x$ toward $+y$.

$$
\begin{aligned}
\rho&=\sqrt{x^2+y^2},&\phi&=\operatorname{atan2}(y,x),&
x&=\rho\cos\phi,&y&=\rho\sin\phi,\\
r&=\sqrt{x^2+y^2+z^2},&\theta&=\cos^{-1}(z/r),&
x&=r\sin\theta\cos\phi,\\
&&&&y&=r\sin\theta\sin\phi,&z&=r\cos\theta.
\end{aligned}
$$

Worked example:

$$
\begin{aligned}
(x,y,z)&=(3,4,12)\ \mathrm{m},\\
r&=\sqrt{3^2+4^2+12^2}=13\ \mathrm{m},\\
\theta&=\cos^{-1}(12/13)=22.62^\circ,\qquad
\phi=\operatorname{atan2}(4,3)=53.13^\circ.
\end{aligned}
$$

Azimuth is undefined on the $z$ axis; polar angle is undefined at the origin. Vector components transform separately from position coordinates; the coordinate lab demonstrates the distinction.

# 0.2 Calculus and vector calculus
## 0.2.1 Ordinary and partial derivatives
Derivatives describe rates of change. For a scalar field $f(x,y)$, a partial derivative varies one coordinate while holding the other fixed:

$$
\begin{aligned}
\frac{d}{dx}(3x^2)&=6x,\\
f(x,y)=3x^2+2xy:\qquad
\frac{\partial f}{\partial x}&=6x+2y,\qquad
\frac{\partial f}{\partial y}=2x.
\end{aligned}
$$

In field theory, fields can depend on position $(x,y,z)$ and time $t$.
## 0.2.2 Spatial versus temporal variation
For $E(z,t)=E_0\cos(\omega t-\beta z)$, $E_0$ is in V/m, $\omega$ in rad/s, and $\beta$ in rad/m. Differentiating illustrates temporal and spatial rates:

$$
\frac{\partial E}{\partial t}=-\omega E_0\sin(\omega t-\beta z),\qquad
\frac{\partial E}{\partial z}=\beta E_0\sin(\omega t-\beta z).
$$

The derivatives have units V/(m·s) and V/m², respectively. Maxwell's equations connect these field variations.
## 0.2.3 Integrals
A line integral accumulates a field along a path, a surface integral measures flux, and a volume integral accumulates a distributed quantity:

$$
\int_C\mathbf{F}\cdot d\boldsymbol{\ell},\qquad
\int_S\mathbf{F}\cdot d\mathbf{A},\qquad
\int_V f\,dV.
$$

A uniform $5\ \mathrm{V/m}$ field along a $2\ \mathrm{m}$ path parallel to the field gives $\int_C\mathbf{E}\cdot d\boldsymbol{\ell}=10\ \mathrm{V}$; the corresponding electrostatic potential change along that path is $-10\ \mathrm{V}$.
## 0.2.4 Differential elements
In Cartesian, cylindrical, and spherical coordinates, the volume elements and spherical solid-angle element are

$$
dV=dx\,dy\,dz
=\rho\,d\rho\,d\phi\,dz
=r^2\sin\theta\,dr\,d\theta\,d\phi,\qquad
d\Omega=\sin\theta\,d\theta\,d\phi.
$$

At fixed radius, $dA=r^2d\Omega$ and $\int_{4\pi}d\Omega=4\pi\ \mathrm{sr}$. Uniform angular samples are not equal-area samples, an important distinction when integrating antenna power.
## 0.2.5 Del
In Cartesian coordinates, the del operator is

$$
\boldsymbol{\nabla}=
\hat{\mathbf{x}}\frac{\partial}{\partial x}
+\hat{\mathbf{y}}\frac{\partial}{\partial y}
+\hat{\mathbf{z}}\frac{\partial}{\partial z}.
$$
## 0.2.6 Gradient
The gradient points in the direction of greatest increase of a scalar field. For electrostatic potential $V$ in volts, $\mathbf{E}=-\boldsymbol{\nabla}V$:

$$
\boldsymbol{\nabla}f=
\hat{\mathbf{x}}\frac{\partial f}{\partial x}
+\hat{\mathbf{y}}\frac{\partial f}{\partial y}
+\hat{\mathbf{z}}\frac{\partial f}{\partial z},\qquad
V=3x^2+2y\ \Longrightarrow\
\mathbf{E}=-6x\hat{\mathbf{x}}-2\hat{\mathbf{y}}.
$$

The coefficients carry the units needed for $V$ to be in volts and $\mathbf{E}$ in V/m.
## 0.2.7 Divergence
Divergence is the local net outflow per unit volume of a vector field:

$$
\boldsymbol{\nabla}\cdot\mathbf{F}
=\frac{\partial F_x}{\partial x}
+\frac{\partial F_y}{\partial y}
+\frac{\partial F_z}{\partial z}.
$$

For $\mathbf{F}=(2x,3y,z)$, $\boldsymbol{\nabla}\cdot\mathbf{F}=2+3+1=6$. Positive values indicate local net outflow, negative values inflow; zero divergence does not mean a zero field.
## 0.2.8 Curl
Curl describes local circulation:

$$
\boldsymbol{\nabla}\times\mathbf{F}=
\left(
\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z},\
\frac{\partial F_x}{\partial z}-\frac{\partial F_z}{\partial x},\
\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}
\right).
$$

For $\mathbf{F}=(-y,x,0)$, the curl is $2\hat{\mathbf{z}}$.
## 0.2.9 Laplacian
For a scalar field $f$ in Cartesian coordinates, the Laplacian is the divergence of its gradient:

$$
\nabla^2 f=\boldsymbol{\nabla}\cdot\boldsymbol{\nabla}f
=\frac{\partial^2f}{\partial x^2}
+\frac{\partial^2f}{\partial y^2}
+\frac{\partial^2f}{\partial z^2}.
$$

For $f=x^2+y^2+z^2$, $\nabla^2f=6$. For smooth fields, $\boldsymbol{\nabla}\times\boldsymbol{\nabla}f=\mathbf{0}$ and $\boldsymbol{\nabla}\cdot(\boldsymbol{\nabla}\times\mathbf{F})=0$.
## 0.2.10 Divergence theorem
The divergence theorem equates volume-integrated divergence to outward flux through a closed boundary:

$$
\int_V\boldsymbol{\nabla}\cdot\mathbf{F}\,dV
=\oint_{\partial V}\mathbf{F}\cdot d\mathbf{A}.
$$

For $\mathbf{F}=(x,y,z)$ on the unit cube $[0,1]^3$, divergence is $3$; each of the three positive faces contributes $1$ to the outward flux and the negative faces contribute zero. Both integrals equal $3$. This is a bridge to Gauss's law.
## 0.2.11 Stokes theorem
With the right-hand orientation convention, Stokes' theorem relates circulation around a boundary to curl over its surface:

$$
\oint_{\partial S}\mathbf{F}\cdot d\boldsymbol{\ell}
=\int_S(\boldsymbol{\nabla}\times\mathbf{F})\cdot d\mathbf{A}.
$$

For $\mathbf{F}=(-y,x,0)$ on a unit disk, curl is $2\hat{\mathbf{z}}$ and the surface integral is $2\pi$; the boundary field is tangent with magnitude one, so its circulation is also $2\pi$. This bridges to Faraday's and Ampère's laws.

# 0.3 Complex numbers and phasors
## 0.3.1–0.3.3 Representations
Complex numbers encode two orthogonal components, useful for amplitude and phase. With $j^2=-1$, magnitude and phase of $z=a+jb$ are

$$
z=a+jb,\qquad |z|=\sqrt{a^2+b^2},\qquad \phi=\operatorname{atan2}(b,a).
$$

For example, $3+j4=5\angle53.13^\circ$.
## 0.3.4 Euler identity
Euler's identity follows by grouping the real and imaginary terms of the exponential Taylor series:

$$
e^{j\phi}=\cos\phi+j\sin\phi,\qquad z=|z|e^{j\phi}.
$$
## 0.3.5 Arithmetic
For $z_1=3+j4$ and $z_2=1-j2$, rectangular form is convenient for addition and subtraction; multiplication and division give

$$
\begin{aligned}
z_1+z_2&=4+j2,&z_1-z_2&=2+j6,\\
z_1z_2&=11-j2,&z_1/z_2&=-1+j2.
\end{aligned}
$$

In polar form, multiplication multiplies magnitudes and adds phases.
## 0.3.6 Conjugate
The complex conjugate reverses the sign of the imaginary component:

$$
z=a+jb,\qquad z^*=a-jb,\qquad zz^*=|z|^2.
$$

Conjugation is used in complex power and correlation.
## 0.3.7–0.3.8 Sinusoids and phasors
Under the $e^{j\omega t}$ convention, a sinusoidal voltage with peak amplitude $V_0$ and phase $\phi$ is represented by a fixed peak phasor $\tilde V$:

$$
v(t)=V_0\cos(\omega t+\phi)
=\operatorname{Re}\{\tilde V e^{j\omega t}\},\qquad
\tilde V=V_0e^{j\phi}.
$$

The phasor is fixed; its time-varying representation rotates.
## 0.3.9 Differentiation and integration
For a sinusoidal steady-state quantity represented using $e^{j\omega t}$, time differentiation becomes multiplication by $j\omega$ and time integration becomes division by $j\omega$ for nonzero frequency:

$$
\frac{d}{dt}\ \longleftrightarrow\ j\omega,\qquad
\int dt\ \longleftrightarrow\ \frac{1}{j\omega}.
$$

The integration relation excludes the DC integration constant. These substitutions simplify frequency-domain Maxwell equations.
## 0.3.10 Peak and RMS
For a sinusoid across a resistive load $R$, the RMS voltage and average power are

$$
V_{\mathrm{rms}}=\frac{V_{\mathrm{peak}}}{\sqrt{2}},\qquad
P=\frac{V_{\mathrm{rms}}^2}{R}
=\frac{V_{\mathrm{peak}}^2}{2R}.
$$

Worked example:

$$
V_{\mathrm{peak}}=10\ \mathrm{V},\ R=50\ \Omega
\ \Longrightarrow\
P=\frac{10^2}{2(50)}=1\ \mathrm{W}.
$$

Confusing peak and RMS conventions causes a 3.01 dB error.

# 0.4 Differential equations and wave mathematics
## 0.4.1–0.4.2 ODE and PDE
An ordinary differential equation (ODE) uses one independent variable, while a partial differential equation (PDE) uses multiple variables. For example, a first-order decay ODE and the one-dimensional lossless wave equation are

$$
\frac{dy}{dt}=-ay,\qquad
\frac{\partial^2 E}{\partial z^2}
=\frac{1}{v_p^2}\frac{\partial^2 E}{\partial t^2}.
$$
## 0.4.3 Exponential decay
Separating variables and applying the initial condition $y(0)=y_0$ gives

$$
\begin{aligned}
\frac{dy}{y}&=-a\,dt,&
\ln|y|&=-at+C,&
y(t)&=y_0e^{-at}.
\end{aligned}
$$

For a uniform medium with attenuation constant $\alpha$ in Np/m and distance $z$ in metres, field amplitude decays as $e^{-\alpha z}$, power as $e^{-2\alpha z}$, and loss is $8.686\alpha z$ dB. This model excludes spreading and reflections.
## 0.4.4 Sinusoidal solutions
The oscillator equation and its sinusoidal solution are

$$
\frac{d^2y}{dt^2}+\omega^2y=0,\qquad
y(t)=A\cos(\omega t)+B\sin(\omega t).
$$

Differentiating the proposed solution twice verifies it.
## 0.4.5–0.4.6 Frequency and wavelength
For frequency $f$ in hertz and phase velocity $v_p$ in m/s, period $T$, angular frequency $\omega$, wavelength $\lambda$, and phase constant $\beta$ are

$$
T=\frac{1}{f},\qquad
\omega=2\pi f,\qquad
\lambda=\frac{v_p}{f},\qquad
\beta=\frac{2\pi}{\lambda}.
$$

In free space $v_p=c=299\,792\,458\ \mathrm{m/s}$. At $2.4\ \mathrm{GHz}$:

$$
\begin{aligned}
\lambda&=\frac{c}{f}
=\frac{299\,792\,458\ \mathrm{m/s}}{2.4\times10^9\ \mathrm{s^{-1}}}
=124.91\ \mathrm{mm},\\
\lambda/4&=31.23\ \mathrm{mm}.
\end{aligned}
$$

Actual antenna dimensions depend on geometry, materials, and loading.
## 0.4.7 Traveling waves
A wave traveling in the positive $z$ direction has phase $\omega t-\beta z$. Holding phase constant gives the phase velocity:

$$
E(z,t)=E_0\cos(\omega t-\beta z),\qquad
\omega-\beta\frac{dz}{dt}=0,\qquad
v_p=\frac{dz}{dt}=\frac{\omega}{\beta}.
$$
## 0.4.8–0.4.9 Superposition and standing waves
Equal-amplitude counterpropagating waves form a standing wave with fixed nodes and antinodes. For reverse-to-forward amplitude ratio $r$, where $0\le r\le1$, the standing-wave ratio is

$$
\cos(\omega t-\beta z)+\cos(\omega t+\beta z)
=2\cos(\omega t)\cos(\beta z),\qquad
\mathrm{SWR}=\frac{1+r}{1-r}.
$$

SWR is infinite at $r=1$. This is an ideal lossless one-dimensional preview.
## 0.4.10 Fourier analysis
A periodic signal can be decomposed into a fundamental and its harmonics. For a unit symmetric square wave, the odd-harmonic approximation using $N$ terms is

$$
f(t)=a_0+\sum_{n=1}^{\infty}
\left[a_n\cos(n\omega_0t)+b_n\sin(n\omega_0t)\right],\qquad
x_N(t)=\frac{4}{\pi}\sum_{n=0}^{N-1}
\frac{\sin((2n+1)\omega_0t)}{2n+1}.
$$

The approximation exhibits Gibbs overshoot near discontinuities. RF applications include bandwidth, modulation, and spectrum analysis.

# 0.5 Decibels and RF power
## 0.5.1–0.5.2 Logarithms
Decibels express a power ratio logarithmically. For powers $P_1,P_2$ in the same units:

$$
G_{\mathrm{dB}}=10\log_{10}\!\left(\frac{P_2}{P_1}\right),\qquad
\frac{P_2}{P_1}=10^{G_{\mathrm{dB}}/10}.
$$

Ratios $0.01,0.1,0.5,1,2,10,100$ correspond to approximately $-20,-10,-3.01,0,3.01,10,20\ \mathrm{dB}$.
## 0.5.3 Amplitude ratios
For equal resistive impedances, power is proportional to squared voltage, so

$$
G_{\mathrm{dB}}=20\log_{10}\left|\frac{V_2}{V_1}\right|.
$$

For unequal resistances $R_1$ and $R_2$, assuming RMS voltages across those resistances:

$$
G_{\mathrm{dB}}=
20\log_{10}\left|\frac{V_2}{V_1}\right|
+10\log_{10}\left(\frac{R_1}{R_2}\right).
$$
## 0.5.4–0.5.5 References
dBm references $1\ \mathrm{mW}$, dBW references $1\ \mathrm{W}$, dBi references an isotropic radiator, and dBd references an ideal half-wave dipole. For power in milliwatts:

$$
P_{\mathrm{dBm}}=10\log_{10}(P_{\mathrm{mW}}),\qquad
P_{\mathrm{dBW}}=P_{\mathrm{dBm}}-30,\qquad
G_{\mathrm{dBi}}\approx G_{\mathrm{dBd}}+2.15.
$$
## 0.5.6 Adding powers
For mutually independent powers, convert to linear units, sum, then convert back. With each $P_i$ expressed in dBm:

$$
P_{\mathrm{sum,dBm}}=
10\log_{10}\left(\sum_i10^{P_{i,\mathrm{dBm}}/10}\right).
$$

Example: $20\ \mathrm{dBm}$ and $17\ \mathrm{dBm}$ give $100+50.12=150.12\ \mathrm{mW}=21.76\ \mathrm{dBm}$. Coherent fields require phase-aware addition.
## 0.5.7 Cascades
For a matched cascade, gains and losses add in decibels. A $0\ \mathrm{dBm}$ source, $+25\ \mathrm{dB}$ amplifier, and $-2\ \mathrm{dB}$ filter produce $23\ \mathrm{dBm}$ incident power. With total antenna efficiency $\eta_{\mathrm{tot}}=50\%$:

$$
P_{\mathrm{TRP,dBm}}=
P_{\mathrm{inc,dBm}}+10\log_{10}(\eta_{\mathrm{tot}})
=23+10\log_{10}(0.5)=19.99\ \mathrm{dBm}.
$$
## 0.5.8 Units
SI prefixes include giga ($10^9$), mega ($10^6$), kilo ($10^3$), milli ($10^{-3}$), micro ($10^{-6}$), nano ($10^{-9}$), and pico ($10^{-12}$). Dimensional check:

$$
\lambda=\frac{c}{f}:\qquad
\frac{\mathrm{m/s}}{\mathrm{s^{-1}}}=\mathrm{m}.
$$

# 0.6 Complex power and impedance
## 0.6.1–0.6.2 Impedance
With voltage and current phasors defined using the same peak or RMS convention, impedance is $Z=R+jX$, where $R$ is resistance and $X$ is reactance, both in ohms:

$$
Z=\frac{\tilde V}{\tilde I}=R+jX,\qquad
|Z|=\sqrt{R^2+X^2},\qquad
\angle Z=\operatorname{atan2}(X,R).
$$
## 0.6.3 Inductors and capacitors
For ideal lumped elements at angular frequency $\omega=2\pi f$:

$$
Z_L=j\omega L,\qquad
Z_C=\frac{1}{j\omega C}=-\frac{j}{\omega C}.
$$

At $2.4\ \mathrm{GHz}$, $L=3\ \mathrm{nH}$ gives $X_L=+45.24\ \Omega$, and $C=1\ \mathrm{pF}$ gives $X_C=-66.31\ \Omega$. Ideal elements exclude parasitics.
## 0.6.4 Phase
Inductive current lags voltage; capacitive current leads; resistive current is in phase. With voltage and current phasors using the same convention:

$$
\angle Z=\angle\tilde V-\angle\tilde I.
$$
## 0.6.5–0.6.6 Complex power
Using RMS phasors and the passive sign convention, complex power is $S=P+jQ$ in volt-amperes, with real power $P$ in watts and reactive power $Q$ in vars:

$$
S=\tilde V\tilde I^*=P+jQ,\qquad
P=|I|^2R,\qquad Q=|I|^2X,\qquad
|S|=\sqrt{P^2+Q^2}.
$$

Peak phasors require a factor of $1/2$ in the complex-power expression. Worked example, $Z=40+j30\ \Omega$ and $I=0.1\ \mathrm{A_{rms}}$:

$$
\begin{aligned}
P&=(0.1)^2(40)=0.4\ \mathrm{W},&
Q&=(0.1)^2(30)=0.3\ \mathrm{var},\\
|S|&=\sqrt{0.4^2+0.3^2}=0.5\ \mathrm{VA},&
\mathrm{PF}&=P/|S|=0.8.
\end{aligned}
$$
## 0.6.7 Resonance
An ideal series RLC circuit has impedance and resonance frequency

$$
Z=R+j\left(\omega L-\frac{1}{\omega C}\right),\qquad
f_0=\frac{1}{2\pi\sqrt{LC}}.
$$

At resonance, reactance is zero. This does not guarantee matching: a real impedance of $10\ \Omega$ is not matched to $50\ \Omega$, and a match does not guarantee radiation efficiency.

# 0.7 Statistics and noise (supplementary)
This section and its Gaussian and thermal-noise demonstrations are optional supplementary material. It remains available for learners interested in measurement variability and receiver noise, but does not count toward required Chapter Zero completion.
## 0.7.1–0.7.2 Mean and variance
For $N$ measurements $x_i$, the sample mean and sample standard deviation are

$$
\bar{x}=\frac{1}{N}\sum_{i=1}^{N}x_i,\qquad
s=\sqrt{\frac{1}{N-1}\sum_{i=1}^{N}(x_i-\bar{x})^2}.
$$

TRP readings $20.1,19.9,20.2,19.8,20.0\ \mathrm{dBm}$ give mean $20.0\ \mathrm{dBm}$ and sample standard deviation $0.158\ \mathrm{dB}$. To average physical power, convert dBm values to linear power first. Repeatability is not accuracy.
## 0.7.3 Gaussian
A Gaussian probability density with mean $\mu$ and standard deviation $\sigma>0$ is

$$
p(x)=\frac{1}{\sigma\sqrt{2\pi}}
\exp\left[-\frac{(x-\mu)^2}{2\sigma^2}\right].
$$

Approximately $68.27\%$ of its probability lies within $\mu\pm\sigma$.
## 0.7.4 Random signals
Deterministic signals have known mathematical evolution; random signals characterized statistically. Thermal noise is an example.
## 0.7.5 RMS
For a signal over interval $T$ and a random variable $X$:

$$
x_{\mathrm{rms}}=\sqrt{\frac{1}{T}\int_0^T x^2(t)\,dt},\qquad
\sqrt{\mathbb{E}[X^2]}=\sqrt{\sigma^2+\mu^2}.
$$

For zero mean, RMS equals $\sigma$.
## 0.7.6 Correlation
For real random variables with nonzero variance, the correlation coefficient is

$$
\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},\qquad
-1\le\rho_{XY}\le1.
$$

Zero correlation does not generally imply independence. MIMO is a preview; complex correlation follows in Chapter 21.
## 0.7.7 PSD
One-sided power spectral density integrates over frequency to power and has units W/Hz. For a flat density over bandwidth $B$, classical available thermal noise in a matched load is

$$
P_n=kTB,\qquad
k=1.380\,649\times10^{-23}\ \mathrm{J/K}.
$$

At $T=290\ \mathrm{K}$, the density is $-173.98\ \mathrm{dBm/Hz}$. This assumes a rectangular equivalent noise bandwidth and excludes receiver-added noise.

# 0.8 Assessment
See assessment.md for a diagnostic, 14 conceptual questions, 9 calculation problems, and an engineering assignment with solutions.
