import { useState } from 'react';
import MathContent from '../components/MathContent';
import { evaluateLab } from '../physics/evaluateLab';
import { c } from '../physics/models';
import type { Metrics } from '../physics/expansionModels';
import { defaultsFor } from './expansionSpecs';
import type { ExpansionSpec, ModelId } from './expansionSpecs';
import { formatNumber, labPresentation, optionLabels } from './expansionLabels';
import { ExpansionChart } from './ExpansionChart';

function metricValue(key: string, value: Metrics[string]) {
  if (typeof value === 'boolean') return value ? 'Pass' : 'Fail';
  if (value !== null) return formatNumber(value);
  if (['loss_dB', 'VSWR', 'returnLoss_dB'].includes(key)) return '+∞';
  if (key.endsWith('_dB') || key.endsWith('_dBi')) return '−∞';
  return 'N/A';
}

function physicalWarning(
  id: ModelId,
  input: Record<string, number>,
  metrics: Metrics,
) {
  switch (id) {
    case 'regions':
      if (input.D < Number(metrics.lambda_m))
        return 'D is below one wavelength. These electrically large aperture boundaries have limited meaning here.';
      break;
    case 'line':
      if (Number(metrics.velocity_m_s) > c)
        return 'The entered L′ and C′ imply a phase velocity above c, outside the ordinary passive TEM medium assumed here.';
      break;
    case 'loop':
      if (Number(metrics.circumference_over_lambda) >= 0.1)
        return 'The loop circumference is at least 0.1 λ. Uniform current is a weak approximation here.';
      break;
    case 'patch': {
      const length = Number(metrics.L_mm);
      if (length <= 0)
        return 'This approximation produces a nonpositive physical length.';
      if (input.h / (2 * (length + 2 * Number(metrics.fringe_mm))) > 0.05)
        return 'The substrate exceeds 0.05 guided wavelengths. Fringing and resonance estimates are less reliable.';
      break;
    }
    case 'dish':
      if ((input.D * input.f * 1e9) / c < 10)
        return 'The diameter is below ten wavelengths. Treat this electrically large aperture estimate with caution.';
      break;
    case 'ip3':
      if (Number(metrics.toneOutput_dBm) >= input.oip3 - 10)
        return 'This point is close to or above the extrapolated intercept. Compression can invalidate both predicted output levels.';
      break;
  }
}

export default function ExpansionLab({ spec }: { spec: ExpansionSpec }) {
  const [values, setValues] = useState(() => defaultsFor(spec));
  const { metrics, series, note } = evaluateLab(spec.modelId, values);
  const presentation = labPresentation[spec.modelId];
  const warning = physicalWarning(spec.modelId, values, metrics);
  const options = optionLabels[spec.modelId];

  return (
    <section
      className="lab expansion-lab"
      data-lab={spec.id}
      aria-label={spec.title}
    >
      <div className="labhead">
        <h3>{spec.title}</h3>
        <button onClick={() => setValues(defaultsFor(spec))}>Reset</button>
      </div>
      <div className="formula">
        <MathContent text={`$$\n${spec.formula}\n$$`} />
      </div>
      <div className="labgrid">
        <div className="expansion-controls">
          {spec.controls.map((control) => {
            const setValue = (value: string) =>
              setValues((previous) => ({
                ...previous,
                [control.key]: Number(value),
              }));
            if (options?.[control.key])
              return (
                <label key={control.key}>
                  {control.key === 'kind' ? 'Antenna type' : 'Taper'}
                  <select
                    data-control={control.key}
                    value={values[control.key]}
                    onChange={(event) => setValue(event.target.value)}
                  >
                    {options[control.key].map((label, index) => (
                      <option key={label} value={index}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              );
            const unit = control.unit === 'deg' ? '°' : control.unit;
            return (
              <label key={control.key}>
                <span>
                  {control.label}
                  {unit !== '1' ? ` (${unit})` : ''}
                </span>
                <span className="control-value" aria-hidden="true">
                  {formatNumber(values[control.key])}
                </span>
                <input
                  data-control={control.key}
                  type="range"
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={values[control.key]}
                  onChange={(event) => setValue(event.target.value)}
                />
              </label>
            );
          })}
        </div>
        <div>
          <ExpansionChart
            spec={spec}
            input={values}
            metrics={metrics}
            series={series}
          />
          <div className="metrics">
            {Object.entries(metrics).map(([key, value]) => (
              <div key={key}>
                <small>{presentation.metrics[key]}</small>
                <b data-metric={key}>{metricValue(key, value)}</b>
              </div>
            ))}
          </div>
        </div>
      </div>
      {warning && (
        <p className="model-warning" role="status">
          {warning}
        </p>
      )}
      <p className="muted">
        {note} {presentation.note}
      </p>
      <p className="muted">Idealized analytical teaching model.</p>
    </section>
  );
}
