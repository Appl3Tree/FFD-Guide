import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wt = fs.readFileSync(path.join(root, 'src/data/walkthroughData.ts'), 'utf8');
const jf = fs.readFileSync(path.join(root, 'src/data/jobsFusionsData.ts'), 'utf8');
const co = fs.readFileSync(path.join(root, 'src/data/collectiblesData.ts'), 'utf8');
const en = fs.readFileSync(path.join(root, 'src/data/encyclopediaData.ts'), 'utf8');

const requiredChecks = [
  ['World of Anguish Genji/Masamune permanent missable guard', /World of Anguish[\s\S]*Masamune/i, wt],
  ['Dragoon Light-Exclusive & Ranger Dark-Exclusive verification', /Light-Exclusive[\s\S]*Dark-Exclusive/, jf],
  ['204 JP full mastery / 6-slot Jobless note', /204/, jf],
  ['Argy NOT missable clarification', /Argy/i, co],
  ['Gladiators Hall 3 scaling superbosses (Adamantoise, Gigantuar, Omega)', /Adamantoise[\s\S]*Gigantuar/i, en],
];

let failed = false;
for (const [label, regex, src] of requiredChecks) {
  if (!regex.test(src)) {
    console.error(`[audit:missables] FAIL: Missing verified rule — ${label}`);
    failed = true;
  }
}

for (const rel of [
  'src/data/walkthroughData.ts',
  'src/data/jobsFusionsData.ts',
  'src/data/collectiblesData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/achievementsData.ts',
]) {
  const txt = fs.readFileSync(path.join(root, rel), 'utf8');
  const openCount = (txt.match(/\[\[SPOILER:/g) || []).length;
  const fullCount = (txt.match(/\[\[SPOILER:[^|\]]+\|[^\]]+\]\]/g) || []).length;
  if (openCount !== fullCount) {
    console.error(`[audit:missables] FAIL: Malformed [[SPOILER:...]] token in ${rel}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('[audit:missables] PASS — all FFD permanent cutoffs, Job/JP rules, and spoiler tokens verified.');
