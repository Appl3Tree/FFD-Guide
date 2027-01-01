import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const loadTsModule = async (rel) => {
  const source = fs.readFileSync(path.join(root, rel), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2022,
    },
  });
  const encoded = Buffer.from(outputText, 'utf8').toString('base64');
  return import(`data:text/javascript;base64,${encoded}`);
};
const files = [
  'src/data/walkthroughData.ts',
  'src/data/jobsFusionsData.ts',
  'src/data/collectiblesData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
  'src/data/trackables.ts',
];

let failed = false;
const fail = (msg) => {
  console.error(`[audit:data] FAIL: ${msg}`);
  failed = true;
};

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

for (const rel of files) {
  const txt = read(rel);
  if (/TODO|TBD|FIXME|lorem ipsum/i.test(txt)) fail(`Placeholder token found in ${rel}`);
}

const wt = read('src/data/walkthroughData.ts');
const jf = read('src/data/jobsFusionsData.ts');
const co = read('src/data/collectiblesData.ts');
const en = read('src/data/encyclopediaData.ts');
const ac = read('src/data/achievementsData.ts');

const stopCount = (wt.match(/id:\s*'wt-\d{2}-/g) || []).length;
const jobCount = (jf.match(/id:\s*'job-/g) || []).length;
const faCount = (jf.match(/id:\s*'fa-\d{2}'/g) || []).length;
const eidCount = (co.match(/id:\s*'eid-/g) || []).length;
const tailCount = (co.match(/id:\s*'tail-/g) || []).length;
const bossCount = (en.match(/id:\s*'boss-\d{2}'/g) || []).length;
const msCount = (ac.match(/id:\s*'ms-\d{2}'/g) || []).length;

if (stopCount !== 16) fail(`Expected 16 walkthrough stops, found ${stopCount}`);
if (jobCount !== 18) fail(`Expected 18 Jobs, found ${jobCount}`);
if (faCount !== 49) fail(`Expected 49 Fusion Abilities, found ${faCount}`);
if (eidCount !== 14) fail(`Expected 14 Eidolons, found ${eidCount}`);
if (tailCount !== 8) fail(`Expected 8 Colored Tails, found ${tailCount}`);
if (bossCount < 20) fail(`Expected >= 20 Boss entries, found ${bossCount}`);
if (msCount !== 12) fail(`Expected 12 Mastery Milestones, found ${msCount}`);

const [
  { WALKTHROUGH_STOPS },
  { FUSION_ABILITIES },
  {
    BESTIARY_ENTRIES,
    ZONE_BESTIARY_ENTRIES,
    TAIL_MONSTER_DOSSIERS,
    FANG_TRADES,
    COLISEUM_GUIDE,
  },
] = await Promise.all([
  loadTsModule('src/data/walkthroughData.ts'),
  loadTsModule('src/data/jobsFusionsData.ts'),
  loadTsModule('src/data/encyclopediaData.ts'),
]);

const stopsWithRoutes = WALKTHROUGH_STOPS.filter(
  (s) => Array.isArray(s.routeSections) && s.routeSections.length > 0,
);
if (stopsWithRoutes.length !== 16) {
  fail(`Expected routeSections on all 16 walkthrough stops, found ${stopsWithRoutes.length}`);
}

const memoryHits = new Map();
for (const stop of WALKTHROUGH_STOPS) {
  const stopText = (stop.routeSections ?? [])
    .flatMap((sec) => [sec.area, ...sec.details])
    .join('\n');
  for (const m of stopText.matchAll(/Memory #(\d+)/g)) {
    const n = Number(m[1]);
    memoryHits.set(n, [...(memoryHits.get(n) ?? []), stop.id]);
  }
}
const missingMemories = [];
const duplicateMemories = [];
for (let i = 1; i <= 46; i += 1) {
  const hits = memoryHits.get(i) ?? [];
  if (hits.length === 0) missingMemories.push(i);
  if (hits.length > 1) duplicateMemories.push(`#${i} (${hits.join(', ')})`);
}
if (missingMemories.length > 0) {
  fail(`Walkthrough missing inlined Memory numbers: ${missingMemories.join(', ')}`);
}
if (duplicateMemories.length > 0) {
  fail(`Walkthrough has duplicate inlined Memory numbers: ${duplicateMemories.join('; ')}`);
}

const magicBomb2 = FUSION_ABILITIES.find((fa) => fa.id === 'fa-03' && fa.name === 'Magic Bomb 2');
if (
  !magicBomb2 ||
  !/Red Mage Job Level 11\b/.test(magicBomb2.minJobPath) ||
  !/White Mage Job Level 7 \+ Black Mage Job Level 7/.test(magicBomb2.minJobPath)
) {
  fail(
    'Magic Bomb 2 minJobPath must specify Red Mage Job Level 11 (or White Mage Job Level 7 + Black Mage Job Level 7)',
  );
}

const placeholderHpRe =
  /^(?:Mid-game Boss|Ch\.\s*[234]\s*(?:Endgame\s*)?Eidolon Boss|Ch\.\s*3 Rematch|4 Mandatory Void Seal Bosses|4 Realm Bosses|2-Phase (?:Climax )?Boss|HP unverified)/i;
for (const stop of WALKTHROUGH_STOPS) {
  if (stop.boss?.hp && placeholderHpRe.test(stop.boss.hp)) {
    fail(`Placeholder boss HP label in walkthroughData.ts stop ${stop.id}: "${stop.boss.hp}"`);
  }
}
for (const boss of BESTIARY_ENTRIES) {
  if (boss.hp && placeholderHpRe.test(boss.hp)) {
    fail(`Placeholder boss HP label in encyclopediaData.ts boss ${boss.id}: "${boss.hp}"`);
  }
}

if (!Array.isArray(ZONE_BESTIARY_ENTRIES) || ZONE_BESTIARY_ENTRIES.length < 40) {
  fail(`Expected >= 40 ZONE_BESTIARY_ENTRIES, found ${ZONE_BESTIARY_ENTRIES?.length ?? 0}`);
} else {
  const coveredStops = new Set(ZONE_BESTIARY_ENTRIES.map((z) => z.stopId));
  for (const stop of WALKTHROUGH_STOPS) {
    if (!coveredStops.has(stop.id)) {
      fail(`ZONE_BESTIARY_ENTRIES missing stop coverage for ${stop.id}`);
    }
  }
}
if (!Array.isArray(TAIL_MONSTER_DOSSIERS) || TAIL_MONSTER_DOSSIERS.length !== 8) {
  fail(`Expected 8 TAIL_MONSTER_DOSSIERS, found ${TAIL_MONSTER_DOSSIERS?.length ?? 0}`);
}
if (!Array.isArray(FANG_TRADES) || FANG_TRADES.length !== 9) {
  fail(`Expected 9 FANG_TRADES, found ${FANG_TRADES?.length ?? 0}`);
}
if (!COLISEUM_GUIDE || !Array.isArray(COLISEUM_GUIDE.bossPools) || COLISEUM_GUIDE.bossPools.length !== 3) {
  fail(`Expected 3 COLISEUM_GUIDE.bossPools, found ${COLISEUM_GUIDE?.bossPools?.length ?? 0}`);
}

if (failed) process.exit(1);
console.log(
  `[audit:data] PASS — ${stopCount} stops (${stopsWithRoutes.length} detailed routes, ${memoryHits.size}/46 unique inlined Memories), ${jobCount} Jobs, ${faCount} F-Abilities, ${eidCount} Eidolons, ${tailCount} Tails, ${bossCount} Bosses, ${ZONE_BESTIARY_ENTRIES.length} Area Zones, ${TAIL_MONSTER_DOSSIERS.length} Tail Dossiers, ${FANG_TRADES.length} Fang Trades, ${COLISEUM_GUIDE.bossPools.length} Coliseum Boss Pools, ${msCount} Mastery Milestones.`,
);
