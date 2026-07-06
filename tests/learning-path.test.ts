import { describe, it, expect } from 'vitest';
import {
  createLearningPath,
  addModuleToLearningPath,
  reorderLearningPathModules,
  updateLearningPathStatus,
} from '../src/index.js';

describe('learning path sequencing', () => {
  it('creates a learning path with required fields', () => {
    const path = createLearningPath({
      title: 'Cell Biology Fundamentals',
      description: 'Learn the basics of cell structure and function.',
      difficulty: 'beginner',
      estimatedMinutes: 480,
    });

    expect(path.title).toBe('Cell Biology Fundamentals');
    expect(path.difficulty).toBe('beginner');
    expect(path.estimatedMinutes).toBe(480);
    expect(path.status).toBe('draft');
    expect(path.moduleIds).toEqual([]);
    expect(path.outcomeIds).toEqual([]);
    expect(path.evidenceLinks).toEqual([]);
  });

  it('creates a learning path with modules and outcomes', () => {
    const path = createLearningPath({
      title: 'Genetics Path',
      description: 'Study of heredity and variation.',
      difficulty: 'intermediate',
      estimatedMinutes: 600,
      moduleIds: ['mod-1', 'mod-2', 'mod-3'],
      outcomeIds: ['obj-1', 'obj-2'],
      evidenceLinks: [
        { source: 'research', objectId: 'study-1', label: 'Mendel Study' },
      ],
    });

    expect(path.moduleIds).toHaveLength(3);
    expect(path.outcomeIds).toHaveLength(2);
    expect(path.evidenceLinks).toHaveLength(1);
  });

  it('adds modules to learning path in sequence', () => {
    let path = createLearningPath({
      title: 'Sequenced Path',
      description: 'Test sequencing',
      difficulty: 'beginner',
      estimatedMinutes: 120,
    });

    path = addModuleToLearningPath(path, 'mod-a');
    path = addModuleToLearningPath(path, 'mod-b');
    path = addModuleToLearningPath(path, 'mod-c');

    expect(path.moduleIds).toEqual(['mod-a', 'mod-b', 'mod-c']);
  });

  it('reorders modules in learning path', () => {
    const path = createLearningPath({
      title: 'Reorder Test',
      description: 'Test reordering',
      difficulty: 'advanced',
      estimatedMinutes: 300,
      moduleIds: ['mod-1', 'mod-2', 'mod-3'],
    });

    const reordered = reorderLearningPathModules(path, ['mod-3', 'mod-1', 'mod-2']);
    expect(reordered.moduleIds).toEqual(['mod-3', 'mod-1', 'mod-2']);
  });

  it('updates learning path status', () => {
    const path = createLearningPath({
      title: 'Status Test',
      description: 'Test status',
      difficulty: 'expert',
      estimatedMinutes: 900,
    });

    const published = updateLearningPathStatus(path, 'published');
    expect(published.status).toBe('published');
  });
});
