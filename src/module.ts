import { randomUUID } from 'node:crypto';
import type { CreateModuleInput, Module } from './types.js';

export function createModule(input: CreateModuleInput): Module {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    status: input.status ?? 'draft',
    lessonIds: input.lessonIds ?? [],
    prerequisiteIds: input.prerequisiteIds ?? [],
    objectiveIds: input.objectiveIds ?? [],
    estimatedMinutes: input.estimatedMinutes,
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function addLessonToModule(module: Module, lessonId: string): Module {
  if (module.lessonIds.includes(lessonId)) {
    return module;
  }
  return {
    ...module,
    lessonIds: [...module.lessonIds, lessonId],
    updatedAt: new Date().toISOString(),
  };
}

export function reorderModuleLessons(
  module: Module,
  lessonIds: string[],
): Module {
  return {
    ...module,
    lessonIds,
    updatedAt: new Date().toISOString(),
  };
}

export function updateModuleStatus(
  module: Module,
  status: Module['status'],
): Module {
  return {
    ...module,
    status,
    updatedAt: new Date().toISOString(),
  };
}
