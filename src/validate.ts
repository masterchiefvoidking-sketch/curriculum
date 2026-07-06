import type {
  CurriculumContext,
  CurriculumHealth,
  HealthIssue,
  Lesson,
  LearningPath,
  ValidationResult,
} from './types.js';

function validateLesson(
  lesson: Lesson,
  context: CurriculumContext,
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!lesson.title.trim()) {
    errors.push(`Lesson ${lesson.id}: title is required`);
  }

  if (lesson.objectiveIds.length === 0) {
    errors.push(`Lesson "${lesson.title}" (${lesson.id}): must have at least one objective`);
  } else {
    for (const objId of lesson.objectiveIds) {
      if (!context.objectives.some((o) => o.id === objId)) {
        errors.push(`Lesson "${lesson.title}" (${lesson.id}): objective ${objId} not found`);
      }
    }
  }

  if (lesson.knowledgeRefs.length === 0) {
    warnings.push(
      `Lesson "${lesson.title}" (${lesson.id}): no learning content references`,
    );
  }

  if (lesson.activityIds.length === 0) {
    errors.push(`Lesson "${lesson.title}" (${lesson.id}): must have at least one activity`);
  } else {
    for (const actId of lesson.activityIds) {
      if (!context.activities.some((a) => a.id === actId)) {
        errors.push(`Lesson "${lesson.title}" (${lesson.id}): activity ${actId} not found`);
      }
    }
  }

  if (lesson.assessmentIds.length === 0) {
    errors.push(
      `Lesson "${lesson.title}" (${lesson.id}): must have an assessment or verification method`,
    );
  } else {
    for (const assessId of lesson.assessmentIds) {
      if (!context.assessments.some((a) => a.id === assessId)) {
        errors.push(
          `Lesson "${lesson.title}" (${lesson.id}): assessment ${assessId} not found`,
        );
      }
    }
  }

  for (const prereqId of lesson.prerequisiteIds) {
    if (!context.lessons.some((l) => l.id === prereqId)) {
      errors.push(
        `Lesson "${lesson.title}" (${lesson.id}): prerequisite lesson ${prereqId} not found`,
      );
    }
  }

  return { errors, warnings };
}

function validateLearningPath(
  path: LearningPath,
  context: CurriculumContext,
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!path.title.trim()) {
    errors.push(`Learning path ${path.id}: title is required`);
  }

  if (path.moduleIds.length === 0) {
    errors.push(`Learning path "${path.title}" (${path.id}): must have a sequence of modules`);
  } else {
    for (const modId of path.moduleIds) {
      if (!context.modules.some((m) => m.id === modId)) {
        errors.push(
          `Learning path "${path.title}" (${path.id}): module ${modId} not found`,
        );
      }
    }
  }

  if (path.outcomeIds.length === 0) {
    errors.push(
      `Learning path "${path.title}" (${path.id}): must have learning outcomes`,
    );
  } else {
    for (const outId of path.outcomeIds) {
      if (!context.objectives.some((o) => o.id === outId)) {
        errors.push(
          `Learning path "${path.title}" (${path.id}): outcome ${outId} not found`,
        );
      }
    }
  }

  if (path.estimatedMinutes <= 0) {
    errors.push(
      `Learning path "${path.title}" (${path.id}): estimated time must be positive`,
    );
  }

  for (const prereqId of path.prerequisiteIds) {
    if (!context.learningPaths.some((p) => p.id === prereqId)) {
      errors.push(
        `Learning path "${path.title}" (${path.id}): prerequisite path ${prereqId} not found`,
      );
    }
  }

  if (path.evidenceLinks.length === 0) {
    warnings.push(
      `Learning path "${path.title}" (${path.id}): no evidence links provided`,
    );
  }

  return { errors, warnings };
}

export function validateCurriculum(context: CurriculumContext): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const { curriculum } = context;

  if (!curriculum.title.trim()) {
    errors.push('Curriculum title is required');
  }

  if (!curriculum.description.trim()) {
    errors.push('Curriculum description is required');
  }

  if (
    curriculum.learningPathIds.length === 0 &&
    curriculum.moduleIds.length === 0
  ) {
    warnings.push('Curriculum has no learning paths or modules');
  }

  for (const pathId of curriculum.learningPathIds) {
    const path = context.learningPaths.find((p) => p.id === pathId);
    if (!path) {
      errors.push(`Curriculum references unknown learning path ${pathId}`);
    }
  }

  for (const modId of curriculum.moduleIds) {
    const mod = context.modules.find((m) => m.id === modId);
    if (!mod) {
      errors.push(`Curriculum references unknown module ${modId}`);
    }
  }

  for (const path of context.learningPaths) {
    const result = validateLearningPath(path, context);
    errors.push(...result.errors);
    warnings.push(...result.warnings);
  }

  for (const lesson of context.lessons) {
    const result = validateLesson(lesson, context);
    errors.push(...result.errors);
    warnings.push(...result.warnings);
  }

  for (const mod of context.modules) {
    if (mod.lessonIds.length === 0) {
      warnings.push(`Module "${mod.title}" (${mod.id}): has no lessons`);
    }
    for (const lessonId of mod.lessonIds) {
      if (!context.lessons.some((l) => l.id === lessonId)) {
        errors.push(`Module "${mod.title}" (${mod.id}): lesson ${lessonId} not found`);
      }
    }
  }

  if (context.progressionMaps) {
    for (const map of context.progressionMaps) {
      if (map.curriculumId !== curriculum.id) {
        warnings.push(
          `Progression map ${map.id} references different curriculum ${map.curriculumId}`,
        );
      }
      if (map.sequence.length === 0) {
        errors.push(`Progression map ${map.id}: sequence is empty`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function calculateCurriculumHealth(
  context: CurriculumContext,
): CurriculumHealth {
  const validation = validateCurriculum(context);
  const issues: HealthIssue[] = [];

  for (const error of validation.errors) {
    issues.push({
      severity: 'error',
      code: 'VALIDATION_ERROR',
      message: error,
    });
  }

  for (const warning of validation.warnings) {
    issues.push({
      severity: 'warning',
      code: 'VALIDATION_WARNING',
      message: warning,
    });
  }

  const counts = {
    learningPaths: context.learningPaths.length,
    modules: context.modules.length,
    lessons: context.lessons.length,
    objectives: context.objectives.length,
    activities: context.activities.length,
    assessments: context.assessments.length,
  };

  const totalEntities =
    counts.learningPaths +
    counts.modules +
    counts.lessons +
    counts.objectives;

  let completenessScore = 0;
  if (totalEntities > 0) {
    const completeLessons = context.lessons.filter(
      (l) =>
        l.objectiveIds.length > 0 &&
        l.activityIds.length > 0 &&
        l.assessmentIds.length > 0,
    ).length;
    const completePaths = context.learningPaths.filter(
      (p) =>
        p.moduleIds.length > 0 &&
        p.outcomeIds.length > 0 &&
        p.estimatedMinutes > 0,
    ).length;

    const lessonCompleteness =
      counts.lessons > 0 ? completeLessons / counts.lessons : 1;
    const pathCompleteness =
      counts.learningPaths > 0 ? completePaths / counts.learningPaths : 1;

    completenessScore = (lessonCompleteness + pathCompleteness) / 2;
  } else {
    completenessScore = 0;
  }

  const errorPenalty = validation.errors.length * 10;
  const warningPenalty = validation.warnings.length * 3;
  const rawScore = Math.round(completenessScore * 100 - errorPenalty - warningPenalty);
  const score = Math.max(0, Math.min(100, rawScore));

  if (counts.lessons === 0 && counts.learningPaths === 0) {
    issues.push({
      severity: 'info',
      code: 'EMPTY_CURRICULUM',
      message: 'Curriculum has no lessons or learning paths yet',
    });
  }

  return {
    score,
    issues,
    counts,
  };
}

export function assertValidCurriculum(context: CurriculumContext): void {
  const result = validateCurriculum(context);
  if (!result.valid) {
    throw new Error(`Invalid curriculum: ${result.errors.join('; ')}`);
  }
}
