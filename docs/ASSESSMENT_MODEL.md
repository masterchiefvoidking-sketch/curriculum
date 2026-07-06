# Assessment Model

## Overview

An **Assessment** defines a verification method for lesson completion. Assessment types are modeled but not executed — this repository does not implement a quiz engine.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Assessment title |
| `description` | string | yes | Assessment description |
| `type` | AssessmentType | yes | Assessment classification |
| `estimatedMinutes` | number | no | Estimated duration |
| `knowledgeRefs` | KnowledgeReference[] | yes | Content references |
| `required` | boolean | yes | Whether required for completion |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## Assessment Types

| Type | Description |
|------|-------------|
| `quiz` | Multiple choice or short answer quiz |
| `worksheet` | Structured worksheet completion |
| `project` | Extended project deliverable |
| `oral_review` | Verbal demonstration of understanding |
| `written_response` | Essay or written explanation |
| `practical_task` | Hands-on demonstration |
| `experiment` | Laboratory or field experiment |
| `portfolio` | Collection of work samples |
| `custom` | User-defined assessment type |

## Rules

1. Every lesson must have at least one assessment.
2. Assessment types are structural only — no execution engine.
3. Assessments may reference knowledge objects for content or rubrics.
4. Required assessments block lesson completion in downstream systems.

## Intentionally Excluded

- Quiz question authoring
- Automated grading
- Rubric scoring engines
- Proctoring or anti-cheat
- Score persistence

## Functions

- `createAssessment(input)` — Create a new assessment
