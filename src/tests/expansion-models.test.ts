import { describe, expect, it } from 'vitest';
import { defaultsFor, expansionLabs } from '../labs/expansionSpecs';
import type { ModelId } from '../labs/expansionSpecs';
import { labPresentation } from '../labs/expansionLabels';
import { evaluateLab } from '../physics/evaluateLab';
import { models } from '../physics/expansionModels';
import type { LabResult } from '../physics/expansionModels';

function checkFinite(result: LabResult) {
  const values = [
    ...Object.values(result.metrics),
    ...result.series.flatMap(Object.values),
  ];
  expect(
    values.filter((value) => typeof value === 'number').every(Number.isFinite),
  ).toBe(true);
  expect(result.note.length).toBeGreaterThan(0);
}

const presentationOnly = {
  polarization: ['rx'],
};

const fixedCurve: Partial<Record<ModelId, string[]>> = {
  gauss: ['r'],
  boundary: ['er'],
  shortdipole: ['length', 'loss'],
  regions: ['D'],
  efficiency: ['D'],
  aperture: ['f'],
  wire: ['f'],
  loop: ['A', 'loss'],
  patch: ['f', 'er', 'h'],
  pifa: ['length'],
  dish: ['D'],
  line: ['length'],
  transformer: ['ratio'],
  lmatch: ['Rhigh', 'f'],
  tune: ['f'],
  isolation: ['s21'],
  active: ['phase'],
  ecc: ['angle'],
  friis: ['d'],
  twoRay: ['phase'],
  pathloss: ['d'],
  ip3: ['pin'],
  nf: ['gain'],
  sensitivity: ['B'],
  convergence: ['mesh'],
  sweep: ['L', 'delta'],
  fixture: ['phase'],
  trade: ['limit'],
};

describe('expanded analytical model contract', () => {
  it('registers 43 unique model IDs with complete presentation metadata', () => {
    expect(expansionLabs).toHaveLength(43);
    expect(new Set(expansionLabs.map((spec) => spec.id)).size).toBe(43);
    expect(expansionLabs.map((spec) => spec.modelId).sort()).toEqual(
      Object.keys(models).sort(),
    );
    for (const spec of expansionLabs) {
      const output = evaluateLab(spec.modelId, defaultsFor(spec));
      const presentation = labPresentation[spec.modelId];
      expect(Object.keys(output.metrics).sort(), spec.id).toEqual(
        Object.keys(presentation.metrics).sort(),
      );
      if (presentation.marker) {
        const control = spec.controls.find(
          (control) => control.key === presentation.marker,
        )!;
        const xs = output.series.map((point) => point.x);
        expect(Math.min(...xs), spec.id).toBeLessThanOrEqual(control.min);
        expect(Math.max(...xs) + 1e-12, spec.id).toBeGreaterThanOrEqual(
          control.max,
        );
      }
    }
  });

  describe.each(expansionLabs)('$id', (spec) => {
    const defaults = defaultsFor(spec);
    const evaluate = (input: Record<string, number>) =>
      evaluateLab(spec.modelId, input);

    it('matches the independent supplied benchmark and stays finite across limits and interior combinations', () => {
      const base = evaluate(defaults);
      const { metric, expected, absoluteTolerance } = spec.benchmark;
      const value = base.metrics[metric];
      expect(typeof value).toBe('number');
      expect(Math.abs(Number(value) - expected)).toBeLessThanOrEqual(
        absoluteTolerance,
      );
      checkFinite(base);
      for (const control of spec.controls) {
        for (const end of ['min', 'max'] as const) {
          checkFinite(evaluate({ ...defaults, [control.key]: control[end] }));
        }
      }
      for (const end of ['min', 'max'] as const) {
        checkFinite(
          evaluate(
            Object.fromEntries(
              spec.controls.map((control) => [control.key, control[end]]),
            ),
          ),
        );
      }
      for (const fraction of [0.21, 0.43, 0.73]) {
        const mixed = Object.fromEntries(
          spec.controls.map(({ key, min, max, step }, index) => [
            key,
            Math.min(
              max,
              min +
                step *
                  Math.round(
                    ((max - min) * (index % 2 ? 1 - fraction : fraction)) /
                      step,
                  ),
            ),
          ]),
        );
        checkFinite(evaluate(mixed));
      }
    });

    it('rejects missing, extraneous, nonnumeric and out-of-range inputs for every control', () => {
      expect(() => evaluate({ ...defaults, rogue: 0 })).toThrow(RangeError);
      for (const { key, min, max, step } of spec.controls) {
        const missing = { ...defaults };
        delete missing[key];
        expect(() => evaluate(missing)).toThrow(RangeError);
        for (const invalid of [
          min - step,
          max + step,
          NaN,
          Infinity,
          -Infinity,
          '1',
          null,
        ]) {
          expect(
            () =>
              evaluate({ ...defaults, [key]: invalid } as Record<
                string,
                number
              >),
            key,
          ).toThrow(RangeError);
        }
      }
    });

    it('keeps declared curve dependencies for every individual control', () => {
      const baseline =
        spec.modelId === 'trade' ? { ...defaults, d1: 4 } : defaults;
      const base = evaluate(baseline);
      for (const { key, min, max, step } of spec.controls) {
        const value =
          baseline[key] <= min + (max - min) / 2 ? max - step : min + step;
        const changed = evaluate({
          ...baseline,
          [key]:
            value === baseline[key]
              ? min === baseline[key]
                ? max
                : min
              : value,
        });
        const independent =
          fixedCurve[spec.modelId]?.includes(key) ||
          (spec.modelId === 'polarization' &&
            presentationOnly.polarization.includes(key));
        if (independent) expect(changed.series, key).toEqual(base.series);
        else expect(changed.series, key).not.toEqual(base.series);
        if (independent && spec.modelId !== 'polarization') {
          // The compare point happens to satisfy the same constraint on some labs.
          const atBound = evaluate({
            ...baseline,
            [key]: value > baseline[key] ? min : max,
          });
          const atOtherBound = evaluate({
            ...baseline,
            [key]: value > baseline[key] ? max : min,
          });
          expect(
            [changed.metrics, atBound.metrics, atOtherBound.metrics],
            key,
          ).not.toEqual([base.metrics, base.metrics, base.metrics]);
        }
      }
    });
  });

  it('keeps passive power budgets closed, including complete reflection and zero radiation efficiency', () => {
    for (const s11 of [-40, -10, 0])
      for (const eta of [0, 0.7, 1]) {
        const m = evaluateLab('efficiency', {
          s11,
          eta,
          incident: 1.8,
          D: 2,
        }).metrics;
        expect(
          Number(m.reflected_W) + Number(m.radiated_W) + Number(m.loss_W),
        ).toBeCloseTo(1.8, 12);
        expect(
          Number(m.accepted_W) - Number(m.radiated_W) - Number(m.loss_W),
        ).toBeCloseTo(0, 12);
        expect(Number(m.totalEfficiency)).toBeGreaterThanOrEqual(0);
        expect(Number(m.totalEfficiency)).toBeLessThanOrEqual(1);
        if (s11 === 0 || eta === 0) expect(m.realizedGain_dBi).toBeNull();
      }
    for (const er of [1, 4.3, 12]) {
      const { R, T, reflection } = evaluateLab('boundary', { er }).metrics;
      expect(Number(R) + Number(T)).toBeCloseTo(1, 12);
      expect(Number(reflection)).toBeLessThanOrEqual(0);
      if (er === 1) expect(T).toBe(1);
    }
    expect(
      evaluateLab('isolation', { s21: 0, p: 100 }).metrics.coupled_mW,
    ).toBe(100);
  });

  it('handles exact cancellation, line reference planes, and quarter-wave matching', () => {
    expect(
      evaluateLab('active', { diag: 0.2, cross: 0.3, phase: 180 }).metrics.TARC,
    ).toBeCloseTo(0.1, 12);
    expect(
      evaluateLab('active', { diag: 0.3, cross: 0.3, phase: 180 }).metrics.TARC,
    ).toBe(0);
    expect(
      evaluateLab('active', { diag: 0.5, cross: 0.5, phase: 0 }).metrics
        .reflectedFraction,
    ).toBe(1);
    expect(evaluateLab('twoRay', { a: 1, phase: 180 }).metrics).toEqual({
      relativePower: 0,
      relative_dB: null,
    });
    expect(
      evaluateLab('twoRay', { a: 1, phase: 0 }).metrics.relativePower,
    ).toBe(4);
    const match = evaluateLab('smith', { R: 50, X: 0, length: 0.25 }).metrics;
    expect(Math.hypot(Number(match.GammaRe), Number(match.GammaIm))).toBe(0);
    expect(match.VSWR).toBe(1);
    expect(match.returnLoss_dB).toBeNull();
    expect(
      evaluateLab('smith', { R: 0, X: 100, length: 0.25 }).metrics.VSWR,
    ).toBeNull();
    const load = evaluateLab('smith', { R: 25, X: 45, length: 0 }).metrics;
    const input = evaluateLab('smith', { R: 25, X: 45, length: 0.25 }).metrics;
    expect(Number(input.GammaRe)).toBeCloseTo(-Number(load.GammaRe), 12);
    expect(Number(input.GammaIm)).toBeCloseTo(-Number(load.GammaIm), 12);
    expect(input.returnLoss_dB).toBe(load.returnLoss_dB);
    expect(
      evaluateLab('transformer', { R: 72, Zt: 60, ratio: 1 }).metrics,
    ).toEqual({ reflectionPower: 0, S11_dB: null });
    expect(
      evaluateLab('lmatch', { Rlow: 50, Rhigh: 50, f: 2 }).metrics,
    ).toEqual({ Q: 0, L_nH: 0, C_pF: 0 });
    const fixture = evaluateLab('fixture', {
      R: 25,
      X: 45,
      loss: 2,
      phase: 35,
    }).metrics;
    expect(
      Number(fixture.trueS11_dB) - Number(fixture.measuredS11_dB),
    ).toBeCloseTo(4, 12);
  });

  it('uses peak electrical quantities and linear power where required', () => {
    const induction = evaluateLab('induction', {
      area: 1,
      f: 1,
      B: 1,
    }).series.find((point) => point.x === 0.25)!;
    expect(induction.emf_V).toBeCloseTo(2 * Math.PI * 0.1, 12);
    const capacitor = evaluateLab('displacement', {
      C: 1,
      f: 1,
      V: 1,
    }).series.find((point) => point.x === 0.5)!;
    expect(capacitor.voltage_V).toBe(-1);
    expect(capacitor.current_mA).toBeCloseTo(0, 12);
    expect(
      evaluateLab('polarization', { A: 1, B: 0, phase: 0, rx: 90 }).metrics,
    ).toEqual({ PLF: 0, loss_dB: null });
    expect(
      evaluateLab('polarization', { A: 1, B: 1, phase: 90, rx: 35 }).metrics
        .PLF,
    ).toBeCloseTo(0.5, 12);
    expect(evaluateLab('directivity', { n: 0 }).metrics).toEqual({
      D_peak: 1,
      D_dBi: 0,
    });
    expect(evaluateLab('trp', { n: 0, peak: 20 }).metrics).toEqual({
      TRP_mW: 100,
      TRP_dBm: 20,
    });
    expect(
      evaluateLab('planar', { M: 4, N: 5, d: 0.5, u0: 0.65 }).metrics.peak,
    ).toBeCloseTo(1, 12);
    expect(
      evaluateLab('array', { N: 5, d: 0.55, steer: 73, taper: 1 }).metrics
        .peakAtSteer,
    ).toBeCloseTo(1, 12);
    expect(
      evaluateLab('trade', { p1: 20, p2: 17, d1: 4, d2: 0, limit: 3 }).metrics
        .meetsConstraint,
    ).toBe(false);
    expect(evaluateLab('mixer', { rf: 2400, lo: 2400 }).metrics).toEqual({
      IF_MHz: 0,
      sum_MHz: 4800,
      image_MHz: null,
    });
    expect(() =>
      evaluateLab('array', { N: 3.5, d: 0.5, steer: 90, taper: 1 }),
    ).toThrow(RangeError);
  });
});
