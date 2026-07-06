# Progression Model

## Overview

A **ProgressionMap** defines the ordered sequence through curriculum elements. It captures prerequisites between steps and total estimated duration.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `curriculumId` | string | yes | Parent curriculum ID |
| `sequence` | ProgressionStep[] | yes | Ordered progression steps |
| `estimatedMinutes` | number | yes | Total estimated duration |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## ProgressionStep

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `elementType` | string | yes | `learning_path`, `module`, or `lesson` |
| `elementId` | string | yes | ID of the curriculum element |
| `position` | number | yes | 0-based position in sequence |
| `prerequisitePositions` | number[] | yes | Positions that must be completed first |

## Rules

1. Sequence must not be empty.
2. Progression map must reference its parent curriculum.
3. Prerequisite positions must reference earlier steps.
4. Element IDs should exist in the curriculum context.

## Functions

- `createProgressionMap(input)` — Create a new progression map
- `addProgressionStep(map, step)` — Add a step to the sequence
- `buildProgressionFromLearningPath(curriculumId, pathId, moduleIds, minutes)` — Auto-build from a learning path

## Curriculum Health

Health scoring (0–100) considers:

- **Completeness** — fraction of lessons and paths with all required elements
- **Error penalty** — 10 points per validation error
- **Warning penalty** — 3 points per validation warning

## Curriculum Report

Reports include:

- Curriculum metadata and status
- Health score and issues
- Validation results (errors and warnings)
- Entity counts and total estimated time
