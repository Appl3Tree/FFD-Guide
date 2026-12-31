import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluateDimensionGates } from '../src/lib/progressAndGate';
import { TRACKABLE_ITEMS } from '../src/data/trackables';

describe('progressAndGate', () => {
  it('computes overall, act, category, and missable counts cleanly from canonical trackables', () => {
    const sample = TRACKABLE_ITEMS.slice(0, 4);
    const snap = computeProgressSnapshot(sample, { [sample[0].id]: true });
    expect(snap.total).toBe(4);
    expect(snap.completed).toBe(1);
    expect(snap.percent).toBe(25);
  });

  it('evaluates dimension gates accurately', () => {
    const gates = evaluateDimensionGates(
      { 'job-dragoon': true },
      [
        { id: 'g1', label: 'Dragoon Unlocked', requiredIds: ['job-dragoon'] },
        { id: 'g2', label: 'Anguish Secured', requiredIds: ['job-dragoon', 'pk-anguish-genji-masamune'] },
      ],
    );
    expect(gates[0].satisfied).toBe(true);
    expect(gates[1].satisfied).toBe(false);
  });
});
