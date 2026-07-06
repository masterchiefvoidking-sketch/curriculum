import { randomUUID } from 'node:crypto';
import type { CreateLessonInput, Lesson } from './types.js';

export function createLesson(input: CreateLessonInput): Lesson {
  const now = new Date().toISOString();
  return {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    status: input.status ?? 'draft',
    objectiveIds: input.objectiveIds ?? [],
    prerequisiteIds: input.prerequisiteIds ?? [],
    knowledgeRefs: input.knowledgeRefs ?? [],
    activityIds: input.activityIds ?? [],
    assessmentIds: input.assessmentIds ?? [],
    estimatedMinutes: input.estimatedMinutes,
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now,
  };
}

export function addObjectiveToLesson(
  lesson: Lesson,
  objectiveId: string,
): Lesson {
  if (lesson.objectiveIds.includes(objectiveId)) {
    return lesson;
  }
  return {
    ...lesson,
    objectiveIds: [...lesson.objectiveIds, objectiveId],
    updatedAt: new Date().toISOString(),
  };
}

export function addActivityToLesson(
  lesson: Lesson,
  activityId: string,
): Lesson {
  if (lesson.activityIds.includes(activityId)) {
    return lesson;
  }
  return {
    ...lesson,
    activityIds: [...lesson.activityIds, activityId],
    updatedAt: new Date().toISOString(),
  };
}

export function addAssessmentToLesson(
  lesson: Lesson,
  assessmentId: string,
): Lesson {
  if (lesson.assessmentIds.includes(assessmentId)) {
    return lesson;
  }
  return {
    ...lesson,
    assessmentIds: [...lesson.assessmentIds, assessmentId],
    updatedAt: new Date().toISOString(),
  };
}

export function updateLessonStatus(
  lesson: Lesson,
  status: Lesson['status'],
): Lesson {
  return {
    ...lesson,
    status,
    updatedAt: new Date().toISOString(),
  };
}
