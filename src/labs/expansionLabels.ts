import type { ModelId } from './expansionSpecs';

type Presentation = {
  metrics: Record<string, string>;
  x?: string;
  y?: string;
  curves?: Record<string, string>;
  marker?: string;
  categories?: string[];
  logX?: boolean;
  note?: string;
};

export const labPresentation: Record<ModelId, Presentation> = {
  gauss: {
    metrics: {
      E_V_m: 'Radial electric field (V/m)',
      D_flux_nC: 'Electric displacement flux (nC)',
    },
    x: 'Radius (m)',
    y: 'Radial field (V/m)',
    marker: 'r',
  },
  induction: {
    metrics: { emfPeak_V: 'Peak induced emf (V)' },
    x: 'Elapsed cycles',
    curves: { B_mT: 'Normal flux density (mT)', emf_V: 'Induced emf (V)' },
    note: 'The cycle axis holds the flux-density waveform fixed as frequency changes. Frequency and loop area scale the induced emf.',
  },
  displacement: {
    metrics: { Ipeak_mA: 'Peak current (mA)' },
    x: 'Elapsed cycles',
    curves: { voltage_V: 'Voltage (V)', current_mA: 'Current (mA)' },
    note: 'On the cycle axis, capacitance and frequency change current amplitude while the voltage waveform stays fixed.',
  },
  wave: {
    metrics: {
      lambda_mm: 'Wavelength (mm)',
      velocity_m_s: 'Phase velocity (m/s)',
      eta_ohm: 'Wave impedance (Ω)',
    },
    x: 'Distance (mm)',
    y: 'Instantaneous field / peak',
    curves: { E_normalized: 'Electric field', H_normalized: 'Magnetic field' },
    note: 'The normalized traces coincide. Changing the time snapshot shifts the traces while wavelength, velocity and impedance stay fixed.',
  },
  skin: {
    metrics: { delta_um: 'Skin depth (µm)' },
    x: 'Depth (µm)',
    y: 'Field amplitude / surface amplitude',
  },
  boundary: {
    metrics: {
      reflection: 'Electric-field reflection coefficient',
      R: 'Reflected power fraction',
      T: 'Transmitted power fraction',
    },
    x: 'Relative permittivity of medium 2',
    y: 'Power fraction',
    curves: { R: 'Reflected', T: 'Transmitted' },
    marker: 'er',
    note: 'The selected permittivity moves the marker and updates the coefficients on the fixed sweep.',
  },
  polarization: {
    metrics: {
      PLF: 'Polarization coupling factor',
      loss_dB: 'Polarization mismatch loss (dB)',
    },
    note: 'The receive angle rotates the receive axis and changes coupling. The incident ellipse stays fixed.',
  },
  shortdipole: {
    metrics: {
      Rrad_ohm: 'Radiation resistance (Ω)',
      efficiency: 'Radiation efficiency',
    },
    y: 'Normalized linear intensity',
  },
  regions: {
    metrics: {
      lambda_m: 'Wavelength (m)',
      reactive_m: 'Reactive near-field boundary (m)',
      fraunhofer_m: 'Fraunhofer distance (m)',
    },
    x: 'Largest antenna dimension (m)',
    y: 'Fraunhofer distance (m)',
    marker: 'D',
  },
  directivity: {
    metrics: {
      D_peak: 'Peak directivity (ratio)',
      D_dBi: 'Peak directivity (dBi)',
    },
    y: 'Normalized linear intensity',
  },
  efficiency: {
    metrics: {
      reflected_W: 'Reflected power (W)',
      accepted_W: 'Accepted power (W)',
      radiated_W: 'Radiated power (W)',
      loss_W: 'Dissipated power (W)',
      totalEfficiency: 'Total efficiency',
      realizedGain_dBi: 'Realized gain (dBi)',
    },
    y: 'Power (W)',
    categories: ['Reflected', 'Dissipated', 'Radiated'],
  },
  aperture: {
    metrics: { Ae_cm2: 'Effective aperture (cm²)' },
    x: 'Frequency (GHz)',
    y: 'Effective aperture (cm²)',
    marker: 'f',
  },
  wire: {
    metrics: { length_mm: 'Ideal physical length (mm)' },
    y: 'Normalized linear intensity',
  },
  loop: {
    metrics: {
      Rrad_ohm: 'Radiation resistance (Ω)',
      efficiency: 'Radiation efficiency',
      circumference_over_lambda: 'Circumference / wavelength',
    },
    x: 'Loop area (mm²)',
    y: 'Radiation resistance (Ω)',
    marker: 'A',
    note: 'Loss resistance changes efficiency only. The selected area moves the marker and updates the readouts.',
  },
  patch: {
    metrics: {
      W_mm: 'Physical width W (mm)',
      L_mm: 'Physical length L (mm)',
      epsilon_eff: 'Effective relative permittivity',
      fringe_mm: 'Fringing extension per end (mm)',
    },
  },
  pifa: {
    metrics: { f_GHz: 'Estimated resonance (GHz)' },
    x: 'Effective current path (mm)',
    y: 'Estimated resonance (GHz)',
    marker: 'length',
  },
  dish: {
    metrics: { gain_dBi: 'On-axis gain (dBi)' },
    x: 'Diameter (m)',
    y: 'On-axis gain (dBi)',
    marker: 'D',
  },
  line: {
    metrics: {
      Z0_ohm: 'Characteristic impedance (Ω)',
      velocity_m_s: 'Phase velocity (m/s)',
      phase_deg: 'Electrical length (°)',
    },
    x: 'Physical length (mm)',
    y: 'Electrical length (°)',
    marker: 'length',
  },
  smith: {
    metrics: {
      GammaRe: 'Re Γ at input',
      GammaIm: 'Im Γ at input',
      VSWR: 'VSWR (ratio)',
      returnLoss_dB: 'Return loss (dB)',
    },
    note: 'Line length rotates Γ from the load plane to the input plane. Its magnitude, VSWR and return loss stay fixed on a lossless line.',
  },
  transformer: {
    metrics: {
      reflectionPower: 'Reflected power fraction',
      S11_dB: 'S₁₁ (dB)',
    },
    x: 'Frequency / design frequency',
    y: 'Reflected power fraction',
    marker: 'ratio',
  },
  lmatch: {
    metrics: {
      Q: 'Loaded matching Q',
      L_nH: 'Series inductance (nH)',
      C_pF: 'Shunt capacitance (pF)',
    },
    x: 'High-side resistance (Ω)',
    y: 'Matching Q',
    marker: 'Rhigh',
    note: 'Design frequency scales L and C. Matching Q depends on the resistance ratio. Equal resistances need no matching elements.',
  },
  tune: {
    metrics: {
      resonance_GHz: 'Series resonance (GHz)',
      reflectionPower: 'Reflected power fraction',
      S11_dB: 'S₁₁ (dB)',
    },
    x: 'Frequency (GHz)',
    y: 'Reflected power fraction',
    marker: 'f',
  },
  isolation: {
    metrics: { coupled_mW: 'Coupled power (mW)' },
    x: 'Transmission S₂₁ (dB)',
    y: 'Coupled power (mW)',
    marker: 's21',
  },
  active: {
    metrics: {
      TARC: 'Total active reflection (amplitude)',
      port1ActiveMagnitude: 'Port 1 active |Γ|',
      port2ActiveMagnitude: 'Port 2 active |Γ|',
      reflectedFraction: 'Total reflected power fraction',
    },
    x: 'Relative excitation phase (°)',
    y: 'TARC (amplitude ratio)',
    marker: 'phase',
  },
  ecc: {
    metrics: { ECC: 'Envelope correlation coefficient' },
    x: 'Pattern-space angle (°)',
    y: 'Envelope correlation coefficient',
    marker: 'angle',
  },
  array: {
    metrics: {
      progressivePhase_deg: 'Progressive excitation phase (°)',
      peakAtSteer: 'Normalized power at target',
    },
    y: 'Normalized linear array-factor power',
    marker: 'steer',
    note: 'The cut is mirrored about the array axis. Isotropic elements and uniform spacing can produce multiple equal maxima.',
  },
  planar: {
    metrics: {
      steerTheta_deg: 'Steering angle from broadside (°)',
      peak: 'Normalized power at target',
    },
  },
  friis: {
    metrics: {
      FSPL_dB: 'Free-space path loss (dB)',
      Pr_dBm: 'Received power (dBm)',
    },
    x: 'Range (m, logarithmic)',
    y: 'Received power (dBm)',
    marker: 'd',
    logX: true,
  },
  twoRay: {
    metrics: {
      relativePower: 'Power relative to direct path',
      relative_dB: 'Power relative to direct path (dB)',
    },
    x: 'Relative phase (°)',
    y: 'Linear power ratio',
    marker: 'phase',
  },
  pathloss: {
    metrics: { loss_dB: 'Path loss (dB)' },
    x: 'Range (m, logarithmic)',
    y: 'Path loss (dB)',
    marker: 'd',
    logX: true,
  },
  chain: {
    metrics: { output_dBm: 'Output power (dBm)' },
    y: 'Conducted power (dBm)',
    categories: ['Input', 'Amplifier', 'Filter'],
  },
  mixer: {
    metrics: {
      IF_MHz: 'Difference / IF (MHz)',
      sum_MHz: 'Sum product (MHz)',
      image_MHz: 'Image frequency (MHz)',
    },
    x: 'Frequency (MHz)',
    y: 'Peak cosine coefficient',
  },
  ip3: {
    metrics: {
      toneOutput_dBm: 'Output fundamental per tone (dBm)',
      IM3_dBm: 'Output IM3 product (dBm)',
    },
    x: 'Input per tone (dBm)',
    y: 'Extrapolated output (dBm)',
    curves: { fundamental_dBm: 'Fundamental', IM3_dBm: 'Third-order product' },
    marker: 'pin',
  },
  eirp: {
    metrics: { EIRP_dBm: 'Directional EIRP (dBm)' },
    y: 'Power level (dBm)',
    categories: ['TX conducted', 'After feed', 'Directional EIRP'],
  },
  nf: {
    metrics: {
      cascadeNF_dB: 'Cascaded noise figure (dB)',
      cascadeFactor: 'Cascaded noise factor',
    },
    x: 'LNA gain (dB)',
    y: 'Cascaded noise figure (dB)',
    marker: 'gain',
  },
  sensitivity: {
    metrics: {
      noise_dBm: 'Thermal input noise at 290 K (dBm)',
      sensitivity_dBm: 'Receiver input sensitivity (dBm)',
    },
    x: 'Equivalent noise bandwidth (MHz)',
    y: 'Input level (dBm)',
    curves: {
      noise_dBm: 'Thermal input noise',
      sensitivity_dBm: 'Required signal',
    },
    marker: 'B',
  },
  convergence: {
    metrics: {
      metric: 'Synthetic quantity of interest',
      relativeChange: 'Fractional change on mesh halving',
    },
    x: 'Normalized mesh spacing',
    y: 'Synthetic quantity of interest',
    marker: 'mesh',
  },
  sweep: {
    metrics: {
      f_GHz: 'Predicted resonance (GHz)',
      sensitivity_MHz_mm: 'Local sensitivity (MHz/mm)',
    },
    x: 'Effective length (mm)',
    y: 'Predicted resonance (GHz)',
    marker: 'L',
  },
  fixture: {
    metrics: {
      trueS11_dB: 'Load-plane S₁₁ (dB)',
      measuredS11_dB: 'Instrument-plane S₁₁ (dB)',
      measuredRe: 'Re Γ at instrument',
      measuredIm: 'Im Γ at instrument',
    },
    note: 'Phase rotates the instrument-plane reflection around the circle. Fixture loss shrinks the measured reflection magnitude.',
  },
  trp: {
    metrics: {
      TRP_mW: 'Total radiated power (mW)',
      TRP_dBm: 'Total radiated power (dBm)',
    },
    y: 'Directional EIRP (mW, linear)',
  },
  repeat: {
    metrics: {
      mean: 'Sample mean (%)',
      sampleStd: 'Sample standard deviation (pp)',
      standardError: 'Standard error (pp)',
    },
    x: 'Measurement index',
    y: 'Measured efficiency (%)',
  },
  trade: {
    metrics: {
      state1_dBm: 'Candidate port 1 (dBm)',
      state2_dBm: 'Candidate port 2 (dBm)',
      total_mW: 'Candidate sum (mW)',
      total_dBm: 'Candidate sum (dBm)',
      meetsConstraint: 'Both ports meet degradation limit',
    },
    y: 'Power (mW)',
    curves: { baseline_mW: 'Baseline', candidate_mW: 'Candidate' },
    categories: ['Port 1', 'Port 2'],
    note: 'Degradation is baseline minus candidate, so positive values mean lost power. The limit changes the pass or fail result while the plotted powers stay fixed.',
  },
  debug: {
    metrics: { realizedGainDelta_dB: 'Change in realized gain (dB)' },
    y: 'Signed contribution (dB)',
    categories: ['Mismatch', 'Radiation efficiency', 'Directivity'],
  },
};

export const optionLabels: Partial<Record<ModelId, Record<string, string[]>>> =
  {
    wire: { kind: ['Half-wave dipole', 'Quarter-wave monopole'] },
    array: { taper: ['Uniform', 'Hamming'] },
  };

export function formatNumber(value: number): string {
  if (value === 0) return '0';
  if (Math.abs(value) < 0.001 || Math.abs(value) >= 1e6)
    return value.toExponential(3);
  return Number(value.toPrecision(5)).toString();
}
