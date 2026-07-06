import { randomUUID } from 'node:crypto';
import type { CreateLearningPathInput, LearningPath } from './types.js';

export function createLearningPath(input: CreateLearningPathInput): LearningPath {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    status: input.status ?? 'draft',
    moduleIds: input.moduleIds ?? [],
    prerequisiteIds: input.prerequisiteIds ?? [],
    outcomeIds: input.outcomeIds ?? [],
    difficulty: input.difficulty,
    estimatedMinutes: input.estimatedMinutes,
    evidenceLinks: input.evidenceLinks ?? [],
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function addModuleToLearningPath(
  path: LearningPath,
  moduleId: string,
): LearningPath {
  if (path.moduleIds.includes(moduleId)) {
    return path;
  }
  return {
    ...path,
    moduleIds: [...path.moduleIds, moduleId],
    updatedAt: new Date().toISOString(),
  };
}

export function reorderLearningPathModules(
  path: LearningPath,
  moduleIds: string[],
): LearningPath {
  return {
    ...path,
    moduleIds,
    updatedAt: new Date().toISOString(),
  };
}

export function updateLearningPathStatus(
  path: LearningPath,
  status: LearningPath['status'],
): LearningPath {
  return {
    ...path,
    status,
    updatedAt: new Date().toISOString(),
  };
}
