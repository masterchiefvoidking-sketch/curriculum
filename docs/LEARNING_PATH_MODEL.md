# Learning Path Model

## Overview

A **LearningPath** defines a sequenced progression through modules toward defined learning outcomes. It includes difficulty level, estimated time, and evidence links.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Path title |
| `description` | string | yes | Path description |
| `status` | CurriculumStatus | yes | Lifecycle status |
| `moduleIds` | string[] | yes | Ordered module sequence |
| `prerequisiteIds` | string[] | yes | Prerequisite path IDs |
| `outcomeIds` | string[] | yes | Learning outcome objective IDs |
| `difficulty` | DifficultyLevel | yes | Difficulty classification |
| `estimatedMinutes` | number | yes | Total estimated duration |
| `evidenceLinks` | EvidenceLink[] | yes | Supporting evidence references |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## Difficulty Levels

| Level | Description |
|-------|-------------|
| `beginner` | No prior knowledge assumed |
| `intermediate` | Some foundational knowledge required |
| `advanced` | Significant prior knowledge required |
| `expert` | Mastery-level content |

## Rules

1. Must have at least one module in sequence.
2. Must have at least one learning outcome (objective).
3. Estimated time must be positive.
4. All referenced modules and outcomes must exist.
5. Prerequisite paths must exist when specified.
6. Evidence links are recommended (warning when missing).

## Functions

- `createLearningPath(input)` — Create a new learning path
- `addModuleToLearningPath(path, moduleId)` — Add module to sequence
- `reorderLearningPathModules(path, moduleIds)` — Reorder module sequence
- `updateLearningPathStatus(path, status)` — Transition lifecycle status
