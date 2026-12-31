import { describe, expect, it } from 'vitest';
import { createDefaultState } from '../src/lib/storage';
import { buildSyncConflict, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('syncEngine', () => {
  it('detects conflicts with ownerUid/authSeq and merges progress cleanly', () => {
    const local = {
      ...createDefaultState(),
      checked: { 'wt-01-prologue-lux': true, 'job-memorist': true },
      notes: 'Local: Light party JP plan',
      updatedAt: 2000,
    };
    const cloud = {
      ...createDefaultState(),
      checked: { 'wt-01-prologue-lux': true, 'eid-argy': true },
      notes: 'Cloud: Argy secured',
      updatedAt: 1500,
    };

    const conflict = buildSyncConflict(local, cloud, 'uid-1', 7);
    expect(conflict.ownerUid).toBe('uid-1');
    expect(conflict.authSeq).toBe(7);
    expect(conflict.onlyLocalIds).toEqual(['job-memorist']);
    expect(conflict.onlyCloudIds).toEqual(['eid-argy']);

    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({
      'wt-01-prologue-lux': true,
      'job-memorist': true,
      'eid-argy': true,
    });
    expect(merged.notes).toContain('Local: Light party JP plan');
    expect(merged.notes).toContain('Cloud: Argy secured');
    expect(statesDiffer(local, local)).toBe(false);
    expect(statesDiffer(local, cloud)).toBe(true);
  });
});
