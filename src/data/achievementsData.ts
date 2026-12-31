import type { MasteryMilestoneEntry } from '../types/guide';

export interface PlatformComparisonRow {
  feature: string;
  jp2010: string;
  mobile2012: string;
}

export interface MasterySummary {
  nativeAchievementsCount: number;
  platformStatus: string;
  mobileNote: string;
  milestoneCount: number;
  missableCount: number;
  platformComparison: PlatformComparisonRow[];
}

export const MASTERY_SUMMARY: MasterySummary = {
  nativeAchievementsCount: 0,
  platformStatus: '0 Game Center (iOS) · 0 Google Play Games (Android) · Mobile-Exclusive',
  mobileNote:
    'Unlike Final Fantasy Dimensions II, Final Fantasy Dimensions (2012 iOS / Android) ships with ZERO Game Center achievements, ZERO Google Play Games achievements, and NO in-game Bestiary menu. These 12 Milestones and the 70-item checklist provide the definitive 100% Dimensions Mastery log.',
  milestoneCount: 12,
  missableCount: 1,
  platformComparison: [
    {
      feature: 'Release & Title',
      jp2010: 'Final Fantasy Legends: Hikari to Yami no Senshi (i-mode Sep 2010–Aug 2011 · EZweb Dec 2010–Nov 2011; closed Mar 2018).',
      mobile2012: 'Final Fantasy Dimensions (iOS Aug 31, 2012 · Android Dec 21, 2012; remains mobile-exclusive with no PC/console port).',
    },
    {
      feature: 'Distribution Model',
      jp2010: 'Monthly episodic portal (~13 standalone chapters at ¥315–¥525 each after a free Prologue).',
      mobile2012: 'iOS: Free Prologue + 4 bundled Chapter purchases (or All Chapters bundle). Android: Single upfront complete paid app.',
    },
    {
      feature: 'Chapter Job Level Caps',
      jp2010: 'Enforced per-chapter Job Level caps (5 → 8 → 11 → 14 → 17 → 19 → 20); Light received its first 5 JP at the end of Chapter 1.',
      mobile2012: 'Per-chapter Job Level caps completely removed — master any job to Job Level 20 as soon as you hold 17 JP; Light’s first 5 JP arrive at Chapter 2 start.',
    },
    {
      feature: 'Challenge Dungeons & Coins',
      jp2010: 'Chapter-locked Challenge Dungeons awarded 9 Moogle Coins (+ 6 overworld/Void = 15 finite) and early Dancing Dagger.',
      mobile2012: 'Challenge Dungeons removed; exclusive loot redistributed (Matoya holds Dancing Dagger) and 10 finite Moogle Coins placed across World of Dusk (7) & The Void (3).',
    },
    {
      feature: 'Jobless Mastery Reward',
      jp2010: 'Jobless permanently capped at 4 ability slots.',
      mobile2012: 'Mastering all 12 levelable jobs (204 JP) grants Jobless +2 bonus ability slots (6 total — enables Recollect [3] + Doublehand [2]!).',
    },
    {
      feature: 'Sprites, Audio & Saves',
      jp2010: '16-bit-style pixel art, keypad menus, Naoshi Mizuta synth soundtrack, instrumental ending theme.',
      mobile2012: 'Redrawn high-res job sprites, touch/slide-pad + auto-battle, arranged soundtrack + vocal ending (“Sekai no Yukue” by riya), optional paid Chiptune music add-on, built-in cloud saves.',
    },
    {
      feature: 'Achievements & Bug Fixes',
      jp2010: 'No achievement system and no Bestiary menu.',
      mobile2012: '0 Game Center / 0 Google Play achievements, no Bestiary menu; Oct 2012 update fixed the launch Excalibur King-ghost vanish bug.',
    },
  ],
};

export const MASTERY_MILESTONES: MasteryMilestoneEntry[] = [
  {
    id: 'ms-01',
    name: 'Savior of Twilight (Main Story Clear)',
    tier: 'Story',
    requirement:
      'Defeat [[SPOILER:the Final Boss|Chaos Elgo]] in [[SPOILER:the Final Dimension|World of Nil]] and save a Clear Game File after the credits.',
    tip: 'Bring Lv. 70+, two healers (Seer w/ Full Cure + Mega Raise & Summoner w/ Argy), Hermes’ Sandals, Mighty Wall, and Hastega; loading the Clear Save unlocks Postgame.',
  },
  {
    id: 'ms-02',
    name: 'Behind the Curtain (Developers’ Room)',
    tier: 'Story',
    requirement:
      'Visit Harmonia’s unlocked NE Developers’ Room on a Clear Save, win the dev gag battles (including the “Tester” joke job), and claim the Dirty Magazine.',
    tip: 'Warp back to World of Dusk via The Dark Gate, enter Harmonia’s NE house, and answer “Yes” repeatedly to the Black Mage / Programmer in the back-left room.',
  },
  {
    id: 'ms-03',
    name: 'Master of the 18 Jobs',
    tier: 'Collection',
    requirement:
      'Unlock all 18 Jobs across your merged 8-hero roster: 8 Shared, 5 Light-Exclusive (Dragoon, Bard, Memorist, Paladin, Seer), and 5 Dark-Exclusive (Ranger, Dark Knight, Dancer, Ninja, Magus).',
    tip: 'All 18 unlock automatically through the mandatory Ch. 1–4 Light and Dark chapter arcs — none are missable.',
  },
  {
    id: 'ms-04',
    name: 'Lord of the 14 Eidolons',
    tier: 'Collection',
    requirement:
      'Acquire all 14 Summons: Sylph, Chocobo, Ramuh, Titan, Shiva, Ifrit, Phoenix, Odin, Unicorn, Leviathan, Alexander, Diabolos, Argy, and Bahamut.',
    tip: 'Zero Eidolons are missable! Inspect the red Espilia flower in ruined Fabrica (Ch. 4 World of Dusk) then speak to Argy on the Airship, and climb Mountain of the Father after [[SPOILER:the Dark Gate Guardian|Nil Vata]].',
  },
  {
    id: 'ms-05',
    name: 'Keeper of All 46 Memories (235 Stat Points)',
    tier: 'Collection',
    requirement:
      'Collect all 25 Small (+3), 10 Lovely (+5), and 11 Valuable (+10) Memorist Memories for the full 235 Recollect stat points.',
    tip: 'Zero Memories are missable — keep a Memorist active to see blue 3-star sparkles, leave & re-enter the 6 Void/Finale Save Point rooms after their Rest scenes, and reset spent points free anytime via Argy.',
  },
  {
    id: 'ms-06',
    name: 'Collector of the 8 Colored Tails',
    tier: 'Collection',
    requirement:
      'Trade all 8 Colored Tails (Red, Blue, Yellow, Green, Grey, Silver, Gold, Pink) to the Moogle Cave Tail Collector Gnome for all 8 exclusive weapons.',
    tip: 'Farm the rare World of Dusk monsters or Ch. 4 Coliseum 3-win streaks (buy Pink Tail for 50,000 Gardenia Casino coins if preferred). Prioritize Grey Tail → 9,999-breaking Valhalla!',
  },
  {
    id: 'ms-07',
    name: 'All 49 Fusion Abilities Learned',
    tier: 'Mastery',
    requirement:
      'Learn all 13 Shared, 18 Light-Exclusive, and 18 Dark-Exclusive Fusion Abilities across your Warriors of Light and Darkness.',
    tip: 'Slot both paired skills and trigger either in fast low-level battles. Core endgame staples: White Wind, Hastega, Mighty Wall, Final Heaven, Full Cure, Mega Raise, Midareyuki, Dark Star, Phantom Rush, and 9,999-breaking Gigaflare.',
  },
  {
    id: 'ms-08',
    name: 'Complete Vault, Forge & Void Armory',
    tier: 'Mastery',
    requirement:
      'Loot the World of Anguish missables (Genji Helm, Genji Armor, Moogle Coin, Masamune), forge all 9 Adamantite armors, and claim all 9 unique Ω Weapon Vault items.',
    tip: 'Double-check World of Anguish BEFORE stepping on its exit tile! In Gladiators’ Hall, pick Ultima Weapon and Heroic Shield first from Ω Weapon’s vault and farm Adamantoise for 19 total Adamantite.',
  },
  {
    id: 'ms-09',
    name: '6-Slot Jobless Grandmaster (204 JP)',
    tier: 'Mastery',
    requirement:
      'Farm Gigantuar Moogle Coins to reach 204 JP, master all 12 levelable jobs (Job Level 20) on a hero, and unlock the 2012 mobile 6-slot Jobless bonus.',
    tip: '1 Moogle Coin = +3 JP for ALL 8 heroes at once (35 coins beyond your 99 pre-postgame JP hits 204 JP). Pair Cactuar Island (100 AP/Cactuar) + Expertise Band to reach Job Level 20 rapidly.',
  },
  {
    id: 'ms-10',
    name: 'Adamantoise Vanquisher (Max Lv. 6)',
    tier: 'Superboss',
    requirement:
      'Defeat Gladiators’ Hall Adamantoise at maximum Lv. 6 (270,000 HP; reached after 10 victories at +1 Level per 2 wins).',
    tip: 'Use a Draw Attacks tank with Heroic Shield/Ribbon, maintain Mighty Wall + Hastega, bypass massive Lv. 6 DEF with Final Heaven & Doublecast Meteor (Magic Font), and heal immediately after <50% HP Temblor.',
  },
  {
    id: 'ms-11',
    name: 'Gigantuar Vanquisher (Max Lv. 6)',
    tier: 'Superboss',
    requirement:
      'Defeat Gladiators’ Hall Gigantuar at maximum Lv. 6 (200,000 HP; reached after 15 victories at +1 Level per 3 wins).',
    tip: 'Skip Shell and run Protect + back row against Knockdown; rely strictly on 100%-accurate F-Abilities (Final Heaven, Phantom Rush, Midareyuki, Gigaflare) to bypass Lv. 6 evasion.',
  },
  {
    id: 'ms-12',
    name: 'Ω Weapon Vanquisher (Max Lv. 6)',
    tier: 'Superboss',
    requirement:
      'Defeat Gladiators’ Hall Ω Weapon at maximum Lv. 6 (360,000 HP; reached after 10 victories at +1 Level per 2 wins).',
    tip: 'Lv. 99 + Hermes’ Sandals + Ribbons/Heroic Shield; Shell through Phase 1 Ultima chains, let a Draw Attacks Dark Knight eat Phase 2 Light Pillar & Terra Break, Defend ahead of Omega Drive, and break 9,999 with Ultima Weapon + Final Heaven.',
  },
];
