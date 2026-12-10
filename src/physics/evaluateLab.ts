import { models } from './expansionModels';
import type { LabResult } from './expansionModels';
import { expansionLabs } from '../labs/expansionSpecs';
import type { ModelId } from '../labs/expansionSpecs';

const modelSpecs = new Map(expansionLabs.map((spec) => [spec.modelId, spec]));

type DispatchedInputs = (typeof models)[ModelId] extends infer Kernel
  ? (
      Kernel extends (inputs: infer Inputs) => LabResult
        ? (inputs: Inputs) => void
        : never
    ) extends (inputs: infer Combined) => void
    ? Combined
    : never
  : never;

export function evaluateLab(
  id: ModelId,
  inputs: Readonly<Record<string, number>>,
): LabResult {
  const spec = modelSpecs.get(id);
  if (!spec || !Object.hasOwn(models, id))
    throw new RangeError(`Unknown model ${id}`);
  if (
    !inputs ||
    typeof inputs !== 'object' ||
    Array.isArray(inputs) ||
    Object.keys(inputs).length !== spec.controls.length
  ) {
    throw new RangeError(
      `${id} requires exactly ${spec.controls.length} inputs`,
    );
  }
  for (const { key, min, max, step } of spec.controls) {
    const value = inputs[key];
    if (
      !Object.hasOwn(inputs, key) ||
      !Number.isFinite(value) ||
      value < min ||
      value > max
    ) {
      throw new RangeError(`${id}.${key} must be between ${min} and ${max}`);
    }
    if (
      Number.isInteger(step) &&
      Number.isInteger(min) &&
      !Number.isInteger(value)
    ) {
      throw new RangeError(`${id}.${key} must be an integer`);
    }
  }

  // The selected specification guarantees that the dispatched kernel receives its declared keys.
  return models[id](inputs as DispatchedInputs);
}
