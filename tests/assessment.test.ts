import { describe, it, expect } from 'vitest';
import { createAssessment } from '../src/index.js';

describe('assessments', () => {
  it('creates a quiz assessment', () => {
    const assessment = createAssessment({
      title: 'Cell Biology Quiz',
      description: 'Multiple choice quiz on cell structure.',
      type: 'quiz',
    });

    expect(assessment.type).toBe('quiz');
    expect(assessment.required).toBe(true);
  });

  it('supports all assessment types', () => {
    const types = [
      'quiz',
      'worksheet',
      'project',
      'oral_review',
      'written_response',
      'practical_task',
      'experiment',
      'portfolio',
      'custom',
    ] as const;

    for (const type of types) {
      const assessment = createAssessment({
        title: `${type} assessment`,
        description: `A ${type} assessment.`,
        type,
      });
      expect(assessment.type).toBe(type);
    }
  });

  it('creates an optional assessment', () => {
    const assessment = createAssessment({
      title: 'Bonus Project',
      description: 'Optional enrichment project.',
      type: 'project',
      required: false,
      estimatedMinutes: 120,
      knowledgeRefs: [
        { source: 'research', objectId: 'project-template' },
      ],
    });

    expect(assessment.required).toBe(false);
    expect(assessment.estimatedMinutes).toBe(120);
  });
});
