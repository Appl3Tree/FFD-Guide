import { describe, expect, it } from 'vitest';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('spoilerText', () => {
  it('redacts [[SPOILER:alias|secret]] when spoilerSafe is true and reveals when false', () => {
    const input = 'Defeat [[SPOILER:True Final Boss|Chaos Elgo]] inside [[SPOILER:the Final Dimension|World of Nil]].';
    expect(resolveSpoilerString(input, true)).toBe('Defeat True Final Boss inside the Final Dimension.');
    expect(resolveSpoilerString(input, false)).toBe('Defeat Chaos Elgo inside World of Nil.');
    expect(parseSpoilerSegments(input).filter((s) => s.spoiler).length).toBe(2);
  });
});
