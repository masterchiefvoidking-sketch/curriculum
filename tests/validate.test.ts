import { describe, it, expect } from 'vitest';
import {
  createCurriculum,
  createLearningPath,
  createModule,
  createLesson,
  createLearningObjective,
  createActivity,
  createAssessment,
  validateCurriculum,
  assertValidCurriculum,
  type CurriculumContext,
} from '../src/index.js';

describe('curriculum validation', () => {
  it('validates a complete curriculum', () => {
    const objective = createLearningObjective({
      title: 'Know mitosis',
      description: 'Understand mitosis.',
    });

    const activity = createActivity({
      title: 'Diagram activity',
      description: 'Draw mitosis stages.',
      type: 'practice',
    });

    const assessment = createAssessment({
      title: 'Mitosis quiz',
      description: 'Quiz on mitosis.',
      type: 'quiz',
    });

    const lesson = createLesson({
      title: 'Mitosis',
      description: 'Lesson on mitosis.',
      objectiveIds: [objective.id],
      knowledgeRefs: [{ source: 'encyclopedia', objectId: 'mitosis' }],
      activityIds: [activity.id],
      assessmentIds: [assessment.id],
    });

    const mod = createModule({
      title: 'Cell Division',
      description: 'Module on division.',
      lessonIds: [lesson.id],
    });

    const path = createLearningPath({
      title: 'Cell Biology',
      description: 'Path on cells.',
      difficulty: 'beginner',
      estimatedMinutes: 60,
      moduleIds: [mod.id],
      outcomeIds: [objective.id],
    });

    const curriculum = createCurriculum({
      title: 'Bio 101',
      description: 'Biology curriculum.',
    });
    curriculum.learningPathIds = [path.id];

    const context: CurriculumContext = {
      curriculum,
      learningPaths: [path],
      modules: [mod],
      lessons: [lesson],
      objectives: [objective],
      activities: [activity],
      assessments: [assessment],
    };

    const result = validateCurriculum(context);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('fails validation for lesson without objectives', () => {
    const lesson = createLesson({
      title: 'No Objectives',
      description: 'Lesson missing objectives.',
      activityIds: ['act-1'],
      assessmentIds: ['assess-1'],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [],
      modules: [],
      lessons: [lesson],
      objectives: [],
      activities: [{ id: 'act-1', title: 'A', description: 'D', type: 'practice', knowledgeRefs: [], createdAt: '', updatedAt: '' }],
      assessments: [{ id: 'assess-1', title: 'A', description: 'D', type: 'quiz', knowledgeRefs: [], required: true, createdAt: '', updatedAt: '' }],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('objective'))).toBe(true);
  });

  it('fails validation for lesson without activities', () => {
    const objective = createLearningObjective({
      title: 'Obj',
      description: 'An objective.',
    });

    const lesson = createLesson({
      title: 'No Activities',
      description: 'Lesson missing activities.',
      objectiveIds: [objective.id],
      assessmentIds: ['assess-1'],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [],
      modules: [],
      lessons: [lesson],
      objectives: [objective],
      activities: [],
      assessments: [{ id: 'assess-1', title: 'A', description: 'D', type: 'quiz', knowledgeRefs: [], required: true, createdAt: '', updatedAt: '' }],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('activity'))).toBe(true);
  });

  it('fails validation for lesson without assessment', () => {
    const objective = createLearningObjective({
      title: 'Obj',
      description: 'An objective.',
    });

    const activity = createActivity({
      title: 'Act',
      description: 'An activity.',
      type: 'reading',
    });

    const lesson = createLesson({
      title: 'No Assessment',
      description: 'Lesson missing assessment.',
      objectiveIds: [objective.id],
      activityIds: [activity.id],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [],
      modules: [],
      lessons: [lesson],
      objectives: [objective],
      activities: [activity],
      assessments: [],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('assessment'))).toBe(true);
  });

  it('fails validation for learning path without modules', () => {
    const path = createLearningPath({
      title: 'Empty Path',
      description: 'No modules.',
      difficulty: 'beginner',
      estimatedMinutes: 60,
      outcomeIds: ['obj-1'],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [path],
      modules: [],
      lessons: [],
      objectives: [{ id: 'obj-1', title: 'O', description: 'D', knowledgeRefs: [], createdAt: '', updatedAt: '' }],
      activities: [],
      assessments: [],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('sequence'))).toBe(true);
  });

  it('fails validation for learning path without outcomes', () => {
    const path = createLearningPath({
      title: 'No Outcomes',
      description: 'Missing outcomes.',
      difficulty: 'beginner',
      estimatedMinutes: 60,
      moduleIds: ['mod-1'],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [path],
      modules: [{ id: 'mod-1', title: 'M', description: 'D', status: 'draft', lessonIds: [], prerequisiteIds: [], objectiveIds: [], createdAt: '', updatedAt: '' }],
      lessons: [],
      objectives: [],
      activities: [],
      assessments: [],
    });

    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('outcome'))).toBe(true);
  });

  it('warns about missing evidence links on learning path', () => {
    const objective = createLearningObjective({
      title: 'Obj',
      description: 'An objective.',
    });

    const path = createLearningPath({
      title: 'No Evidence',
      description: 'Path without evidence.',
      difficulty: 'beginner',
      estimatedMinutes: 60,
      moduleIds: ['mod-1'],
      outcomeIds: [objective.id],
    });

    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test.',
    });

    const result = validateCurriculum({
      curriculum,
      learningPaths: [path],
      modules: [{ id: 'mod-1', title: 'M', description: 'D', status: 'draft', lessonIds: [], prerequisiteIds: [], objectiveIds: [], createdAt: '', updatedAt: '' }],
      lessons: [],
      objectives: [objective],
      activities: [],
      assessments: [],
    });

    expect(result.warnings.some((w) => w.includes('evidence'))).toBe(true);
  });

  it('assertValidCurriculum throws on invalid curriculum', () => {
    const curriculum = createCurriculum({
      title: '',
      description: '',
    });

    expect(() =>
      assertValidCurriculum({
        curriculum,
        learningPaths: [],
        modules: [],
        lessons: [],
        objectives: [],
        activities: [],
        assessments: [],
      }),
    ).toThrow('Invalid curriculum');
  });
});
