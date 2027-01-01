export type ThemeMode = 'dark' | 'light';
export type EditionMode = 'mobile-global' | 'jp-feature-phone';
export type GuideMode = 'completionist' | 'story';

export type ActId = 'prologue-ch1' | 'ch2' | 'ch3' | 'ch4' | 'postgame';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'jobs-fusions'
  | 'collectibles'
  | 'codex'
  | 'achievements'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeActFilter: ActId | 'all';
  showOnlyMissablesAndJobs: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  optional?: boolean;
  category: 'job' | 'eidolon' | 'gear' | 'coin' | 'boss';
}

export interface BossGuide {
  name: string;
  spoilerAlias?: string;
  hp?: string;
  weakness: string;
  threats: string;
  strategy: string[];
}

export interface StopRouteSection {
  area: string;
  details: string[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  actId: ActId;
  actLabel: string;
  partyBadge: 'Shared' | 'Warriors of Light' | 'Warriors of Darkness' | 'Merged (8 Heroes)';
  guestSlot: string;
  title: string;
  spoilerTitle?: string;
  cutoffWarning?: string;
  highlightCallout?: { label: string; text: string };
  versionDelta?: { mobileGlobal: string; jpFeaturePhone: string };
  summary: string;
  steps: string[];
  routeSections?: StopRouteSection[];
  pickups: StopPickup[];
  boss?: BossGuide;
  inlineEnemies: string[];
  storyModeEssential: boolean;
}

export interface JobEntry {
  id: string;
  name: string;
  jpName: string;
  faction: 'Shared' | 'Light-Exclusive' | 'Dark-Exclusive';
  unlockChapter: string;
  apToMaster: string;
  keyAbilities: string;
  endgameRole: string;
}

export interface FusionAbilityEntry {
  id: string;
  name: string;
  mp: number;
  faction: 'Shared' | 'Light-Exclusive' | 'Dark-Exclusive';
  pairing: string;
  minJobPath: string;
  effect: string;
  staple?: boolean;
}

export interface EidolonEntry {
  id: string;
  level: number;
  name: string;
  ability: string;
  mp: number;
  elementAndEffect: string;
  unlockLocation: string;
}

export interface MemoryRegionGroup {
  id: string;
  actLabel: string;
  countAndPoints: string;
  spots: string[];
}

export interface TailTradeEntry {
  id: string;
  tailName: string;
  rareEnemy: string;
  locations: string;
  weaponName: string;
  weaponStats: string;
}

export interface VaultGearEntry {
  id: string;
  source: 'Omega Vault' | 'Adamantite Forge' | 'Void / Nil Ultimate';
  name: string;
  costOrLimit: string;
  statsAndEffects: string;
}

export interface BossBestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: 'Story Boss' | 'Eidolon Boss' | 'Endgame Boss' | 'Postgame Superboss';
  location: string;
  hp?: string;
  weakness: string;
  keyAttacks: string;
  stealOrDrop?: string;
  tactics: string;
}

export interface ZoneEnemyHighlight {
  name: string;
  weaknessAndThreats: string;
  steal?: string;
  drops?: string;
}

export interface ZoneBestiaryEntry {
  id: string;
  stopId: string;
  actId: ActId;
  actLabel: string;
  zoneName: string;
  partyTag: 'Shared' | 'Light' | 'Dark' | 'Merged';
  oneVisitWarning?: string;
  highlights: string;
  enemies: ZoneEnemyHighlight[];
}

export interface TailMonsterDossier {
  id: string;
  tailName: string;
  rareEnemy: string;
  earlyLocation: string;
  ch4Locations: string;
  weaknessAndThreats: string;
  steal: string;
  drops: string;
  tradeReward: string;
}

export interface FangTradeEntry {
  id: string;
  itemName: string;
  costFp: string;
  effect: string;
  note?: string;
}

export interface ColiseumBossPool {
  id: string;
  bossName: string;
  attacksAndTip: string;
  steal: string;
  prizes: string;
}

export interface ColiseumGuide {
  locationAndRules: string;
  round1And2Formations: string;
  midBosses: string;
  bossPools: ColiseumBossPool[];
  repeatableAccessories: string;
  consumableBundles: string;
  dropRateNote: string;
}

export interface MasteryMilestoneEntry {
  id: string;
  name: string;
  tier: 'Story' | 'Collection' | 'Mastery' | 'Superboss';
  requirement: string;
  tip: string;
}
