// Types
export type {
  Activity,
  ActivityType,
  Assessment,
  AssessmentType,
  Curriculum,
  CurriculumContext,
  CurriculumHealth,
  CurriculumReport,
  CurriculumStatus,
  CreateActivityInput,
  CreateAssessmentInput,
  CreateCurriculumInput,
  CreateLearningObjectiveInput,
  CreateLearningPathInput,
  CreateLessonInput,
  CreateModuleInput,
  CreateProgressionMapInput,
  DifficultyLevel,
  EvidenceLink,
  HealthIssue,
  HealthIssueSeverity,
  KnowledgeReference,
  LearningObjective,
  LearningPath,
  Lesson,
  Metadata,
  Module,
  ProgressionMap,
  ProgressionStep,
  TraceabilityFields,
  ValidationResult,
} from './types.js';

// Curriculum
export {
  addLearningPathToCurriculum,
  addModuleToCurriculum,
  createCurriculum,
  updateCurriculumStatus,
} from './curriculum.js';

// Learning path
export {
  addModuleToLearningPath,
  createLearningPath,
  reorderLearningPathModules,
  updateLearningPathStatus,
} from './learning-path.js';

// Module
export {
  addLessonToModule,
  createModule,
  reorderModuleLessons,
  updateModuleStatus,
} from './module.js';

// Lesson
export {
  addActivityToLesson,
  addAssessmentToLesson,
  addObjectiveToLesson,
  createLesson,
  updateLessonStatus,
} from './lesson.js';

// Objectives and activities
export { createActivity, createLearningObjective } from './objective.js';

// Assessment
export { createAssessment } from './assessment.js';

// Progression
export {
  addProgressionStep,
  buildProgressionFromLearningPath,
  createProgressionMap,
} from './progression.js';

// Validation and health
export {
  assertValidCurriculum,
  calculateCurriculumHealth,
  validateCurriculum,
} from './validate.js';

// Reporting
export { generateCurriculumReport } from './report.js';
