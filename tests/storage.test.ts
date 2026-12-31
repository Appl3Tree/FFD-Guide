import { describe, expect, it } from 'vitest';
import {
  MAX_NOTES_LENGTH,
  createDefaultState,
  parseBackupJson,
  sanitizeGuideState,
  serializeBackupJson,
} from '../src/lib/storage';

const ALLOWED = new Set(['wt-01-prologue-lux', 'job-memorist', 'pk-anguish-genji-masamune']);

describe('storage sanitization and JSON backup', () => {
  it('strips unknown IDs, prototype-pollution keys, and mismatched slugs/schemas safely', () => {
    const raw = JSON.parse(
      '{"schemaVersion":2,"guideSlug":"ff-dimensions","checked":{"job-memorist":true,"__proto__":true,"evil":true},"preferences":{"theme":"light","editionMode":"jp-feature-phone","guideMode":"story","spoilerSafe":false},"notes":"Test\\u0000note","updatedAt":1700000000000}',
    );
    const cleaned = sanitizeGuideState(raw, ALLOWED);
    expect(cleaned).not.toBeNull();
    expect(cleaned!.checked).toEqual({ 'job-memorist': true });
    expect(Object.prototype.hasOwnProperty.call(cleaned!.checked, '__proto__')).toBe(false);
    expect(cleaned!.preferences.editionMode).toBe('jp-feature-phone');
    expect(cleaned!.notes).toBe('Testnote');
    expect(sanitizeGuideState({ schemaVersion: 3 }, ALLOWED)).toBeNull();
    expect(sanitizeGuideState({ notes: 'missing-version' }, ALLOWED)).toBeNull();
    expect(sanitizeGuideState({ schemaVersion: 2, guideSlug: 'ffmq' }, ALLOWED)).toBeNull();
    expect(sanitizeGuideState({ schemaVersion: 2 }, ALLOWED, { requireGuideSlug: true })).toBeNull();
  });

  it('round-trips valid export/import and rejects malformed or oversized payloads', () => {
    const state = {
      ...createDefaultState(),
      checked: { 'pk-anguish-genji-masamune': true },
      notes: 'World of Anguish looted before exit tile.',
    };
    const json = serializeBackupJson(state);
    const imported = parseBackupJson(json, ALLOWED);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.state.checked['pk-anguish-genji-masamune']).toBe(true);
      expect(imported.state.notes).toBe('World of Anguish looted before exit tile.');
    }
    expect(parseBackupJson('{bad json', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('{"notes":"missing-schema"}', ALLOWED).ok).toBe(false);
    expect(parseBackupJson('x'.repeat(600_000), ALLOWED).ok).toBe(false);
  });

  it('truncates excessively long notes cleanly', () => {
    const cleaned = sanitizeGuideState(
      { schemaVersion: 2, notes: 'a'.repeat(MAX_NOTES_LENGTH + 500) },
      ALLOWED,
    );
    expect(cleaned!.notes.length).toBe(MAX_NOTES_LENGTH);
  });
});
