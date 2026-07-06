import type { CurriculumContext, CurriculumReport } from './types.js';
import { calculateCurriculumHealth } from './validate.js';
import { validateCurriculum } from './validate.js';

export function generateCurriculumReport(
  context: CurriculumContext,
): CurriculumReport {
  const { curriculum } = context;
  const validation = validateCurriculum(context);
  const health = calculateCurriculumHealth(context);

  const totalEstimatedMinutes =
    context.learningPaths.reduce((sum, p) => sum + p.estimatedMinutes, 0) +
    context.modules.reduce((sum, m) => sum + (m.estimatedMinutes ?? 0), 0) +
    context.lessons.reduce((sum, l) => sum + (l.estimatedMinutes ?? 0), 0);

  return {
    curriculumId: curriculum.id,
    title: curriculum.title,
    status: curriculum.status,
    generatedAt: new Date().toISOString(),
    health,
    validation,
    summary: {
      learningPathCount: context.learningPaths.length,
      moduleCount: context.modules.length,
      lessonCount: context.lessons.length,
      objectiveCount: context.objectives.length,
      activityCount: context.activities.length,
      assessmentCount: context.assessments.length,
      totalEstimatedMinutes,
    },
  };
}
