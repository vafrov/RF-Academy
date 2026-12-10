import type { models } from '../physics/expansionModels';

export type ModelId = keyof typeof models;

export type Control = {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  default: number;
};

export type ExpansionSpec = {
  id: string;
  modelId: ModelId;
  lesson: string;
  title: string;
  chart:
    | 'line'
    | 'dual-line'
    | 'polar'
    | 'xy'
    | 'complex'
    | 'heatmap'
    | 'geometry'
    | 'bar'
    | 'stems';
  controls: Control[];
  formula: string;
  benchmark: { metric: string; expected: number; absoluteTolerance: number };
};

const files = import.meta.glob<ExpansionSpec[]>(
  '../chapters/chapter-*/labs.json',
  {
    eager: true,
    import: 'default',
  },
);

export const expansionLabs = Object.entries(files)
  .filter(([path]) => !path.includes('/chapter-0/'))
  .flatMap(([, specs]) => specs);

export function defaultsFor(spec: ExpansionSpec): Record<string, number> {
  return Object.fromEntries(
    spec.controls.map((control) => [control.key, control.default]),
  );
}
