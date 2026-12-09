# 13.1 Receiver and transmitter architectures

## Physical intuition
A receiver must select, amplify, translate and digitize a weak signal; a transmitter converts baseband into a controlled radiated signal.

## Governing equations

$$
P_{\rm EIRP,dBm}=P_{\rm TX,dBm}-L_{\rm feed,dB}+G_{\rm realized,dBi}
$$

## Derivation, symbols and assumptions
Assume P_TX is incident power before matched feed loss; realized gain at antenna port already includes mismatch. Superheterodyne uses IF; direct conversion uses I/Q near zero IF. Transmitter PA, filter and antenna must meet system headroom.

## Worked example

$$
P_{\rm TX}=23\ \mathrm{dBm},\ L=1\ \mathrm{dB},\ G_{\rm realized}=-2\ \mathrm{dBi}:\quad\mathrm{EIRP}=20\ \mathrm{dBm}
$$

## Engineering application
Keep conducted power, TRP and directional EIRP distinct.

## Knowledge check
Why might a zero-IF architecture need DC-offset correction?

<details>
<summary>Answer</summary>

LO leakage and self-mixing can produce DC terms.

</details>

# 13.2 Thermal noise and cascaded noise figure

## Physical intuition
Early gain reduces the input-referred contribution of later noise. Noise factor measures degradation in SNR.

## Governing equations

$$
N=kTB,\quad F=\mathrm{SNR}_{in}/\mathrm{SNR}_{out},\quad F_{\rm casc}=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}
$$

## Derivation, symbols and assumptions
Classical matched available noise, equivalent noise bandwidth B Hz, T K; Friis uses linear gains and noise factors with standard source temperature 290 K. k=1.380649e−23 J/K.

## Worked example

$$
G_1=10\ (10\ \mathrm{dB}),\ F_1=2,\ F_2=4:\quad F_{\rm casc}=2.3,\ NF=3.62\ \mathrm{dB}
$$

## Engineering application
Minimize pre-LNA loss; avoid too much gain before blockers and ADC.

## Knowledge check
What happens to noise floor when bandwidth doubles?

<details>
<summary>Answer</summary>

It increases by 3.01 dB.

</details>

# 13.3 Sensitivity and dynamic range

## Physical intuition
Receiver sensitivity is the minimum signal for a stated performance criterion. Noise and required SNR set an approximate thermal-limited lower bound.

## Governing equations

$$
P_{\rm sens,dBm}=10\log_{10}(kT_0B/10^{-3})+NF_{\rm dB}+\mathrm{SNR}_{\rm req,dB}
$$

## Derivation, symbols and assumptions
Matched input, standard source T0=290 K, equivalent noise bandwidth, specified required SNR. Extra implementation margin or interference must be added separately; real receiver sensitivity uses specified BER/PER/throughput.

## Worked example

$$
B=20\ \mathrm{MHz},\ NF=3\ \mathrm{dB},\ \mathrm{SNR}_{\rm req}=10\ \mathrm{dB}:\quad P_{\rm sens}\approx-87.96\ \mathrm{dBm}
$$

## Engineering application
Use sensitivity and link budget together; strong blockers can reduce sensitivity.

## Knowledge check
Does narrowing bandwidth always improve communication throughput?

<details>
<summary>Answer</summary>

No; it lowers thermal noise but limits symbol rate and may change SNR requirement.

</details>

# 13.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
