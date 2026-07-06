/** Lifecycle status for curriculum entities */
export type CurriculumStatus =
  | 'draft'
  | 'review'
  | 'active'
  | 'published'
  | 'deprecated'
  | 'archived';

/** Difficulty level for learning paths */
export type DifficultyLevel =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'expert';

/** Assessment type variants */
export type AssessmentType =
  | 'quiz'
  | 'worksheet'
  | 'project'
  | 'oral_review'
  | 'written_response'
  | 'practical_task'
  | 'experiment'
  | 'portfolio'
  | 'custom';

/** Activity type for lesson engagement */
export type ActivityType =
  | 'reading'
  | 'discussion'
  | 'practice'
  | 'exploration'
  | 'reflection'
  | 'collaboration'
  | 'custom';

/** Reference to external knowledge objects (library, encyclopedia, research, etc.) */
export interface KnowledgeReference {
  /** Repository or system identifier (e.g. 'library', 'encyclopedia', 'research') */
  source: string;
  /** Object identifier within the source system */
  objectId: string;
  /** Optional human-readable label */
  label?: string;
  /** Optional URI for deep linking */
  uri?: string;
}

/** Evidence link supporting learning outcomes */
export interface EvidenceLink {
  source: string;
  objectId: string;
  label?: string;
  uri?: string;
}

/** Shared traceability fields */
export interface TraceabilityFields {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export type Metadata = Record<string, unknown>;

/** A measurable learning objective */
export interface LearningObjective extends TraceabilityFields {
  title: string;
  description: string;
  /** Bloom's taxonomy or custom taxonomy level */
  taxonomyLevel?: string;
  /** Knowledge references that support this objective */
  knowledgeRefs: KnowledgeReference[];
  metadata?: Metadata;
}

/** An engagement activity within a lesson */
export interface Activity extends TraceabilityFields {
  title: string;
  description: string;
  type: ActivityType;
  /** Estimated duration in minutes */
  estimatedMinutes?: number;
  /** Knowledge references for activity content */
  knowledgeRefs: KnowledgeReference[];
  metadata?: Metadata;
}

/** An assessment or verification method */
export interface Assessment extends TraceabilityFields {
  title: string;
  description: string;
  type: AssessmentType;
  /** Estimated duration in minutes */
  estimatedMinutes?: number;
  /** Knowledge references for assessment content */
  knowledgeRefs: KnowledgeReference[];
  /** Whether this assessment is required for lesson completion */
  required: boolean;
  metadata?: Metadata;
}

/** A single teachable lesson unit */
export interface Lesson extends TraceabilityFields {
  title: string;
  description: string;
  status: CurriculumStatus;
  /** Learning objectives for this lesson */
  objectiveIds: string[];
  /** Prerequisite lesson IDs within the module or path */
  prerequisiteIds: string[];
  /** References to learning content (does not duplicate source knowledge) */
  knowledgeRefs: KnowledgeReference[];
  /** Activity IDs within this lesson */
  activityIds: string[];
  /** Assessment IDs for verification */
  assessmentIds: string[];
  /** Estimated duration in minutes */
  estimatedMinutes?: number;
  metadata?: Metadata;
}

/** A module grouping related lessons */
export interface Module extends TraceabilityFields {
  title: string;
  description: string;
  status: CurriculumStatus;
  /** Ordered lesson IDs */
  lessonIds: string[];
  /** Prerequisite module IDs */
  prerequisiteIds: string[];
  /** Learning objective IDs for the module */
  objectiveIds: string[];
  /** Estimated duration in minutes */
  estimatedMinutes?: number;
  metadata?: Metadata;
}

/** A sequenced learning path */
export interface LearningPath extends TraceabilityFields {
  title: string;
  description: string;
  status: CurriculumStatus;
  /** Ordered module IDs defining the sequence */
  moduleIds: string[];
  /** Prerequisite path IDs */
  prerequisiteIds: string[];
  /** Learning outcome objective IDs */
  outcomeIds: string[];
  difficulty: DifficultyLevel;
  /** Estimated total duration in minutes */
  estimatedMinutes: number;
  /** Evidence links supporting outcomes */
  evidenceLinks: EvidenceLink[];
  metadata?: Metadata;
}

/** Top-level curriculum container */
export interface Curriculum extends TraceabilityFields {
  title: string;
  description: string;
  status: CurriculumStatus;
  /** Learning path IDs */
  learningPathIds: string[];
  /** Standalone module IDs not in a path */
  moduleIds: string[];
  /** Version identifier */
  version: string;
  metadata?: Metadata;
}

/** Maps progression through curriculum elements */
export interface ProgressionMap extends TraceabilityFields {
  curriculumId: string;
  /** Ordered sequence of element references */
  sequence: ProgressionStep[];
  /** Total estimated duration in minutes */
  estimatedMinutes: number;
  metadata?: Metadata;
}

/** A single step in a progression sequence */
export interface ProgressionStep {
  /** Type of curriculum element */
  elementType: 'learning_path' | 'module' | 'lesson';
  /** ID of the element */
  elementId: string;
  /** Position in sequence (0-based) */
  position: number;
  /** Prerequisite step positions */
  prerequisitePositions: number[];
}

/** Health issue severity */
export type HealthIssueSeverity = 'error' | 'warning' | 'info';

/** A single health issue */
export interface HealthIssue {
  severity: HealthIssueSeverity;
  code: string;
  message: string;
  /** ID of affected entity */
  entityId?: string;
  /** Type of affected entity */
  entityType?: string;
}

/** Curriculum health assessment */
export interface CurriculumHealth {
  score: number;
  issues: HealthIssue[];
  /** Counts by entity type */
  counts: {
    learningPaths: number;
    modules: number;
    lessons: number;
    objectives: number;
    activities: number;
    assessments: number;
  };
}

/** Validation result */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

/** Curriculum report summary */
export interface CurriculumReport {
  curriculumId: string;
  title: string;
  status: CurriculumStatus;
  generatedAt: string;
  health: CurriculumHealth;
  validation: ValidationResult;
  summary: {
    learningPathCount: number;
    moduleCount: number;
    lessonCount: number;
    objectiveCount: number;
    activityCount: number;
    assessmentCount: number;
    totalEstimatedMinutes: number;
  };
}

/** Complete curriculum context for validation and reporting */
export interface CurriculumContext {
  curriculum: Curriculum;
  learningPaths: LearningPath[];
  modules: Module[];
  lessons: Lesson[];
  objectives: LearningObjective[];
  activities: Activity[];
  assessments: Assessment[];
  progressionMaps?: ProgressionMap[];
}

// --- Input types ---

export interface CreateCurriculumInput {
  title: string;
  description: string;
  status?: CurriculumStatus;
  version?: string;
  metadata?: Metadata;
}

export interface CreateLearningPathInput {
  title: string;
  description: string;
  status?: CurriculumStatus;
  moduleIds?: string[];
  prerequisiteIds?: string[];
  outcomeIds?: string[];
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  evidenceLinks?: EvidenceLink[];
  metadata?: Metadata;
}

export interface CreateModuleInput {
  title: string;
  description: string;
  status?: CurriculumStatus;
  lessonIds?: string[];
  prerequisiteIds?: string[];
  objectiveIds?: string[];
  estimatedMinutes?: number;
  metadata?: Metadata;
}

export interface CreateLessonInput {
  title: string;
  description: string;
  status?: CurriculumStatus;
  objectiveIds?: string[];
  prerequisiteIds?: string[];
  knowledgeRefs?: KnowledgeReference[];
  activityIds?: string[];
  assessmentIds?: string[];
  estimatedMinutes?: number;
  metadata?: Metadata;
}

export interface CreateLearningObjectiveInput {
  title: string;
  description: string;
  taxonomyLevel?: string;
  knowledgeRefs?: KnowledgeReference[];
  metadata?: Metadata;
}

export interface CreateActivityInput {
  title: string;
  description: string;
  type: ActivityType;
  estimatedMinutes?: number;
  knowledgeRefs?: KnowledgeReference[];
  metadata?: Metadata;
}

export interface CreateAssessmentInput {
  title: string;
  description: string;
  type: AssessmentType;
  estimatedMinutes?: number;
  knowledgeRefs?: KnowledgeReference[];
  required?: boolean;
  metadata?: Metadata;
}

export interface CreateProgressionMapInput {
  curriculumId: string;
  sequence: ProgressionStep[];
  estimatedMinutes: number;
  metadata?: Metadata;
}
