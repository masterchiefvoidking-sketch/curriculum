import { describe, it, expect } from 'vitest';
import {
  createCurriculum,
  addLearningPathToCurriculum,
  addModuleToCurriculum,
  updateCurriculumStatus,
} from '../src/index.js';

describe('curriculum lifecycle', () => {
  it('creates a curriculum with required fields', () => {
    const curriculum = createCurriculum({
      title: 'Introduction to Biology',
      description: 'A foundational biology curriculum for beginners.',
    });

    expect(curriculum.title).toBe('Introduction to Biology');
    expect(curriculum.status).toBe('draft');
    expect(curriculum.version).toBe('0.1.0');
    expect(curriculum.learningPathIds).toEqual([]);
    expect(curriculum.moduleIds).toEqual([]);
    expect(curriculum.id).toBeTruthy();
    expect(curriculum.createdAt).toBeTruthy();
  });

  it('creates a curriculum with custom status and version', () => {
    const curriculum = createCurriculum({
      title: 'Advanced Physics',
      description: 'Graduate-level physics curriculum.',
      status: 'review',
      version: '1.0.0',
    });

    expect(curriculum.status).toBe('review');
    expect(curriculum.version).toBe('1.0.0');
  });

  it('adds learning paths to curriculum', () => {
    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test curriculum',
    });

    const updated = addLearningPathToCurriculum(curriculum, 'path-1');
    expect(updated.learningPathIds).toEqual(['path-1']);
    expect(updated.updatedAt).toBeTruthy();

    const noDupe = addLearningPathToCurriculum(updated, 'path-1');
    expect(noDupe.learningPathIds).toHaveLength(1);
  });

  it('adds modules to curriculum', () => {
    const curriculum = createCurriculum({
      title: 'Test',
      description: 'Test curriculum',
    });

    const updated = addModuleToCurriculum(curriculum, 'mod-1');
    expect(updated.moduleIds).toEqual(['mod-1']);
  });

  it('transitions curriculum status through lifecycle', () => {
    const curriculum = createCurriculum({
      title: 'Lifecycle Test',
      description: 'Testing status transitions',
    });

    const statuses = ['draft', 'review', 'active', 'published', 'deprecated', 'archived'] as const;
    let current = curriculum;

    for (const status of statuses) {
      current = updateCurriculumStatus(current, status);
      expect(current.status).toBe(status);
    }
  });
});
