import { describe, it, expect } from 'vitest';
import {
  createModule,
  addLessonToModule,
  reorderModuleLessons,
  updateModuleStatus,
} from '../src/index.js';

describe('module creation', () => {
  it('creates a module with required fields', () => {
    const mod = createModule({
      title: 'Cell Structure',
      description: 'Understanding the components of a cell.',
    });

    expect(mod.title).toBe('Cell Structure');
    expect(mod.status).toBe('draft');
    expect(mod.lessonIds).toEqual([]);
    expect(mod.prerequisiteIds).toEqual([]);
    expect(mod.objectiveIds).toEqual([]);
  });

  it('creates a module with lessons and prerequisites', () => {
    const mod = createModule({
      title: 'DNA and RNA',
      description: 'Nucleic acid structure and function.',
      lessonIds: ['lesson-1', 'lesson-2'],
      prerequisiteIds: ['mod-cell-structure'],
      objectiveIds: ['obj-dna', 'obj-rna'],
      estimatedMinutes: 180,
    });

    expect(mod.lessonIds).toHaveLength(2);
    expect(mod.prerequisiteIds).toHaveLength(1);
    expect(mod.objectiveIds).toHaveLength(2);
    expect(mod.estimatedMinutes).toBe(180);
  });

  it('adds lessons to module', () => {
    let mod = createModule({
      title: 'Photosynthesis',
      description: 'How plants convert light to energy.',
    });

    mod = addLessonToModule(mod, 'lesson-intro');
    mod = addLessonToModule(mod, 'lesson-light');
    mod = addLessonToModule(mod, 'lesson-calvin');

    expect(mod.lessonIds).toEqual(['lesson-intro', 'lesson-light', 'lesson-calvin']);
  });

  it('reorders lessons in module', () => {
    const mod = createModule({
      title: 'Reorder Module',
      description: 'Test reorder',
      lessonIds: ['l1', 'l2', 'l3'],
    });

    const reordered = reorderModuleLessons(mod, ['l3', 'l1', 'l2']);
    expect(reordered.lessonIds).toEqual(['l3', 'l1', 'l2']);
  });

  it('updates module status', () => {
    const mod = createModule({
      title: 'Active Module',
      description: 'Test active status',
      status: 'active',
    });

    expect(mod.status).toBe('active');
    const archived = updateModuleStatus(mod, 'archived');
    expect(archived.status).toBe('archived');
  });
});
