import { randomUUID } from 'node:crypto';
import type {
  CreateProgressionMapInput,
  ProgressionMap,
  ProgressionStep,
} from './types.js';

export function createProgressionMap(
  input: CreateProgressionMapInput,
): ProgressionMap {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    curriculumId: input.curriculumId,
    sequence: input.sequence,
    estimatedMinutes: input.estimatedMinutes,
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function addProgressionStep(
  map: ProgressionMap,
  step: Omit<ProgressionStep, 'position'> & { position?: number },
): ProgressionMap {
  const position = step.position ?? map.sequence.length;
  const newStep: ProgressionStep = {
    elementType: step.elementType,
    elementId: step.elementId,
    position,
    prerequisitePositions: step.prerequisitePositions,
  };
  return {
    ...map,
    sequence: [...map.sequence, newStep],
    updatedAt: new Date().toISOString(),
  };
}

export function buildProgressionFromLearningPath(
  curriculumId: string,
  pathId: string,
  moduleIds: string[],
  estimatedMinutes: number,
): ProgressionMap {
  const sequence: ProgressionStep[] = moduleIds.map((moduleId, index) => ({
    elementType: 'module' as const,
    elementId: moduleId,
    position: index,
    prerequisitePositions: index > 0 ? [index - 1] : [],
  }));

  return createProgressionMap({
    curriculumId,
    sequence: [
      {
        elementType: 'learning_path',
        elementId: pathId,
        position: 0,
        prerequisitePositions: [],
      },
      ...sequence.map((step) => ({
        ...step,
        position: step.position + 1,
        prerequisitePositions: step.prerequisitePositions.map((p) => p + 1),
      })),
    ],
    estimatedMinutes,
  });
}
