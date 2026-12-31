import { WALKTHROUGH_STOPS } from './walkthroughData';
import type { ActId, NavTabId } from '../types/guide';

export type TrackableCategory = 'walkthrough' | 'job' | 'eidolon' | 'tail' | 'mastery';

export interface TrackableItem {
  id: string;
  label: string;
  spoilerLabel?: string;
  category: TrackableCategory;
  actId?: ActId;
  missable?: boolean;
  tab: NavTabId;
  stopId: string;
}

const WALKTHROUGH_STOP_TRACKABLES: TrackableItem[] = WALKTHROUGH_STOPS.map((stop) => ({
  id: stop.id,
  label: stop.title,
  spoilerLabel: stop.spoilerTitle,
  category: 'walkthrough',
  actId: stop.actId,
  tab: 'walkthrough',
  stopId: stop.id,
}));

const WALKTHROUGH_PICKUP_TRACKABLES: TrackableItem[] = [
  {
    id: 'pk-anguish-genji-masamune',
    label: 'World of Anguish Missables (Genji Helm, Genji Armor, Moogle Coin, Masamune)',
    category: 'walkthrough',
    actId: 'ch4',
    missable: true,
    tab: 'walkthrough',
    stopId: 'wt-13-ch4-the-void-anguish',
  },
  {
    id: 'pk-excalibur-upgrade',
    label: 'Excalibur Upgrade (Galantine → Excalibur via Burtgang King Ghost)',
    category: 'walkthrough',
    actId: 'ch4',
    tab: 'walkthrough',
    stopId: 'wt-13-ch4-the-void-anguish',
  },
];

const JOB_TRACKABLES: TrackableItem[] = [
  { id: 'job-jobless', label: 'Jobless (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-jobless' },
  { id: 'job-warrior', label: 'Warrior (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-warrior' },
  { id: 'job-monk', label: 'Monk (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-monk' },
  { id: 'job-thief', label: 'Thief (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-thief' },
  { id: 'job-red-mage', label: 'Red Mage (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-red-mage' },
  { id: 'job-white-mage', label: 'White Mage (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-white-mage' },
  { id: 'job-black-mage', label: 'Black Mage (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-black-mage' },
  { id: 'job-summoner', label: 'Summoner (Shared)', category: 'job', actId: 'prologue-ch1', tab: 'jobs-fusions', stopId: 'job-summoner' },
  { id: 'job-dragoon', label: 'Dragoon (Light-Exclusive)', category: 'job', actId: 'ch2', tab: 'jobs-fusions', stopId: 'job-dragoon' },
  { id: 'job-bard', label: 'Bard (Light-Exclusive)', category: 'job', actId: 'ch2', tab: 'jobs-fusions', stopId: 'job-bard' },
  { id: 'job-memorist', label: 'Memorist (Light-Exclusive)', category: 'job', actId: 'ch3', tab: 'jobs-fusions', stopId: 'job-memorist' },
  { id: 'job-paladin', label: 'Paladin (Light-Exclusive)', category: 'job', actId: 'ch3', tab: 'jobs-fusions', stopId: 'job-paladin' },
  { id: 'job-seer', label: 'Seer (Light-Exclusive)', category: 'job', actId: 'ch4', tab: 'jobs-fusions', stopId: 'job-seer' },
  { id: 'job-ranger', label: 'Ranger (Dark-Exclusive)', category: 'job', actId: 'ch2', tab: 'jobs-fusions', stopId: 'job-ranger' },
  { id: 'job-dark-knight', label: 'Dark Knight (Dark-Exclusive)', category: 'job', actId: 'ch2', tab: 'jobs-fusions', stopId: 'job-dark-knight' },
  { id: 'job-dancer', label: 'Dancer (Dark-Exclusive)', category: 'job', actId: 'ch3', tab: 'jobs-fusions', stopId: 'job-dancer' },
  { id: 'job-ninja', label: 'Ninja (Dark-Exclusive)', category: 'job', actId: 'ch3', tab: 'jobs-fusions', stopId: 'job-ninja' },
  { id: 'job-magus', label: 'Magus (Dark-Exclusive)', category: 'job', actId: 'ch4', tab: 'jobs-fusions', stopId: 'job-magus' },
];

const EIDOLON_TRACKABLES: TrackableItem[] = [
  { id: 'eid-sylph', label: 'Sylph (Lv. 1 Eidolon)', category: 'eidolon', actId: 'prologue-ch1', tab: 'collectibles', stopId: 'eid-sylph' },
  { id: 'eid-chocobo', label: 'Chocobo (Lv. 1 Eidolon)', category: 'eidolon', actId: 'prologue-ch1', tab: 'collectibles', stopId: 'eid-chocobo' },
  { id: 'eid-ramuh', label: 'Ramuh (Lv. 2 Eidolon)', category: 'eidolon', actId: 'ch2', tab: 'collectibles', stopId: 'eid-ramuh' },
  { id: 'eid-titan', label: 'Titan (Lv. 2 Eidolon)', category: 'eidolon', actId: 'ch2', tab: 'collectibles', stopId: 'eid-titan' },
  { id: 'eid-shiva', label: 'Shiva (Lv. 3 Eidolon)', category: 'eidolon', actId: 'ch2', tab: 'collectibles', stopId: 'eid-shiva' },
  { id: 'eid-ifrit', label: 'Ifrit (Lv. 3 Eidolon)', category: 'eidolon', actId: 'ch2', tab: 'collectibles', stopId: 'eid-ifrit' },
  { id: 'eid-phoenix', label: 'Phoenix (Lv. 4 Eidolon)', category: 'eidolon', actId: 'ch3', tab: 'collectibles', stopId: 'eid-phoenix' },
  { id: 'eid-odin', label: 'Odin (Lv. 4 Eidolon)', category: 'eidolon', actId: 'ch3', tab: 'collectibles', stopId: 'eid-odin' },
  { id: 'eid-unicorn', label: 'Unicorn (Lv. 5 Eidolon)', category: 'eidolon', actId: 'ch3', tab: 'collectibles', stopId: 'eid-unicorn' },
  { id: 'eid-leviathan', label: 'Leviathan (Lv. 5 Eidolon)', category: 'eidolon', actId: 'ch3', tab: 'collectibles', stopId: 'eid-leviathan' },
  { id: 'eid-alexander', label: 'Alexander (Lv. 6 Eidolon)', category: 'eidolon', actId: 'ch4', tab: 'collectibles', stopId: 'eid-alexander' },
  { id: 'eid-diabolos', label: 'Diabolos (Lv. 6 Eidolon)', category: 'eidolon', actId: 'ch4', tab: 'collectibles', stopId: 'eid-diabolos' },
  { id: 'eid-argy', label: 'Argy (Lv. 7 Eidolon — Fabrica Flower)', category: 'eidolon', actId: 'ch4', tab: 'collectibles', stopId: 'eid-argy' },
  { id: 'eid-bahamut', label: 'Bahamut (Lv. 7 Eidolon — Mountain of the Father)', category: 'eidolon', actId: 'ch4', tab: 'collectibles', stopId: 'eid-bahamut' },
];

const TAIL_TRACKABLES: TrackableItem[] = [
  { id: 'tail-red', label: 'Red Tail → Blood Lance', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-red' },
  { id: 'tail-blue', label: 'Blue Tail → Mermaid’s Harp', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-blue' },
  { id: 'tail-yellow', label: 'Yellow Tail → Rocket Punch', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-yellow' },
  { id: 'tail-green', label: 'Green Tail → Auto Crossbow', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-green' },
  { id: 'tail-grey', label: 'Grey Tail → Valhalla (Breaks 9,999!)', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-grey' },
  { id: 'tail-silver', label: 'Silver Tail → Yoto-Muramasa', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-silver' },
  { id: 'tail-gold', label: 'Gold Tail → Ultima Blade', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-gold' },
  { id: 'tail-pink', label: 'Pink Tail → Axel Dagger', category: 'tail', actId: 'ch4', tab: 'collectibles', stopId: 'tail-pink' },
];

const MASTERY_TRACKABLES: TrackableItem[] = [
  {
    id: 'ms-01',
    label: 'Savior of Twilight — Defeat Chaos Elgo in World of Nil',
    spoilerLabel: 'Savior of Twilight — Clear the Final Dimension & Unlock Postgame',
    category: 'mastery',
    actId: 'ch4',
    tab: 'achievements',
    stopId: 'ms-01',
  },
  { id: 'ms-02', label: 'Behind the Curtain — Harmonia Developers’ Room', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-02' },
  { id: 'ms-03', label: 'Master of the 18 Jobs', category: 'mastery', actId: 'ch4', tab: 'achievements', stopId: 'ms-03' },
  { id: 'ms-04', label: 'Lord of the 14 Eidolons', category: 'mastery', actId: 'ch4', tab: 'achievements', stopId: 'ms-04' },
  { id: 'ms-05', label: 'Keeper of All 46 Memories (235 Stat Points)', category: 'mastery', actId: 'ch4', tab: 'achievements', stopId: 'ms-05' },
  { id: 'ms-06', label: 'Collector of the 8 Colored Tails', category: 'mastery', actId: 'ch4', tab: 'achievements', stopId: 'ms-06' },
  { id: 'ms-07', label: 'All 49 Fusion Abilities Learned', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-07' },
  { id: 'ms-08', label: 'Complete Vault, Forge & Void Armory', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-08' },
  { id: 'ms-09', label: '6-Slot Jobless Grandmaster (204 JP)', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-09' },
  { id: 'ms-10', label: 'Adamantoise Vanquisher (Max Lv. 6)', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-10' },
  { id: 'ms-11', label: 'Gigantuar Vanquisher (Max Lv. 6)', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-11' },
  { id: 'ms-12', label: 'Ω Weapon Vanquisher (Max Lv. 6)', category: 'mastery', actId: 'postgame', tab: 'achievements', stopId: 'ms-12' },
];

export const TRACKABLE_ITEMS: TrackableItem[] = [
  ...WALKTHROUGH_STOP_TRACKABLES,
  ...WALKTHROUGH_PICKUP_TRACKABLES,
  ...JOB_TRACKABLES,
  ...EIDOLON_TRACKABLES,
  ...TAIL_TRACKABLES,
  ...MASTERY_TRACKABLES,
];

export const TRACKABLE_MAP: Record<string, TrackableItem> = Object.fromEntries(
  TRACKABLE_ITEMS.map((item) => [item.id, item]),
);

export const ALL_TRACKABLE_IDS: Set<string> = new Set(TRACKABLE_ITEMS.map((item) => item.id));
