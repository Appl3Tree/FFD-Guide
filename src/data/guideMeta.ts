import type { ActId, EditionMode, NavTabId } from '../types/guide';

export const GUIDE_SLUG = 'ff-dimensions';
export const GUIDE_TITLE = 'Final Fantasy Dimensions';
export const GUIDE_SUBTITLE = 'Light & Dark 100% Grimoire — 18 Jobs, 49 F-Abilities, 14 Eidolons, 46 Memories & Gladiators’ Hall';

export const STORAGE_KEY = 'ffdGuide.state.v2';
export const THEME_STORAGE_KEY = 'ffdGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:ff-dimensions';

export const ACT_META: {
  id: ActId;
  order: number;
  label: string;
  shortLabel: string;
  scope: string;
  highlight?: string;
}[] = [
  { id: 'prologue-ch1', order: 1, label: 'Prologue & Ch. 1: Reckoning', shortLabel: 'Prologue–Ch.1', scope: 'Lux · Harmonia · World Split · Base 7 Jobs', highlight: 'WORLD SPLITS LIGHT & DARK' },
  { id: 'ch2', order: 2, label: 'Ch. 2: The Generals Approach', shortLabel: 'Chapter 2', scope: 'Dragoon · Ranger · Bard · Dark Knight', highlight: 'DRAGOON=LIGHT · RANGER=DARK' },
  { id: 'ch3', order: 3, label: 'Ch. 3: Light & Darkness', shortLabel: 'Chapter 3', scope: 'Memorist · Dancer · Paladin · Ninja', highlight: 'MEMORIST 46 MEMORIES UNLOCK' },
  { id: 'ch4', order: 4, label: 'Ch. 4: Twilight, Dusk & Void', shortLabel: 'Chapter 4', scope: 'Seer · Magus · 8-Hero Merge · Void · Finale', highlight: 'WORLD OF ANGUISH MISSABLE!' },
  { id: 'postgame', order: 5, label: 'Postgame: Dev Room & Gladiators’ Hall', shortLabel: 'Postgame', scope: 'Adamantoise · Gigantuar · Ω Weapon (Lv.1–6)', highlight: 'INFINITE JP · ULTIMA WEAPON' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    gameplayNote: string;
    audioAndSaveNote: string;
  }
> = {
  'mobile-global': {
    label: '2012 Global Mobile Release (iOS / Android)',
    shortLabel: 'iOS / Android',
    platforms: 'iOS (Free Prologue + Chapter Purchases) · Android (Complete Paid App)',
    gameplayNote:
      'Removes per-chapter Job Level caps and 2010 Challenge Dungeons (redistributing loot + 10 overworld/Void Moogle Coins); adds +2 Jobless ability slots (6 total!) when all 12 jobs are mastered; Excalibur King-ghost bug patched.',
    audioAndSaveNote:
      'Arranged Naoshi Mizuta soundtrack + vocal ending (“Sekai no Yukue”); Chiptune music toggle is an optional paid add-on; built-in cloud save; no Game Center or Google Play achievements.',
  },
  'jp-feature-phone': {
    label: '2010–2011 JP Feature-Phone (FF Legends)',
    shortLabel: 'JP 2010',
    platforms: 'i-mode / EZweb (Episodic · Service Ended Mar 2018)',
    gameplayNote:
      'Enforced chapter Job Level caps (5→8→11→14→17→19→20), included chapter-locked Challenge Dungeons (9 Moogle Coins + early Dancing Dagger), and capped Jobless at 4 ability slots.',
    audioAndSaveNote:
      'Original 16-bit-style synth soundtrack & keypad pixel interface; Light’s first 5 JP awarded at the end of Chapter 1 instead of Chapter 2 start.',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Light & Dark Hub', shortLabel: 'Hub', description: '100% progress, Split World roadmap & World of Anguish cutoff guard' },
  { id: 'walkthrough', label: 'Episodic Walkthrough', shortLabel: 'Walkthrough', description: '16 stops across Light/Dark arcs, 5th Guests, Void & Postgame' },
  { id: 'jobs-fusions', label: '18 Jobs & 49 F-Abilities', shortLabel: 'Jobs & F-Skills', description: '8 Shared, 5 Light, 5 Dark Jobs, JP economy & all 49 Fusion Abilities' },
  { id: 'collectibles', label: 'Eidolons, Memories & Gear', shortLabel: 'Collectibles', description: '14 Eidolons, 46 Memories, 8 Tails, 9 Adamantite & Ω Weapon Vault' },
  { id: 'codex', label: 'Enemies, Bosses & Coliseum', shortLabel: 'Bestiary', description: 'Area enemies, steals, rare drops, 8 Tails, 9 Fang trades, Ch. 4 Coliseum & all 24 Bosses' },
  { id: 'achievements', label: '100% Mastery Milestones', shortLabel: 'Mastery', description: '12 definitive Dimensions 100% Milestones & 2010 vs 2012 comparison' },
  { id: 'notes', label: 'Party Journal', shortLabel: 'Journal', description: 'Per-account JP/Party tracker, synced notes, backup files & Cloud Sync' },
];

export const DIMENSION_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-ch2-jobs', label: 'Ch. 2 Faction Jobs (Dragoon/Ranger/Bard/Dark Knight)', requiredIds: ['job-dragoon', 'job-ranger', 'job-bard', 'job-dark-knight'] },
  { id: 'gate-ch3-jobs', label: 'Ch. 3 Faction Jobs (Memorist/Dancer/Paladin/Ninja)', requiredIds: ['job-memorist', 'job-dancer', 'job-paladin', 'job-ninja'] },
  { id: 'gate-anguish', label: 'World of Anguish Permanent Missables Looted!', requiredIds: ['pk-anguish-genji-masamune'] },
  { id: 'gate-argy-bahamut', label: 'Argy & Bahamut Eidolons Secured', requiredIds: ['eid-argy', 'eid-bahamut'] },
  { id: 'gate-gladiators', label: 'Gladiators’ Hall Trifecta Cleared', requiredIds: ['ms-10', 'ms-11', 'ms-12'] },
];
