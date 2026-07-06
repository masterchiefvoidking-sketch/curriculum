# Curriculum Model

## Overview

A **Curriculum** is the top-level container for a structured learning program. It groups learning paths and standalone modules into a versioned, lifecycle-managed program.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier (UUID) |
| `title` | string | yes | Human-readable title |
| `description` | string | yes | Program description |
| `status` | CurriculumStatus | yes | Lifecycle status |
| `learningPathIds` | string[] | yes | References to learning paths |
| `moduleIds` | string[] | yes | References to standalone modules |
| `version` | string | yes | Semantic version (default `0.1.0`) |
| `metadata` | Metadata | no | Extensible key-value metadata |
| `createdAt` | string | yes | ISO 8601 creation timestamp |
| `updatedAt` | string | yes | ISO 8601 last update timestamp |

## Lifecycle

```
draft → review → active → published → deprecated → archived
```

| Status | Meaning |
|--------|---------|
| `draft` | Initial creation, not ready for use |
| `review` | Under review by curriculum designers |
| `active` | Approved for use in learning programs |
| `published` | Released and available to downstream systems |
| `deprecated` | Superseded by a newer version |
| `archived` | Retained for historical reference only |

## Rules

1. A curriculum must have a non-empty title and description.
2. A curriculum should contain at least one learning path or module.
3. All referenced learning paths and modules must exist in the curriculum context.
4. Curriculum references knowledge objects; it does not duplicate source content.

## Functions

- `createCurriculum(input)` — Create a new curriculum
- `addLearningPathToCurriculum(curriculum, pathId)` — Link a learning path
- `addModuleToCurriculum(curriculum, moduleId)` — Link a standalone module
- `updateCurriculumStatus(curriculum, status)` — Transition lifecycle status
