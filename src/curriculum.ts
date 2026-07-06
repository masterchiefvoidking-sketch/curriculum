import { randomUUID } from 'node:crypto';
import type { Curriculum, CreateCurriculumInput } from './types.js';

export function createCurriculum(input: CreateCurriculumInput): Curriculum {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    status: input.status ?? 'draft',
    learningPathIds: [],
    moduleIds: [],
    version: input.version ?? '0.1.0',
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function addLearningPathToCurriculum(
  curriculum: Curriculum,
  learningPathId: string,
): Curriculum {
  if (curriculum.learningPathIds.includes(learningPathId)) {
    return curriculum;
  }
  return {
    ...curriculum,
    learningPathIds: [...curriculum.learningPathIds, learningPathId],
    updatedAt: new Date().toISOString(),
  };
}

export function addModuleToCurriculum(
  curriculum: Curriculum,
  moduleId: string,
): Curriculum {
  if (curriculum.moduleIds.includes(moduleId)) {
    return curriculum;
  }
  return {
    ...curriculum,
    moduleIds: [...curriculum.moduleIds, moduleId],
    updatedAt: new Date().toISOString(),
  };
}

export function updateCurriculumStatus(
  curriculum: Curriculum,
  status: Curriculum['status'],
): Curriculum {
  return {
    ...curriculum,
    status,
    updatedAt: new Date().toISOString(),
  };
}
