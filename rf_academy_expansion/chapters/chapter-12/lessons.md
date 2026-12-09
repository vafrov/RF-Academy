# 12.1 Filters, switches, duplexers and amplifiers

## Physical intuition
RF chains route, select and amplify signals. Insertion loss dissipates or redirects power; return loss describes reflection; isolation describes unwanted transfer.

## Governing equations

$$
P_{\rm out,dBm}=P_{\rm in,dBm}+G_{\rm dB}-L_{\rm dB},\quad |S_{21}|=10^{-L_{\rm dB}/20}
$$

## Derivation, symbols and assumptions
Small-signal matched-chain gain budget; real mismatches require transducer gain or network cascade. A passive filter at reference temperature has NF equal to its matched loss.

## Worked example

$$
P_{\rm in}=-20\ \mathrm{dBm},\ G=15\ \mathrm{dB},\ L=2\ \mathrm{dB}:\quad P_{\rm out}=-7\ \mathrm{dBm}
$$

## Engineering application
Select components for insertion loss, power handling, isolation, frequency response, and bias/stability.

## Knowledge check
Why might a filter before an LNA degrade sensitivity?

<details>
<summary>Answer</summary>

Its loss attenuates signal and adds noise before gain.

</details>

# 12.2 Mixers, I/Q and modulation

## Physical intuition
Multiplication shifts a spectrum to sum and difference frequencies. Complex baseband represents orthogonal carrier components.

## Governing equations

$$
\cos\omega_1t\cos\omega_2t=\tfrac12[\cos((\omega_1-\omega_2)t)+\cos((\omega_1+\omega_2)t)],\quad s(t)=I\cos\omega_ct-Q\sin\omega_ct
$$

## Derivation, symbols and assumptions
Ideal multiplication; real mixers exhibit conversion loss/gain, LO leakage and spurs. QPSK four ideal equal-radius points carry 2 bits/symbol; square 16-QAM carries 4 before coding.

## Worked example

$$
f_{\rm RF}=2.45\ \mathrm{GHz},\ f_{\rm LO}=2.4\ \mathrm{GHz}:\quad f_{\rm IF}=50\ \mathrm{MHz}
$$

## Engineering application
Images and LO leakage can impact receiver architecture; modulation quality relates to SNR and distortion.

## Knowledge check
What other RF frequency gives the same 50 MHz difference with this LO?

<details>
<summary>Answer</summary>

2.35 GHz.

</details>

# 12.3 Compression, IP3 and stability

## Physical intuition
Linear extrapolation fails at large signals. Third-order products near desired tones can desensitize a receiver.

## Governing equations

$$
P_{\rm IM3,out}\approx3P_{\rm tone,out}-2OIP3,\quad IIP3=OIP3-G,\quad K=\frac{1-|S_{11}|^2-|S_{22}|^2+|\Delta|^2}{2|S_{12}S_{21}|}
$$

## Derivation, symbols and assumptions
Equal tones, small-signal cubic regime, dBm per tone. P1dB is point of 1 dB gain compression, not IP3. For linear two-port Delta=S11 S22−S12 S21; K>1 and |Delta|<1 imply unconditional stability at evaluated frequency (when K defined).

## Worked example

$$
P_{\rm tone,out}=-10\ \mathrm{dBm},\ OIP3=20\ \mathrm{dBm}:\quad P_{\rm IM3,out}=-70\ \mathrm{dBm}
$$

## Engineering application
Check blockers, PA headroom, harmonic emission, and stability across frequency and bias.

## Knowledge check
If each input tone increases 1 dB in cubic region, how does IM3 change?

<details>
<summary>Answer</summary>

Approximately 3 dB.

</details>

# 12.4 Chapter assessment and design exercise

Complete the chapter assessment and associated design exercise. Record assumptions, numerical checks, uncertainty and a conclusion.
