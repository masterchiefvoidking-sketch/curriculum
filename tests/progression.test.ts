import { describe, it, expect } from 'vitest';
import {
  createProgressionMap,
  addProgressionStep,
  buildProgressionFromLearningPath,
  createCurriculum,
  createLearningPath,
} from '../src/index.js';

describe('progression maps', () => {
  it('creates a progression map', () => {
    const map = createProgressionMap({
      curriculumId: 'curr-1',
      sequence: [
        {
          elementType: 'module',
          elementId: 'mod-1',
          position: 0,
          prerequisitePositions: [],
        },
        {
          elementType: 'module',
          elementId: 'mod-2',
          position: 1,
          prerequisitePositions: [0],
        },
      ],
      estimatedMinutes: 240,
    });

    expect(map.curriculumId).toBe('curr-1');
    expect(map.sequence).toHaveLength(2);
    expect(map.estimatedMinutes).toBe(240);
  });

  it('adds progression steps', () => {
    let map = createProgressionMap({
      curriculumId: 'curr-1',
      sequence: [],
      estimatedMinutes: 0,
    });

    map = addProgressionStep(map, {
      elementType: 'lesson',
      elementId: 'lesson-1',
      prerequisitePositions: [],
    });

    expect(map.sequence).toHaveLength(1);
    expect(map.sequence[0].position).toBe(0);
    expect(map.sequence[0].elementType).toBe('lesson');
  });

  it('builds progression from learning path', () => {
    const curriculum = createCurriculum({
      title: 'Bio',
      description: 'Biology curriculum',
    });

    const path = createLearningPath({
      title: 'Cell Biology',
      description: 'Cell biology path',
      difficulty: 'beginner',
      estimatedMinutes: 300,
      moduleIds: ['mod-1', 'mod-2'],
    });

    const map = buildProgressionFromLearningPath(
      curriculum.id,
      path.id,
      path.moduleIds,
      path.estimatedMinutes,
    );

    expect(map.curriculumId).toBe(curriculum.id);
    expect(map.sequence.length).toBeGreaterThan(0);
    expect(map.sequence[0].elementType).toBe('learning_path');
    expect(map.estimatedMinutes).toBe(300);
  });
});
