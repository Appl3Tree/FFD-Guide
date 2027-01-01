import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const searchIdx = fs.readFileSync(path.join(root, 'src/data/searchIndex.ts'), 'utf8');
const allCorpus = [
  'src/data/walkthroughData.ts',
  'src/data/jobsFusionsData.ts',
  'src/data/collectiblesData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
]
  .map((rel) => fs.readFileSync(path.join(root, rel), 'utf8'))
  .join('\n');

const probes = [
  'World of Anguish',
  'Memorist',
  'Final Heaven',
  'Phantom Rush',
  'Midareyuki',
  'Mighty Wall',
  'Argy',
  'Pink Tail',
  'Valhalla',
  'Ultima Weapon',
  'Gigantuar',
  'Adamantoise',
  'Skull Eater',
  'Poison Rod',
  'Treasure Band',
  'Orochi',
  'Cactuar Island',
];

let failed = false;
for (const probe of probes) {
  if (!allCorpus.toLowerCase().includes(probe.toLowerCase())) {
    console.error(`[audit:search] FAIL: Required probe "${probe}" absent from indexed corpus.`);
    failed = true;
  }
}

if (!searchIdx.includes('loadExtendedSearchDocs') || !searchIdx.includes('searchDocs')) {
  console.error('[audit:search] FAIL: searchIndex.ts must export loadExtendedSearchDocs & searchDocs.');
  failed = true;
}

for (const lazyMod of ['jobsFusionsData', 'collectiblesData', 'achievementsData', 'encyclopediaData']) {
  if (new RegExp(`from\\s+['"]\\./${lazyMod}['"]`).test(searchIdx)) {
    console.error(`[audit:search] FAIL: searchIndex.ts eagerly imports lazy chunk ${lazyMod}.`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log(`[audit:search] PASS — all ${probes.length} search probes present & all 4 lazy chunks isolated.`);
