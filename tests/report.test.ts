import { describe, it, expect } from 'vitest';
import {
  createCurriculum,
  createLearningPath,
  createModule,
  createLesson,
  createLearningObjective,
  createActivity,
  createAssessment,
  generateCurriculumReport,
  calculateCurriculumHealth,
  type CurriculumContext,
} from '../src/index.js';

function buildCompleteContext(): CurriculumContext {
  const curriculum = createCurriculum({
    title: 'Biology 101',
    description: 'Introductory biology curriculum.',
  });

  const objective = createLearningObjective({
    title: 'Understand cell structure',
    description: 'Students understand basic cell components.',
  });

  const activity = createActivity({
    title: 'Cell diagram labeling',
    description: 'Label a cell diagram.',
    type: 'practice',
  });

  const assessment = createAssessment({
    title: 'Cell quiz',
    description: 'Quiz on cell structure.',
    type: 'quiz',
  });

  const lesson = createLesson({
    title: 'Introduction to Cells',
    description: 'First lesson on cells.',
    objectiveIds: [objective.id],
    knowledgeRefs: [{ source: 'encyclopedia', objectId: 'cell' }],
    activityIds: [activity.id],
    assessmentIds: [assessment.id],
    estimatedMinutes: 45,
  });

  const mod = createModule({
    title: 'Cell Biology',
    description: 'Module on cells.',
    lessonIds: [lesson.id],
    objectiveIds: [objective.id],
    estimatedMinutes: 45,
  });

  const path = createLearningPath({
    title: 'Biology Foundations',
    description: 'Foundation path.',
    difficulty: 'beginner',
    estimatedMinutes: 45,
    moduleIds: [mod.id],
    outcomeIds: [objective.id],
    evidenceLinks: [{ source: 'research', objectId: 'bio-study-1' }],
  });

  curriculum.learningPathIds = [path.id];
  curriculum.moduleIds = [mod.id];

  return {
    curriculum,
    learningPaths: [path],
    modules: [mod],
    lessons: [lesson],
    objectives: [objective],
    activities: [activity],
    assessments: [assessment],
  };
}

describe('curriculum report', () => {
  it('generates a report for a complete curriculum', () => {
    const context = buildCompleteContext();
    const report = generateCurriculumReport(context);

    expect(report.curriculumId).toBe(context.curriculum.id);
    expect(report.title).toBe('Biology 101');
    expect(report.status).toBe('draft');
    expect(report.summary.lessonCount).toBe(1);
    expect(report.summary.moduleCount).toBe(1);
    expect(report.summary.learningPathCount).toBe(1);
    expect(report.summary.totalEstimatedMinutes).toBeGreaterThan(0);
    expect(report.generatedAt).toBeTruthy();
  });

  it('includes health and validation in report', () => {
    const context = buildCompleteContext();
    const report = generateCurriculumReport(context);

    expect(report.health.score).toBeGreaterThan(0);
    expect(report.validation.valid).toBe(true);
    expect(report.validation.errors).toHaveLength(0);
  });
});

describe('curriculum health calculation', () => {
  it('calculates high health for complete curriculum', () => {
    const context = buildCompleteContext();
    const health = calculateCurriculumHealth(context);

    expect(health.score).toBeGreaterThanOrEqual(80);
    expect(health.counts.lessons).toBe(1);
    expect(health.counts.modules).toBe(1);
    expect(health.counts.learningPaths).toBe(1);
  });

  it('reports low health for empty curriculum', () => {
    const curriculum = createCurriculum({
      title: 'Empty',
      description: 'An empty curriculum.',
    });

    const health = calculateCurriculumHealth({
      curriculum,
      learningPaths: [],
      modules: [],
      lessons: [],
      objectives: [],
      activities: [],
      assessments: [],
    });

    expect(health.score).toBeLessThanOrEqual(50);
    expect(health.issues.some((i) => i.code === 'EMPTY_CURRICULUM')).toBe(true);
  });

  it('penalizes incomplete lessons', () => {
    const curriculum = createCurriculum({
      title: 'Incomplete',
      description: 'Has incomplete lessons.',
    });

    const incompleteLesson = createLesson({
      title: 'Incomplete Lesson',
      description: 'Missing required elements.',
    });

    const health = calculateCurriculumHealth({
      curriculum,
      learningPaths: [],
      modules: [],
      lessons: [incompleteLesson],
      objectives: [],
      activities: [],
      assessments: [],
    });

    expect(health.score).toBeLessThan(100);
    expect(health.issues.length).toBeGreaterThan(0);
  });
});
