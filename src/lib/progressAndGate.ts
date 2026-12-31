import type { ActId } from '../types/guide';
import type { TrackableCategory, TrackableItem } from '../data/trackables';

export interface ProgressSnapshot {
  completed: number;
  total: number;
  percent: number;
  missablesCompleted: number;
  missablesTotal: number;
  missablesRemaining: number;
  byCategory: Record<TrackableCategory, { completed: number; total: number; percent: number }>;
  byAct: Record<ActId, { completed: number; total: number; percent: number }>;
}

const CATEGORIES: TrackableCategory[] = ['walkthrough', 'job', 'eidolon', 'tail', 'mastery'];
const ACTS: ActId[] = ['prologue-ch1', 'ch2', 'ch3', 'ch4', 'postgame'];

export function computeProgressSnapshot(
  items: TrackableItem[],
  checked: Record<string, boolean>,
): ProgressSnapshot {
  const byCategory = {} as ProgressSnapshot['byCategory'];
  for (const c of CATEGORIES) byCategory[c] = { completed: 0, total: 0, percent: 0 };

  const byAct = {} as ProgressSnapshot['byAct'];
  for (const a of ACTS) byAct[a] = { completed: 0, total: 0, percent: 0 };

  let completed = 0;
  let missablesCompleted = 0;
  let missablesTotal = 0;

  for (const item of items) {
    const done = checked[item.id] === true;
    if (done) completed += 1;
    byCategory[item.category].total += 1;
    if (done) byCategory[item.category].completed += 1;

    if (item.actId) {
      byAct[item.actId].total += 1;
      if (done) byAct[item.actId].completed += 1;
    }
    if (item.missable) {
      missablesTotal += 1;
      if (done) missablesCompleted += 1;
    }
  }

  for (const c of CATEGORIES) {
    const b = byCategory[c];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }
  for (const a of ACTS) {
    const b = byAct[a];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }

  return {
    completed,
    total: items.length,
    percent: items.length > 0 ? Math.round((completed / items.length) * 100) : 0,
    missablesCompleted,
    missablesTotal,
    missablesRemaining: Math.max(0, missablesTotal - missablesCompleted),
    byCategory,
    byAct,
  };
}

export interface DimensionGateStatus {
  id: string;
  label: string;
  satisfied: boolean;
}

export function evaluateDimensionGates(
  checked: Record<string, boolean>,
  gates: { id: string; label: string; requiredIds: string[] }[],
): DimensionGateStatus[] {
  return gates.map((g) => ({
    id: g.id,
    label: g.label,
    satisfied: g.requiredIds.every((id) => checked[id] === true),
  }));
}
