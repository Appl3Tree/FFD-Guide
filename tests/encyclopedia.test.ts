import { describe, expect, it } from 'vitest';
import {
  BESTIARY_ENTRIES,
  COLISEUM_GUIDE,
  FANG_POINT_RULES,
  FANG_TRADES,
  SUPERBOSS_SCALING_NOTES,
  TAIL_MONSTER_DOSSIERS,
  ZONE_BESTIARY_ENTRIES,
} from '../src/data/encyclopediaData';
import {
  CORE_SEARCH_DOCS,
  loadExtendedSearchDocs,
  mergeSearchDocs,
  searchDocs,
} from '../src/data/searchIndex';
import { WALKTHROUGH_STOPS } from '../src/data/walkthroughData';
import { resolveSpoilerString } from '../src/lib/spoilerText';

const FIRESTORE_SAFE_ID_RE = /^[a-z0-9-]+$/;
const INVENTED_ORDINARY_HP_RE = /\b[1-9]\d{2,}(?:,\d{3})?\s*HP\b/i;
const SPOILER_LEAK_PATTERNS = [
  /World of Nil/i,
  /Nil Vata/i,
  /Chaos Elgo/i,
  /Nil Protector/i,
  /\bNil\b/i,
];
const FORBIDDEN_JARGON_PATTERNS = [
  /\bAoE\b/,
  /\bDPS\b/,
  /\bRNG\b/,
  /\bQoL\b/,
  /\bHUD\b/,
  /\bROM\b/,
  /\bbyte\b/i,
  /\bbitfield\b/i,
  /\b0x[0-9a-fA-F]+\b/,
  /\bcanonical\b/i,
  /\bschema\b/i,
  /\btelemetry\b/i,
  /\bpayload\b/i,
  /\bPONR\b/,
  /\bmonolith\b/i,
  /\bhydration\b/i,
  /\bTODO\b/,
  /\bTBD\b/,
  /\bFIXME\b/,
];

function collectResolvedStringsForSpoilerCheck(): string[] {
  const out: string[] = [];

  for (const b of BESTIARY_ENTRIES) {
    // BossBestiaryEntry uses spoilerAlias to mask name when spoilerSafe is true (see CodexView)
    const safeName = b.spoilerAlias ?? resolveSpoilerString(b.name, true);
    out.push(
      safeName,
      resolveSpoilerString(b.location, true),
      resolveSpoilerString(b.hp ?? '', true),
      resolveSpoilerString(b.weakness, true),
      resolveSpoilerString(b.keyAttacks, true),
      resolveSpoilerString(b.stealOrDrop ?? '', true),
      resolveSpoilerString(b.tactics, true),
    );
  }

  for (const line of SUPERBOSS_SCALING_NOTES) {
    out.push(resolveSpoilerString(line, true));
  }

  for (const z of ZONE_BESTIARY_ENTRIES) {
    out.push(
      resolveSpoilerString(z.actLabel, true),
      resolveSpoilerString(z.zoneName, true),
      resolveSpoilerString(z.oneVisitWarning ?? '', true),
      resolveSpoilerString(z.highlights, true),
    );
    for (const e of z.enemies) {
      out.push(
        resolveSpoilerString(e.name, true),
        resolveSpoilerString(e.weaknessAndThreats, true),
        resolveSpoilerString(e.steal ?? '', true),
        resolveSpoilerString(e.drops ?? '', true),
      );
    }
  }

  for (const t of TAIL_MONSTER_DOSSIERS) {
    out.push(
      resolveSpoilerString(t.tailName, true),
      resolveSpoilerString(t.rareEnemy, true),
      resolveSpoilerString(t.earlyLocation, true),
      resolveSpoilerString(t.ch4Locations, true),
      resolveSpoilerString(t.weaknessAndThreats, true),
      resolveSpoilerString(t.steal, true),
      resolveSpoilerString(t.drops, true),
      resolveSpoilerString(t.tradeReward, true),
    );
  }

  for (const rule of FANG_POINT_RULES) {
    out.push(resolveSpoilerString(rule, true));
  }

  for (const f of FANG_TRADES) {
    out.push(
      resolveSpoilerString(f.itemName, true),
      resolveSpoilerString(f.costFp, true),
      resolveSpoilerString(f.effect, true),
      resolveSpoilerString(f.note ?? '', true),
    );
  }

  out.push(
    resolveSpoilerString(COLISEUM_GUIDE.locationAndRules, true),
    resolveSpoilerString(COLISEUM_GUIDE.round1And2Formations, true),
    resolveSpoilerString(COLISEUM_GUIDE.midBosses, true),
    resolveSpoilerString(COLISEUM_GUIDE.repeatableAccessories, true),
    resolveSpoilerString(COLISEUM_GUIDE.consumableBundles, true),
    resolveSpoilerString(COLISEUM_GUIDE.dropRateNote, true),
  );
  for (const pool of COLISEUM_GUIDE.bossPools) {
    out.push(
      resolveSpoilerString(pool.bossName, true),
      resolveSpoilerString(pool.attacksAndTip, true),
      resolveSpoilerString(pool.steal, true),
      resolveSpoilerString(pool.prizes, true),
    );
  }

  return out;
}

function collectAllRawStrings(): string[] {
  const out: string[] = [];

  for (const b of BESTIARY_ENTRIES) {
    out.push(
      b.name,
      b.spoilerAlias ?? '',
      b.location,
      b.hp ?? '',
      b.weakness,
      b.keyAttacks,
      b.stealOrDrop ?? '',
      b.tactics,
    );
  }
  out.push(...SUPERBOSS_SCALING_NOTES);

  for (const z of ZONE_BESTIARY_ENTRIES) {
    out.push(z.actLabel, z.zoneName, z.oneVisitWarning ?? '', z.highlights);
    for (const e of z.enemies) {
      out.push(e.name, e.weaknessAndThreats, e.steal ?? '', e.drops ?? '');
    }
  }

  for (const t of TAIL_MONSTER_DOSSIERS) {
    out.push(
      t.tailName,
      t.rareEnemy,
      t.earlyLocation,
      t.ch4Locations,
      t.weaknessAndThreats,
      t.steal,
      t.drops,
      t.tradeReward,
    );
  }

  out.push(...FANG_POINT_RULES);
  for (const f of FANG_TRADES) {
    out.push(f.itemName, f.costFp, f.effect, f.note ?? '');
  }

  out.push(
    COLISEUM_GUIDE.locationAndRules,
    COLISEUM_GUIDE.round1And2Formations,
    COLISEUM_GUIDE.midBosses,
    COLISEUM_GUIDE.repeatableAccessories,
    COLISEUM_GUIDE.consumableBundles,
    COLISEUM_GUIDE.dropRateNote,
  );
  for (const pool of COLISEUM_GUIDE.bossPools) {
    out.push(pool.bossName, pool.attacksAndTip, pool.steal, pool.prizes);
  }

  return out;
}

describe('encyclopediaData', () => {
  it('preserves exact counts and covers every walkthrough stop', () => {
    expect(BESTIARY_ENTRIES).toHaveLength(24);
    expect(TAIL_MONSTER_DOSSIERS).toHaveLength(8);
    expect(FANG_TRADES).toHaveLength(9);
    expect(COLISEUM_GUIDE.bossPools).toHaveLength(3);
    expect(FANG_POINT_RULES.length).toBeGreaterThanOrEqual(4);
    expect(ZONE_BESTIARY_ENTRIES.length).toBeGreaterThanOrEqual(38);
    expect(ZONE_BESTIARY_ENTRIES.length).toBeLessThanOrEqual(42);

    const validStopMap = new Map(WALKTHROUGH_STOPS.map((s) => [s.id, s.actId]));
    expect(validStopMap.size).toBe(16);

    const coveredStops = new Set<string>();
    for (const zone of ZONE_BESTIARY_ENTRIES) {
      expect(validStopMap.has(zone.stopId)).toBe(true);
      expect(zone.actId).toBe(validStopMap.get(zone.stopId));
      expect(zone.zoneName.trim().length).toBeGreaterThan(0);
      expect(zone.highlights.trim().length).toBeGreaterThan(0);
      expect(zone.enemies.length).toBeGreaterThan(0);
      for (const enemy of zone.enemies) {
        expect(enemy.name.trim().length).toBeGreaterThan(0);
        expect(enemy.weaknessAndThreats.trim().length).toBeGreaterThan(0);
      }
      coveredStops.add(zone.stopId);
    }

    for (const stop of WALKTHROUGH_STOPS) {
      expect(coveredStops.has(stop.id)).toBe(true);
    }
  });

  it('uses unique Firestore-safe IDs across every encyclopedia collection', () => {
    const allIds = [
      ...BESTIARY_ENTRIES.map((b) => b.id),
      ...ZONE_BESTIARY_ENTRIES.map((z) => z.id),
      ...TAIL_MONSTER_DOSSIERS.map((t) => t.id),
      ...FANG_TRADES.map((f) => f.id),
      ...COLISEUM_GUIDE.bossPools.map((p) => p.id),
    ];
    for (const id of allIds) {
      expect(id).toMatch(FIRESTORE_SAFE_ID_RE);
    }
    expect(new Set(allIds).size).toBe(allIds.length);

    // Preserves boss-01..boss-24 IDs and spoiler aliases
    expect(BESTIARY_ENTRIES.map((b) => b.id)).toEqual(
      Array.from({ length: 24 }, (_, idx) => `boss-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(BESTIARY_ENTRIES.find((b) => b.id === 'boss-20')?.spoilerAlias).toBe('Dark Gate Guardian');
    expect(BESTIARY_ENTRIES.find((b) => b.id === 'boss-21')?.spoilerAlias).toBe('Final Dimensional Boss');
  });

  it('records key verified steals, drops, and mechanics without invented ordinary HP totals', () => {
    const allZoneEnemies = ZONE_BESTIARY_ENTRIES.flatMap((z) => z.enemies);

    const skullEater = allZoneEnemies.find((e) => e.name.includes('Skull Eater'));
    expect(skullEater?.drops).toContain('Elven Bangle');

    const alchemist = allZoneEnemies.find((e) => e.name === 'Alchemist');
    expect(alchemist?.steal).toContain('Poison Rod');

    const bahamut = BESTIARY_ENTRIES.find((b) => b.id === 'boss-17');
    expect(bahamut?.stealOrDrop).toContain('Elixir');
    expect(bahamut?.weakness).toContain('Dragon Killer');

    const orochiPool = COLISEUM_GUIDE.bossPools.find((p) => p.bossName === 'Orochi');
    expect(orochiPool?.prizes).toContain('Colored Tails');

    const treasureBand = FANG_TRADES.find((f) => f.itemName === 'Treasure Band');
    const baubleBand = FANG_TRADES.find((f) => f.itemName === 'Bauble Band');
    expect(treasureBand?.effect.toLowerCase()).toContain('rare');
    expect(baubleBand?.effect.toLowerCase()).toContain('common');

    // Never invent multi-hundred/thousand HP totals on ordinary zone entries
    for (const zone of ZONE_BESTIARY_ENTRIES) {
      const zoneFields = [
        zone.zoneName,
        zone.oneVisitWarning ?? '',
        zone.highlights,
        ...zone.enemies.flatMap((e) => [e.name, e.weaknessAndThreats, e.steal ?? '', e.drops ?? '']),
      ];
      for (const text of zoneFields) {
        expect(text, `Unexpected HP total in ${zone.id}: ${text}`).not.toMatch(INVENTED_ORDINARY_HP_RE);
      }
    }
  });

  it('leaks zero late-game spoilers when resolved in spoiler-safe mode', () => {
    const safeStrings = collectResolvedStringsForSpoilerCheck();
    for (const text of safeStrings) {
      for (const pattern of SPOILER_LEAK_PATTERNS) {
        expect(text, `Spoiler leak (${pattern}) in: ${text}`).not.toMatch(pattern);
      }
    }
  });

  it('uses plain 13+ player voice with zero developer or gamer jargon', () => {
    const rawStrings = collectAllRawStrings();
    for (const text of rawStrings) {
      for (const pattern of FORBIDDEN_JARGON_PATTERNS) {
        expect(text, `Forbidden jargon (${pattern}) in: ${text}`).not.toMatch(pattern);
      }
    }
  });

  it('indexes zone steals, Tail/Fang trades, and Coliseum bosses in search while redacting spoilers', async () => {
    const ext = await loadExtendedSearchDocs();
    const all = mergeSearchDocs(CORE_SEARCH_DOCS, ext);

    for (const probe of ['Skull Eater', 'Poison Rod', 'Treasure Band', 'Orochi', 'Cactuar Island']) {
      const hits = searchDocs(all, probe, { spoilerSafe: true });
      expect(hits.length, `Expected search hits for "${probe}"`).toBeGreaterThan(0);
    }

    for (const secret of ['World of Nil', 'Nil Protector', 'Chaos Elgo']) {
      const safeHits = searchDocs(all, secret, { spoilerSafe: true });
      expect(safeHits.length, `Spoiler leak in searchDocs for "${secret}"`).toBe(0);
      const openHits = searchDocs(all, secret, { spoilerSafe: false });
      expect(openHits.length, `Expected open-spoiler hits for "${secret}"`).toBeGreaterThan(0);
    }
  });
});
