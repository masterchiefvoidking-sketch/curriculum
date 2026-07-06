import { describe, it, expect } from 'vitest';
import { createLearningObjective, createActivity } from '../src/index.js';

describe('learning objectives', () => {
  it('creates a learning objective with required fields', () => {
    const objective = createLearningObjective({
      title: 'Identify cell organelles',
      description: 'Students will be able to identify and describe major cell organelles.',
    });

    expect(objective.title).toBe('Identify cell organelles');
    expect(objective.knowledgeRefs).toEqual([]);
    expect(objective.id).toBeTruthy();
  });

  it('creates an objective with taxonomy level and knowledge refs', () => {
    const objective = createLearningObjective({
      title: 'Analyze photosynthesis',
      description: 'Students will analyze the photosynthesis process.',
      taxonomyLevel: 'analyze',
      knowledgeRefs: [
        { source: 'encyclopedia', objectId: 'photosynthesis' },
        { source: 'glossary', objectId: 'chlorophyll' },
      ],
    });

    expect(objective.taxonomyLevel).toBe('analyze');
    expect(objective.knowledgeRefs).toHaveLength(2);
  });
});

describe('activities', () => {
  it('creates an activity with required fields', () => {
    const activity = createActivity({
      title: 'Label the cell diagram',
      description: 'Students label parts of an animal cell diagram.',
      type: 'practice',
    });

    expect(activity.title).toBe('Label the cell diagram');
    expect(activity.type).toBe('practice');
    expect(activity.knowledgeRefs).toEqual([]);
  });

  it('creates an activity with knowledge references', () => {
    const activity = createActivity({
      title: 'Read chapter on mitosis',
      description: 'Read and annotate the mitosis chapter.',
      type: 'reading',
      estimatedMinutes: 30,
      knowledgeRefs: [
        { source: 'library', objectId: 'bio-textbook-ch8', label: 'Chapter 8' },
      ],
    });

    expect(activity.estimatedMinutes).toBe(30);
    expect(activity.knowledgeRefs).toHaveLength(1);
  });
});
