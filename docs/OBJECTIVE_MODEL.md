# Objective Model

## Overview

A **LearningObjective** defines a measurable learning goal. Objectives are linked to lessons, modules, and learning path outcomes. They reference knowledge sources that support the goal.

## Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Objective title |
| `description` | string | yes | Detailed objective description |
| `taxonomyLevel` | string | no | Bloom's or custom taxonomy level |
| `knowledgeRefs` | KnowledgeReference[] | yes | Supporting knowledge references |
| `metadata` | Metadata | no | Extensible metadata |
| `createdAt` | string | yes | Creation timestamp |
| `updatedAt` | string | yes | Last update timestamp |

## Taxonomy Levels

Common Bloom's taxonomy levels (optional):

- `remember` — Recall facts and basic concepts
- `understand` — Explain ideas and concepts
- `apply` — Use information in new situations
- `analyze` — Draw connections among ideas
- `evaluate` — Justify a decision or course of action
- `create` — Produce new or original work

## Activity Model

An **Activity** is an engagement task within a lesson.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | yes | Unique identifier |
| `title` | string | yes | Activity title |
| `description` | string | yes | Activity description |
| `type` | ActivityType | yes | Activity classification |
| `estimatedMinutes` | number | no | Estimated duration |
| `knowledgeRefs` | KnowledgeReference[] | yes | Content references |
| `metadata` | Metadata | no | Extensible metadata |

### Activity Types

| Type | Description |
|------|-------------|
| `reading` | Read and annotate source material |
| `discussion` | Group or guided discussion |
| `practice` | Hands-on practice exercise |
| `exploration` | Open-ended investigation |
| `reflection` | Written or oral reflection |
| `collaboration` | Group work activity |
| `custom` | User-defined activity type |

## Functions

- `createLearningObjective(input)` — Create a new objective
- `createActivity(input)` — Create a new activity
