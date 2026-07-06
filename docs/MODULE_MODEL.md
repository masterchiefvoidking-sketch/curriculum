# Module Model

## Overview

A **Module** groups related lessons into a coherent unit within a learning path or curriculum. Modules can have prerequisites and module-level objectives.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Module title |
| `description` | string | yes | Module description |
| `status` | CurriculumStatus | yes | Lifecycle status |
| `lessonIds` | string[] | yes | Ordered lesson IDs |
| `prerequisiteIds` | string[] | yes | Prerequisite module IDs |
| `objectiveIds` | string[] | yes | Module-level objective IDs |
| `estimatedMinutes` | number | no | Estimated total duration |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## Rules

1. A module should contain at least one lesson.
2. All referenced lessons must exist in the curriculum context.
3. Prerequisite modules must exist when specified.
4. Module objectives should align with constituent lesson objectives.

## Functions

- `createModule(input)` — Create a new module
- `addLessonToModule(module, lessonId)` — Add lesson to module
- `reorderModuleLessons(module, lessonIds)` — Reorder lesson sequence
- `updateModuleStatus(module, status)` — Transition lifecycle status
