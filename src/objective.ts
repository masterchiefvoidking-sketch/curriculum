import { randomUUID } from 'node:crypto';
import type {
  CreateActivityInput,
  CreateLearningObjectiveInput,
  Activity,
  LearningObjective,
} from './types.js';

export function createLearningObjective(
  input: CreateLearningObjectiveInput,
): LearningObjective {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    taxonomyLevel: input.taxonomyLevel,
    knowledgeRefs: input.knowledgeRefs ?? [],
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function createActivity(input: CreateActivityInput): Activity {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    type: input.type,
    estimatedMinutes: input.estimatedMinutes,
    knowledgeRefs: input.knowledgeRefs ?? [],
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}
