# Curriculum

The canonical curriculum machine for the personal digital ecosystem.

Curriculum organizes knowledge into teachable learning paths, lessons, modules, assessments, activities, and progressions. It transforms knowledge into structured learning programs without duplicating source content.

## What Curriculum Is

Curriculum is a **local-first TypeScript library** that structures learning. It provides:

| Entity | Purpose |
|--------|---------|
| **Curriculum** | Top-level container for learning programs |
| **LearningPath** | Sequenced progression through modules with outcomes |
| **Module** | Grouping of related lessons |
| **Lesson** | Single teachable unit with objectives, activities, and assessment |
| **LearningObjective** | Measurable learning goal |
| **Activity** | Engagement task within a lesson |
| **Assessment** | Verification method (quiz, project, portfolio, etc.) |
| **ProgressionMap** | Ordered sequence through curriculum elements |
| **CurriculumReport** | Health and validation summary |

Curriculum **references** knowledge objects from other repositories. It does not store or duplicate encyclopedia articles, library texts, or research notes.

## What Curriculum Is Not

- **Not an LMS** — no enrollment, grading workflows, or student management
- **Not a school app** — no classroom UI or attendance tracking
- **Not a quiz engine** — assessment types are modeled but not executed
- **Not a video platform** — no media hosting or playback
- **Not an encyclopedia** — no article authoring or evidence chains
- **Not a research notebook** — no hypothesis tracking or experiment logs
- **Not a publishing system** — no release pipelines or distribution

## Relationship to Other Repositories

### Consumes

| Repository | Usage |
|------------|-------|
| identity | Author and contributor references |
| contracts | Schema validation for cross-repo integration |
| knowledge | Domain definitions and boundaries |
| library | Textbook and resource references |
| encyclopedia | Article references for learning content |
| research | Study and evidence references |
| citations | Source attribution for learning materials |
| taxonomy | Classification of subjects and topics |
| glossary | Term definitions referenced in objectives |
| knowledge-graph | Relationship context for prerequisites |
| publishing | Release metadata for published curricula |

### Produces

- `Curriculum` — structured learning program
- `LearningPath` — sequenced module progression
- `Module` — lesson groupings
- `Lesson` — teachable units
- `Activity` — engagement tasks
- `Assessment` — verification methods
- `LearningObjective` — measurable goals
- `ProgressionMap` — ordered learning sequence
- `CurriculumReport` — health and validation summary

### Future Integrations

| Repository | Planned Usage |
|------------|---------------|
| workbench | Curriculum authoring interface |
| learning-workbench | Learner-facing progression UI |
| media / video / audio / image | Embedded content references |
| games | Gamified activity references |
| publishing | Curriculum release and distribution |

## How Curriculum Differs

| System | Curriculum | Key Difference |
|--------|-----------|----------------|
| Encyclopedia | Structures articles with evidence | Curriculum sequences lessons with objectives and assessments |
| Research | Tracks questions and findings | Curriculum transforms findings into teachable progressions |
| Library | Catalogs resources | Curriculum references library items as learning content |
| Publishing | Releases content artifacts | Curriculum validates and reports on learning program health |
| LMS | Manages learners and grades | Curriculum defines structure only — no learner state |

## Curriculum Rules

Every **lesson** must have:
- At least one learning objective
- Prerequisites (optional but validated when present)
- Learning content references (knowledge refs to external sources)
- At least one activity
- At least one assessment or verification method

Every **learning path** must have:
- A sequence of modules
- Prerequisites (optional but validated when present)
- Learning outcomes (objectives)
- A difficulty level
- Estimated time
- Evidence links (recommended, warned when missing)

## Example Usage

```typescript
import {
  createCurriculum,
  createLearningPath,
  createModule,
  createLesson,
  createLearningObjective,
  createActivity,
  createAssessment,
  validateCurriculum,
  generateCurriculumReport,
  calculateCurriculumHealth,
} from 'curriculum';

// Create learning components
const objective = createLearningObjective({
  title: 'Identify cell organelles',
  description: 'Students can identify and describe major cell organelles.',
  taxonomyLevel: 'understand',
  knowledgeRefs: [
    { source: 'encyclopedia', objectId: 'cell-structure' },
    { source: 'glossary', objectId: 'organelle' },
  ],
});

const activity = createActivity({
  title: 'Label the cell diagram',
  description: 'Students label parts of an animal cell.',
  type: 'practice',
  knowledgeRefs: [
    { source: 'library', objectId: 'bio-textbook-ch3' },
  ],
});

const assessment = createAssessment({
  title: 'Cell structure quiz',
  description: 'Multiple choice quiz on cell organelles.',
  type: 'quiz',
});

const lesson = createLesson({
  title: 'Introduction to Cells',
  description: 'First lesson covering cell basics.',
  objectiveIds: [objective.id],
  knowledgeRefs: [
    { source: 'encyclopedia', objectId: 'cell', label: 'Cell Article' },
  ],
  activityIds: [activity.id],
  assessmentIds: [assessment.id],
  estimatedMinutes: 45,
});

const mod = createModule({
  title: 'Cell Biology',
  description: 'Module covering cell structure and function.',
  lessonIds: [lesson.id],
  objectiveIds: [objective.id],
  estimatedMinutes: 45,
});

const path = createLearningPath({
  title: 'Biology Foundations',
  description: 'Foundational biology learning path.',
  difficulty: 'beginner',
  estimatedMinutes: 45,
  moduleIds: [mod.id],
  outcomeIds: [objective.id],
  evidenceLinks: [
    { source: 'research', objectId: 'cell-biology-meta-analysis' },
  ],
});

let curriculum = createCurriculum({
  title: 'Introduction to Biology',
  description: 'A beginner biology curriculum.',
});
curriculum.learningPathIds = [path.id];

// Validate and report
const context = {
  curriculum,
  learningPaths: [path],
  modules: [mod],
  lessons: [lesson],
  objectives: [objective],
  activities: [activity],
  assessments: [assessment],
};

const validation = validateCurriculum(context);
console.log(validation.valid); // true

const health = calculateCurriculumHealth(context);
console.log(health.score); // 0-100

const report = generateCurriculumReport(context);
console.log(report.summary);
```

## Current Limitations

- **No persistence** — all state is in-memory; no database or file storage
- **No external ID validation** — knowledge references are not verified against sibling repos
- **No quiz engine** — assessment types are modeled but not executed
- **No learner progress** — no tracking of individual learner state or completion
- **No UI** — library only; no authoring or learner interface
- **No server** — local-first library with no API layer
- **No cross-repo integration** — references are structural only, not resolved at runtime

## Development

```bash
npm install
npm test
npm run build
npm run typecheck
npm run lint
npm audit
```

## License

MIT
