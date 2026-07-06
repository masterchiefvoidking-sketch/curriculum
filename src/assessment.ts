import { randomUUID } from 'node:crypto';
import type { Assessment, CreateAssessmentInput } from './types.js';

export function createAssessment(input: CreateAssessmentInput): Assessment {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    type: input.type,
    estimatedMinutes: input.estimatedMinutes,
    knowledgeRefs: input.knowledgeRefs ?? [],
    required: input.required ?? true,
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}
