// Original analytical teaching models. Inputs use units specified in each lab JSON.
// Return finite data, or null for undefined / infinite quantities (UI must label the reason).
import { c, k as kB, rad } from './models';

export type Metrics = Record<string, number | boolean | null>;
export type Point = { x: number } & Record<string, number | null>;
export type LabResult = { metrics: Metrics; series: Point[]; note: string };

const e0 = 8.8541878128e-12,
  mu0 = 4 * Math.PI * 1e-7;
const db = (x: number) => (x > 0 ? 10 * Math.log10(x) : null);
const sample = (
  lo: number,
  hi: number,
  n: number,
  fn: (x: number) => Record<string, number | null>,
): Point[] =>
  Array.from({ length: n }, (_, i) => {
    const x = lo + ((hi - lo) * i) / (n - 1);
    return { x, ...fn(x) };
  });
const result = (
  metrics: Metrics,
  series: Point[] = [],
  note = '',
): LabResult => ({ metrics, series, note });
const gamma = (r: number, x: number, z = 50) => {
  const d = (r + z) ** 2 + x * x;
  return {
    re: (r * r + x * x - z * z) / d,
    im: (2 * z * x) / d,
    p: ((r - z) ** 2 + x * x) / d,
  };
};
const swr = (p: number, totalReflection: boolean) =>
  totalReflection ? null : (1 + Math.sqrt(p)) / (1 - Math.sqrt(p));
const sineMoment = (exponent: number) => {
  // Midpoint quadrature over the polar angle, including the spherical Jacobian.
  if (exponent === 1) return 2;
  const steps = 20000;
  const delta = Math.PI / steps;
  let integral = 0;
  for (let i = 0; i < steps; i++)
    integral += Math.sin((i + 0.5) * delta) ** exponent;
  return integral * delta;
};
const activeMagnitude = (diag: number, cross: number, phase: number) => {
  const halfCosine = phase === 180 ? 0 : Math.cos(rad(phase) / 2);
  return Math.hypot(diag - cross, 2 * Math.sqrt(diag * cross) * halfCosine);
};
const envelopeCorrelation = (angle: number) =>
  angle === 90 ? 0 : Math.cos(rad(angle)) ** 2;
const anglePattern = (theta: number) => {
  const a = rad(theta);
  return Math.abs(Math.sin(a)) < 1e-10
    ? 0
    : (Math.cos((Math.PI / 2) * Math.cos(a)) / Math.sin(a)) ** 2;
};
const fspl = (f: number, d: number) =>
  20 * Math.log10((4 * Math.PI * d * f * 1e9) / c);
const noise = (b: number) => 10 * Math.log10((kB * 290 * b * 1e6) / 1e-3);
const logDistance = (
  fn: (distance: number) => Record<string, number>,
): Point[] =>
  sample(0, 3, 201, (exponent) => fn(10 ** exponent)).map((point) => ({
    ...point,
    x: 10 ** point.x,
  }));

export const models = {
  gauss: ({ q, r, er }: { q: number; r: number; er: number }) => {
    const field = (x: number) => (q * 1e-9) / (4 * Math.PI * e0 * er * x * x);
    return result(
      { E_V_m: field(r), D_flux_nC: q },
      sample(0.02, 0.5, 100, (x) => ({ E_V_m: field(x) })),
      'The sign gives the direction relative to the outward radial normal. Radius changes the field at the marker while total displacement flux stays equal to the enclosed charge. The origin is singular.',
    );
  },
  induction: ({ area, f, B }: { area: number; f: number; B: number }) => {
    const peak = area * 1e-4 * f * 1e6 * 2 * Math.PI * B * 1e-3;
    return result(
      { emfPeak_V: peak },
      sample(0, 2, 121, (x) => ({
        B_mT: B * Math.cos(2 * Math.PI * x),
        emf_V: peak * Math.sin(2 * Math.PI * x),
      })),
      'The magnetic field is uniform and normal to an unloaded loop. The emf lags flux density by a quarter cycle with the stated loop orientation.',
    );
  },
  displacement: ({ C, f, V }: { C: number; f: number; V: number }) => {
    const I = 2 * Math.PI * f * 1e9 * C * 1e-12 * V * 1e3;
    return result(
      { Ipeak_mA: I },
      sample(0, 2, 101, (x) => ({
        voltage_V: V * Math.cos(2 * Math.PI * x),
        current_mA: -I * Math.sin(2 * Math.PI * x),
      })),
      'For the passive current reference, ideal capacitor current leads voltage by a quarter cycle. The controls and readouts use peak quantities.',
    );
  },
  wave: ({ f, er, phase }: { f: number; er: number; phase: number }) => {
    const v = c / Math.sqrt(er),
      lambda = v / (f * 1e9),
      eta = Math.sqrt(mu0 / e0 / er);
    return result(
      { lambda_mm: lambda * 1e3, velocity_m_s: v, eta_ohm: eta },
      sample(0, 150, 151, (x) => ({
        E_normalized: Math.cos(rad(phase) - (2 * Math.PI * x) / (lambda * 1e3)),
        H_normalized: Math.cos(rad(phase) - (2 * Math.PI * x) / (lambda * 1e3)),
      })),
      'A lossless, nonmagnetic dielectric supports in-phase electric and magnetic fields with perpendicular field directions.',
    );
  },
  skin: ({ f, sigma }: { f: number; sigma: number }) => {
    const delta =
      Math.sqrt(2 / (2 * Math.PI * f * 1e9 * mu0 * sigma * 1e6)) * 1e6;
    return result(
      { delta_um: delta },
      sample(0, 10, 101, (x) => ({ amplitude: Math.exp(-x / delta) })),
      'This is the field amplitude in a nonmagnetic good conductor. At one skin depth the amplitude is 1/e of its surface value, while the power factor is 1/e².',
    );
  },
  boundary: ({ er }: { er: number }) => {
    const g = (1 / Math.sqrt(er) - 1) / (1 / Math.sqrt(er) + 1);
    return result(
      { reflection: g, R: g * g, T: 1 - g * g },
      sample(1, 12, 111, (x) => {
        const h = (1 / Math.sqrt(x) - 1) / (1 / Math.sqrt(x) + 1);
        return { R: h * h, T: 1 - h * h };
      }),
      'Assumes normal incidence from air into a lossless, nonmagnetic dielectric. The signed electric-field reflection coefficient and reflected power fraction are separate readouts.',
    );
  },
  polarization: ({
    A,
    B,
    phase,
    rx,
  }: {
    A: number;
    B: number;
    phase: number;
    rx: number;
  }) => {
    const p = rad(phase),
      t = rad(rx),
      norm = A * A + B * B;
    const plf =
      ((A * Math.cos(t) + B * Math.sin(t) * Math.cos(p)) ** 2 +
        (B * Math.sin(t) * Math.sin(p)) ** 2) /
      norm;
    return result(
      {
        PLF: plf < 1e-30 ? 0 : plf,
        loss_dB: plf < 1e-30 ? null : -10 * Math.log10(plf),
      },
      sample(0, 360, 181, (x) => ({
        Ex: A * Math.cos(rad(x)),
        Ey: B * Math.cos(rad(x) + p),
      })),
      'The curve traces one field cycle in the transverse plane with peak Cartesian field components. Orthogonal linear polarization gives zero coupling and infinite mismatch loss.',
    );
  },
  shortdipole: ({ length, loss }: { length: number; loss: number }) => {
    const R = 80 * Math.PI ** 2 * length ** 2;
    return result(
      { Rrad_ohm: R, efficiency: R / (R + loss) },
      sample(0, 180, 181, (x) => ({ intensity: Math.sin(rad(x)) ** 2 })),
      'The uniform-current Hertzian pattern stays fixed as electrical length and loss resistance change. Radiation resistance and efficiency carry those dependencies.',
    );
  },
  regions: ({ f, D }: { f: number; D: number }) => {
    const l = c / (f * 1e9);
    return result(
      {
        lambda_m: l,
        reactive_m: 0.62 * Math.sqrt(D ** 3 / l),
        fraunhofer_m: (2 * D * D) / l,
      },
      sample(0.1, 1.5, 101, (x) => ({ fraunhofer_m: (2 * x * x) / l })),
      'The conventional field-region estimates apply most directly to electrically large apertures.',
    );
  },
  directivity: ({ n }: { n: number }) => {
    const integral = sineMoment(n + 1);
    return result(
      { D_peak: 2 / integral, D_dBi: db(2 / integral) },
      sample(0, 180, 181, (x) => ({ intensity: Math.sin(rad(x)) ** n })),
      'The synthetic axisymmetric pattern is proportional to sinⁿθ. An exponent of zero gives unity intensity at every angle, including the poles.',
    );
  },
  efficiency: ({
    s11,
    eta,
    incident,
    D,
  }: {
    s11: number;
    eta: number;
    incident: number;
    D: number;
  }) => {
    const refl = 10 ** (s11 / 10),
      accepted = incident * (1 - refl),
      radiated = accepted * eta;
    return result(
      {
        reflected_W: incident * refl,
        accepted_W: accepted,
        radiated_W: radiated,
        loss_W: accepted - radiated,
        totalEfficiency: (1 - refl) * eta,
        realizedGain_dBi: db((1 - refl) * eta * D),
      },
      [
        { x: 0, power: incident * refl },
        { x: 1, power: accepted - radiated },
        { x: 2, power: radiated },
      ],
      'Incident power divides into reflected, dissipated and radiated power. Directivity changes the directional realized gain only. At zero realized gain the logarithmic value is −∞.',
    );
  },
  aperture: ({ f, gain }: { f: number; gain: number }) => {
    const l = c / (f * 1e9);
    return result(
      { Ae_cm2: ((l * l * 10 ** (gain / 10)) / (4 * Math.PI)) * 1e4 },
      sample(0.5, 10, 100, (x) => ({
        Ae_cm2:
          (((c / (x * 1e9)) ** 2 * 10 ** (gain / 10)) / (4 * Math.PI)) * 1e4,
      })),
      'Receive gain is held fixed over the frequency sweep. The readout evaluates effective aperture at the selected frequency.',
    );
  },
  wire: ({ f, kind }: { f: number; kind: number }) => {
    const l = c / (f * 1e9);
    return result(
      { length_mm: l * (kind === 0 ? 0.5 : 0.25) * 1e3 },
      sample(0, 180, 181, (x) => ({
        intensity: kind === 1 && x > 90 ? 0 : anglePattern(x),
      })),
      'The monopole model uses an infinite perfectly conducting ground plane. Frequency sets physical length and leaves the normalized pattern fixed for the selected antenna.',
    );
  },
  loop: ({
    f,
    A,
    N,
    loss,
  }: {
    f: number;
    A: number;
    N: number;
    loss: number;
  }) => {
    const l = c / (f * 1e9),
      R = 320 * Math.PI ** 4 * ((N * A * 1e-6) / l ** 2) ** 2;
    return result(
      {
        Rrad_ohm: R,
        efficiency: R / (R + loss),
        circumference_over_lambda: (2 * Math.sqrt(Math.PI * A * 1e-6)) / l,
      },
      sample(10, 100, 91, (x) => ({
        Rrad_ohm: 320 * Math.PI ** 4 * ((N * x * 1e-6) / l ** 2) ** 2,
      })),
      'This is a uniform-current circular loop estimate. Multiple turns can add parasitic capacitance and nonuniform current.',
    );
  },
  patch: ({ f, er, h }: { f: number; er: number; h: number }) => {
    const W = (c / (2 * f * 1e9)) * Math.sqrt(2 / (er + 1)) * 1e3,
      ee = (er + 1) / 2 + (er - 1) / 2 / Math.sqrt(1 + (12 * h) / W),
      dl =
        (0.412 * h * (ee + 0.3) * (W / h + 0.264)) /
        ((ee - 0.258) * (W / h + 0.8));
    return result(
      {
        W_mm: W,
        L_mm: (c / (2 * f * 1e9 * Math.sqrt(ee))) * 1e3 - 2 * dl,
        epsilon_eff: ee,
        fringe_mm: dl,
      },
      [],
      'The thin-substrate approximation estimates resonance geometry. The dashed envelope includes the fringing extension on both radiating ends.',
    );
  },
  pifa: ({ length, er }: { length: number; er: number }) =>
    result(
      { f_GHz: c / (4 * length * 1e-3 * Math.sqrt(er)) / 1e9 },
      sample(20, 150, 131, (x) => ({
        f_GHz: c / (4 * x * 1e-3 * Math.sqrt(er)) / 1e9,
      })),
      'Resonance is estimated using an effective quarter-wavelength current path in a dielectric.',
    ),
  dish: ({ f, D, eta }: { f: number; D: number; eta: number }) =>
    result(
      { gain_dBi: db(eta * ((Math.PI * D * f * 1e9) / c) ** 2) },
      sample(0.1, 2, 101, (x) => ({
        gain_dBi: db(eta * ((Math.PI * x * f * 1e9) / c) ** 2),
      })),
      'This on-axis gain estimate uses fixed aperture efficiency and the electrically large circular aperture approximation.',
    ),
  line: ({
    L,
    C,
    f,
    length,
  }: {
    L: number;
    C: number;
    f: number;
    length: number;
  }) => {
    const z = Math.sqrt((L * 1e-9) / (C * 1e-12)),
      v = 1 / Math.sqrt(L * 1e-9 * C * 1e-12);
    return result(
      {
        Z0_ohm: z,
        velocity_m_s: v,
        phase_deg: (360 * f * 1e9 * length * 1e-3) / v,
      },
      sample(0, 100, 101, (x) => ({
        phase_deg: (360 * f * 1e9 * x * 1e-3) / v,
      })),
      'The lossless line uses per-length inductance and capacitance. Frequency and physical length set electrical length. The characteristic impedance follows the L′/C′ ratio.',
    );
  },
  smith: ({ R, X, length }: { R: number; X: number; length: number }) => {
    const g = gamma(R, X),
      a = -4 * Math.PI * length;
    return result(
      {
        GammaRe: g.re * Math.cos(a) - g.im * Math.sin(a),
        GammaIm: g.re * Math.sin(a) + g.im * Math.cos(a),
        VSWR: swr(g.p, R === 0),
        returnLoss_dB: g.p === 0 ? null : -10 * Math.log10(g.p),
      },
      sample(0, length, 101, (x) => ({
        re:
          g.re * Math.cos(-4 * Math.PI * x) - g.im * Math.sin(-4 * Math.PI * x),
        im:
          g.re * Math.sin(-4 * Math.PI * x) + g.im * Math.cos(-4 * Math.PI * x),
      })),
      'The reflection unit circle uses a real 50 Ω reference. A perfect match has infinite return loss. A purely reactive termination reflects all incident power and has infinite VSWR.',
    );
  },
  transformer: ({ R, Zt, ratio }: { R: number; Zt: number; ratio: number }) => {
    const reflectedPower = (ratio: number) => {
      const angle = (Math.PI * ratio) / 2;
      const cos = ratio === 1 ? 0 : Math.cos(angle);
      const sin = Math.sin(angle);
      const denominator = Zt ** 2 * cos ** 2 + R ** 2 * sin ** 2;
      return gamma(
        (Zt ** 2 * R) / denominator,
        (Zt * (Zt ** 2 - R ** 2) * sin * cos) / denominator,
      ).p;
    };
    const power = reflectedPower(ratio);
    return result(
      { reflectionPower: power, S11_dB: db(power) },
      sample(0.5, 1.5, 201, (x) => ({ reflectionPower: reflectedPower(x) })),
      'Lossless nondispersive line between a 50 Ω source and a real load. The selected frequency ratio determines electrical length. Exact match corresponds to −∞ dB S₁₁.',
    );
  },
  lmatch: ({ Rlow, Rhigh, f }: { Rlow: number; Rhigh: number; f: number }) => {
    const Q = Math.sqrt(Rhigh / Rlow - 1),
      w = 2 * Math.PI * f * 1e9;
    return result(
      { Q, L_nH: ((Q * Rlow) / w) * 1e9, C_pF: (Q / Rhigh / w) * 1e12 },
      sample(Rlow, Math.max(Rlow + 1, 150), 101, (x) => ({
        Q: Math.sqrt(x / Rlow - 1),
      })),
      'The low-pass topology uses series inductance and shunt capacitance on the high-resistance side. Matching applies at the design frequency.',
    );
  },
  tune: ({ R, L, C, f }: { R: number; L: number; C: number; f: number }) => {
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * 1e-9 * C * 1e-12)) / 1e9;
    const calc = (x: number) => {
      const w = 2 * Math.PI * x * 1e9;
      return gamma(R, x === f0 ? 0 : w * L * 1e-9 - 1 / (w * C * 1e-12)).p;
    };
    return result(
      { resonance_GHz: f0, reflectionPower: calc(f), S11_dB: db(calc(f)) },
      sample(0.3, 6, 231, (x) => ({ reflectionPower: calc(x) })),
      'The ideal series RLC model uses a real 50 Ω reference. At exact match S₁₁ is −∞ dB.',
    );
  },
  isolation: ({ s21, p }: { s21: number; p: number }) =>
    result(
      { coupled_mW: p * 10 ** (s21 / 10) },
      sample(-40, 0, 101, (x) => ({ coupled_mW: p * 10 ** (x / 10) })),
      'A matched receiving port measures the coupled fraction of the incident power. The other ports are matched.',
    ),
  active: ({
    diag,
    cross,
    phase,
  }: {
    diag: number;
    cross: number;
    phase: number;
  }) => {
    const t = activeMagnitude(diag, cross, phase);
    return result(
      {
        TARC: t,
        port1ActiveMagnitude: t,
        port2ActiveMagnitude: t,
        reflectedFraction: t * t,
      },
      sample(0, 360, 181, (x) => ({ TARC: activeMagnitude(diag, cross, x) })),
      'The reciprocal model uses a real symmetric scattering matrix and two equal-amplitude incident waves. The maximum possible TARC is the sum of the diagonal and cross magnitudes.',
    );
  },
  ecc: ({ angle }: { angle: number }) =>
    result(
      { ECC: envelopeCorrelation(angle) },
      sample(0, 90, 91, (x) => ({ ECC: envelopeCorrelation(x) })),
      'The angle is between two normalized vectors in an orthonormal far-field pattern basis. It represents overlap between patterns.',
    ),
  array: ({
    N,
    d,
    steer,
    taper,
  }: {
    N: number;
    d: number;
    steer: number;
    taper: number;
  }) => {
    const af = (x: number) => {
      let r = 0,
        i = 0,
        s = 0;
      for (let n = 0; n < N; n++) {
        const w =
            taper === 0
              ? 1
              : 0.54 - 0.46 * Math.cos((2 * Math.PI * n) / (N - 1)),
          p = n * 2 * Math.PI * d * (Math.cos(rad(x)) - Math.cos(rad(steer)));
        r += w * Math.cos(p);
        i += w * Math.sin(p);
        s += w;
      }
      return (r * r + i * i) / (s * s);
    };
    return result(
      {
        progressivePhase_deg: -360 * d * Math.cos(rad(steer)),
        peakAtSteer: af(steer),
      },
      sample(0, 180, 361, (x) => ({ normalizedPower: af(x) })),
      'The normalized linear cut uses isotropic elements and neglects mutual coupling. The selected taper weights element amplitudes.',
    );
  },
  planar: ({
    M,
    N,
    d,
    u0,
  }: {
    M: number;
    N: number;
    d: number;
    u0: number;
  }) => {
    const f = (u: number, v: number) => {
      let a = 0,
        b = 0;
      for (let m = 0; m < M; m++)
        for (let n = 0; n < N; n++) {
          const p = 2 * Math.PI * d * (m * (u - u0) + n * v);
          a += Math.cos(p);
          b += Math.sin(p);
        }
      return (a * a + b * b) / (M * N) ** 2;
    };
    const s = [];
    for (let i = 0; i <= 40; i++)
      for (let j = 0; j <= 40; j++) {
        const u = -1 + i / 20,
          v = -1 + j / 20;
        if (u * u + v * v <= 1) s.push({ x: u, y: v, power: f(u, v) });
      }
    return result(
      { steerTheta_deg: (Math.asin(u0) * 180) / Math.PI, peak: f(u0, 0) },
      s,
      'The visible disk contains propagating directions. This array-factor model omits the element pattern and represents the two sides of the planar array together.',
    );
  },
  friis: ({
    f,
    d,
    pt,
    gt,
    gr,
    loss,
  }: {
    f: number;
    d: number;
    pt: number;
    gt: number;
    gr: number;
    loss: number;
  }) =>
    result(
      { FSPL_dB: fspl(f, d), Pr_dBm: pt + gt + gr - loss - fspl(f, d) },
      logDistance((x) => ({ Pr_dBm: pt + gt + gr - loss - fspl(f, x) })),
      'The free-space budget assumes far-field operation. The additional loss control accounts for an explicit reduction in delivered power.',
    ),
  twoRay: ({ a, phase }: { a: number; phase: number }) => {
    const p = (x: number) =>
      a === 1 && x === 180
        ? 0
        : (1 - a) ** 2 + 4 * a * Math.cos(rad(x) / 2) ** 2;
    return result(
      {
        relativePower: p(phase),
        relative_dB: p(phase) === 0 ? null : db(p(phase)),
      },
      sample(0, 360, 181, (x) => ({ relativePower: p(x) })),
      'The direct field is normalized to unity. An equal-amplitude reflection exactly 180° out of phase produces a null of −∞ dB.',
    );
  },
  pathloss: ({
    n,
    d,
    L0,
    shadow,
  }: {
    n: number;
    d: number;
    L0: number;
    shadow: number;
  }) =>
    result(
      { loss_dB: L0 + 10 * n * Math.log10(d) + shadow },
      logDistance((x) => ({ loss_dB: L0 + 10 * n * Math.log10(x) + shadow })),
      'The reference distance is 1 m. The shadow offset shifts the entire loss curve in dB.',
    ),
  chain: ({ pin, gain, loss }: { pin: number; gain: number; loss: number }) =>
    result(
      { output_dBm: pin + gain - loss },
      [
        { x: 0, power_dBm: pin },
        { x: 1, power_dBm: pin + gain },
        { x: 2, power_dBm: pin + gain - loss },
      ],
      'The budget assumes small-signal gain and matched interfaces. A value of 0 dBm on the bar axis corresponds to 1 mW.',
    ),
  mixer: ({ rf, lo }: { rf: number; lo: number }) =>
    result(
      {
        IF_MHz: Math.abs(rf - lo),
        sum_MHz: rf + lo,
        image_MHz: rf === lo ? null : 2 * lo - rf,
      },
      [
        { x: Math.abs(rf - lo), amplitude: 0.5 },
        { x: rf + lo, amplitude: 0.5 },
      ],
      'Unit-amplitude cosines multiply to give sum and difference products with peak coefficient one half. At zero IF there is no distinct image frequency.',
    ),
  ip3: ({ pin, gain, oip3 }: { pin: number; gain: number; oip3: number }) =>
    result(
      { toneOutput_dBm: pin + gain, IM3_dBm: 3 * (pin + gain) - 2 * oip3 },
      sample(-60, 0, 121, (x) => ({
        fundamental_dBm: x + gain,
        IM3_dBm: 3 * (x + gain) - 2 * oip3,
      })),
      'Both lines extrapolate the small-signal slopes. They become unreliable as the amplifier approaches compression.',
    ),
  eirp: ({ pt, loss, g }: { pt: number; loss: number; g: number }) =>
    result(
      { EIRP_dBm: pt - loss + g },
      [
        { x: 0, power_dBm: pt },
        { x: 1, power_dBm: pt - loss },
        { x: 2, power_dBm: pt - loss + g },
      ],
      'The first two bars are conducted power. The last bar is directional equivalent isotropic radiated power. All levels use the 1 mW reference.',
    ),
  nf: ({
    gain,
    nf1,
    nf2,
    preloss,
  }: {
    gain: number;
    nf1: number;
    nf2: number;
    preloss: number;
  }) => {
    const F1 = 10 ** (nf1 / 10),
      F2 = 10 ** (nf2 / 10),
      L = 10 ** (preloss / 10);
    const F = (x: number) => L * (F1 + (F2 - 1) / 10 ** (x / 10));
    return result(
      { cascadeNF_dB: db(F(gain)), cascadeFactor: F(gain) },
      sample(0, 35, 141, (x) => ({ cascadeNF_dB: db(F(x)) })),
      'The matched passive loss ahead of the LNA is at 290 K. LNA gain suppresses the input-referred contribution of the following stage.',
    );
  },
  sensitivity: ({ B, NF, SNR }: { B: number; NF: number; SNR: number }) =>
    result(
      { noise_dBm: noise(B), sensitivity_dBm: noise(B) + NF + SNR },
      sample(1, 100, 100, (x) => ({
        noise_dBm: noise(x),
        sensitivity_dBm: noise(x) + NF + SNR,
      })),
      'The estimate assumes thermal noise at 290 K, equivalent noise bandwidth, and the specified input-referred noise figure and required SNR.',
    ),
  convergence: ({
    mesh,
    order,
    error,
  }: {
    mesh: number;
    order: number;
    error: number;
  }) => {
    const q = (x: number) => 0.7 + error * x ** order;
    return result(
      {
        metric: q(mesh),
        relativeChange: Math.abs(q(mesh) - q(mesh / 2)) / q(mesh / 2),
      },
      sample(0.1, 1, 91, (x) => ({ metric: q(x) })),
      'The synthetic law approaches 0.7 as the normalized mesh spacing tends to zero. The change readout compares the selected spacing to half that spacing.',
    );
  },
  sweep: ({ L, er, delta }: { L: number; er: number; delta: number }) => {
    const f = (x: number) => c / (2 * x * 1e-3 * Math.sqrt(er)) / 1e9;
    return result(
      {
        f_GHz: f(L),
        sensitivity_MHz_mm:
          (1000 * (f(L + delta) - f(L - delta))) / (2 * delta),
      },
      sample(10, 80, 141, (x) => ({ f_GHz: f(x) })),
      'The resonance curve uses an effective half-wavelength path. The finite difference step changes the derivative estimate while the resonance curve stays fixed.',
    );
  },
  fixture: ({
    R,
    X,
    loss,
    phase,
  }: {
    R: number;
    X: number;
    loss: number;
    phase: number;
  }) => {
    const g = gamma(R, X),
      a = 10 ** (-loss / 10),
      p = -2 * rad(phase);
    return result(
      {
        trueS11_dB: db(g.p),
        measuredS11_dB: db(g.p * a * a),
        measuredRe: a * (g.re * Math.cos(p) - g.im * Math.sin(p)),
        measuredIm: a * (g.re * Math.sin(p) + g.im * Math.cos(p)),
      },
      sample(0, 360, 181, (x) => ({
        re: a * (g.re * Math.cos(-2 * rad(x)) - g.im * Math.sin(-2 * rad(x))),
        im: a * (g.re * Math.sin(-2 * rad(x)) + g.im * Math.cos(-2 * rad(x))),
      })),
      'With a matched fixture, transmission contributes twice the one-way loss and phase to the measured reflection. An exactly matched load gives −∞ dB at both planes.',
    );
  },
  trp: ({ peak, n }: { peak: number; n: number }) => {
    const integral = sineMoment(n + 1);
    const P = (10 ** (peak / 10) * integral) / 2;
    return result(
      { TRP_mW: P, TRP_dBm: db(P) },
      sample(0, 180, 181, (x) => ({
        EIRP_mW: 10 ** (peak / 10) * Math.sin(rad(x)) ** n,
      })),
      'The axisymmetric directional EIRP includes both polarizations. Integrating its linear values over solid angle and dividing by 4π gives TRP.',
    );
  },
  repeat: ({
    mean,
    spread,
    bias,
  }: {
    mean: number;
    spread: number;
    bias: number;
  }) => {
    const a = [-2, -1, 0, 1, 2].map((x) => mean + bias + x * spread),
      m = a.reduce((s, x) => s + x, 0) / a.length,
      s = Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1));
    return result(
      { mean: m, sampleStd: s, standardError: s / Math.sqrt(a.length) },
      a.map((y, i) => ({ x: i + 1, measurement: y })),
      'Five synthetic repeated readings have equal spacing. Bias moves the mean while the sample standard deviation and standard error stay fixed.',
    );
  },
  trade: ({
    p1,
    p2,
    d1,
    d2,
    limit,
  }: {
    p1: number;
    p2: number;
    d1: number;
    d2: number;
    limit: number;
  }) => {
    const a = p1 - d1,
      b = p2 - d2;
    return result(
      {
        state1_dBm: a,
        state2_dBm: b,
        total_mW: 10 ** (a / 10) + 10 ** (b / 10),
        total_dBm: db(10 ** (a / 10) + 10 ** (b / 10)),
        meetsConstraint: d1 <= limit && d2 <= limit,
      },
      [
        { x: 0, baseline_mW: 10 ** (p1 / 10), candidate_mW: 10 ** (a / 10) },
        { x: 1, baseline_mW: 10 ** (p2 / 10), candidate_mW: 10 ** (b / 10) },
      ],
      'The two port metrics are summed as independent linear powers. The degradation limit applies individually to both ports.',
    );
  },
  debug: ({
    match,
    radloss,
    pattern,
  }: {
    match: number;
    radloss: number;
    pattern: number;
  }) =>
    result(
      { realizedGainDelta_dB: match + radloss + pattern },
      [
        { x: 0, delta_dB: match },
        { x: 1, delta_dB: radloss },
        { x: 2, delta_dB: pattern },
      ],
      'The bars show signed differences at the same reference plane and direction. They add in dB to give the change in realized gain.',
    ),
};
