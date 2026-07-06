# Lesson Model

## Overview

A **Lesson** is the atomic teachable unit in the curriculum. Every lesson must have objectives, learning content references, activities, and an assessment or verification method.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Lesson title |
| `description` | string | yes | Lesson description |
| `status` | CurriculumStatus | yes | Lifecycle status |
| `objectiveIds` | string[] | yes | Learning objective IDs |
| `prerequisiteIds` | string[] | yes | Prerequisite lesson IDs |
| `knowledgeRefs` | KnowledgeReference[] | yes | External content references |
| `activityIds` | string[] | yes | Activity IDs |
| `assessmentIds` | string[] | yes | Assessment IDs |
| `estimatedMinutes` | number | no | Estimated duration |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## Knowledge References

Lessons reference external knowledge objects rather than duplicating content:

```typescript
{
  source: 'encyclopedia',  // repository identifier
  objectId: 'photosynthesis',  // object within that repo
  label: 'Photosynthesis Article',  // optional display label
  uri: 'encyclopedia://photosynthesis'  // optional deep link
}
```

Supported source repositories: `library`, `encyclopedia`, `research`, `glossary`, `citations`, `taxonomy`, `knowledge-graph`.

## Rules

1. Must have at least one learning objective.
2. Must have at least one activity.
3. Must have at least one assessment or verification method.
4. Should have learning content references (warning when missing).
5. All referenced objectives, activities, and assessments must exist.
6. Prerequisite lessons must exist when specified.

## Functions

- `createLesson(input)` — Create a new lesson
- `addObjectiveToLesson(lesson, objectiveId)` — Link an objective
- `addActivityToLesson(lesson, activityId)` — Link an activity
- `addAssessmentToLesson(lesson, assessmentId)` — Link an assessment
- `updateLessonStatus(lesson, status)` — Transition lifecycle status
