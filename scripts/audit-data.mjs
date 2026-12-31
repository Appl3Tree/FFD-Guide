import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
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

if (failed) process.exit(1);
console.log(
  `[audit:data] PASS — ${stopCount} stops, ${jobCount} Jobs, ${faCount} F-Abilities, ${eidCount} Eidolons, ${tailCount} Tails, ${bossCount} Bosses, ${msCount} Mastery Milestones.`,
);
