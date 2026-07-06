import { describe, it, expect } from 'vitest';
import {
  createLesson,
  addObjectiveToLesson,
  addActivityToLesson,
  addAssessmentToLesson,
  updateLessonStatus,
} from '../src/index.js';

describe('lesson creation', () => {
  it('creates a lesson with required fields', () => {
    const lesson = createLesson({
      title: 'Introduction to Mitosis',
      description: 'Learn how cells divide.',
    });

    expect(lesson.title).toBe('Introduction to Mitosis');
    expect(lesson.status).toBe('draft');
    expect(lesson.objectiveIds).toEqual([]);
    expect(lesson.prerequisiteIds).toEqual([]);
    expect(lesson.knowledgeRefs).toEqual([]);
    expect(lesson.activityIds).toEqual([]);
    expect(lesson.assessmentIds).toEqual([]);
  });

  it('creates a complete lesson with all required elements', () => {
    const lesson = createLesson({
      title: 'Cell Division',
      description: 'Comprehensive lesson on mitosis and meiosis.',
      objectiveIds: ['obj-mitosis'],
      prerequisiteIds: ['lesson-cell-intro'],
      knowledgeRefs: [
        { source: 'encyclopedia', objectId: 'mitosis', label: 'Mitosis Article' },
        { source: 'library', objectId: 'bio-textbook-ch5' },
      ],
      activityIds: ['act-label-diagram'],
      assessmentIds: ['assess-mitosis-quiz'],
      estimatedMinutes: 45,
    });

    expect(lesson.objectiveIds).toHaveLength(1);
    expect(lesson.knowledgeRefs).toHaveLength(2);
    expect(lesson.activityIds).toHaveLength(1);
    expect(lesson.assessmentIds).toHaveLength(1);
    expect(lesson.estimatedMinutes).toBe(45);
  });

  it('adds objectives, activities, and assessments to lesson', () => {
    let lesson = createLesson({
      title: 'Build Up Lesson',
      description: 'Incrementally built lesson.',
    });

    lesson = addObjectiveToLesson(lesson, 'obj-1');
    lesson = addActivityToLesson(lesson, 'act-1');
    lesson = addAssessmentToLesson(lesson, 'assess-1');

    expect(lesson.objectiveIds).toEqual(['obj-1']);
    expect(lesson.activityIds).toEqual(['act-1']);
    expect(lesson.assessmentIds).toEqual(['assess-1']);
  });

  it('does not duplicate IDs when adding elements', () => {
    let lesson = createLesson({
      title: 'No Dupe',
      description: 'Test deduplication',
    });

    lesson = addObjectiveToLesson(lesson, 'obj-1');
    lesson = addObjectiveToLesson(lesson, 'obj-1');
    expect(lesson.objectiveIds).toHaveLength(1);
  });

  it('updates lesson status', () => {
    const lesson = createLesson({
      title: 'Published Lesson',
      description: 'A published lesson.',
    });

    const published = updateLessonStatus(lesson, 'published');
    expect(published.status).toBe('published');
  });
});
