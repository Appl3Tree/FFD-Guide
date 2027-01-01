import { resolveSpoilerString } from '../lib/spoilerText';
import { ACT_META, EDITION_META, GUIDE_SUBTITLE, GUIDE_TITLE } from './guideMeta';
import { WALKTHROUGH_STOPS } from './walkthroughData';
import type { ActId, EditionMode, NavTabId } from '../types/guide';

export interface SearchDoc {
  id: string;
  tab: NavTabId;
  stopId: string;
  actId?: ActId;
  category: string;
  fullTitle: string;
  safeTitle: string;
  fullSubtitle: string;
  safeSubtitle: string;
  fullSearchText: string;
  safeSearchText: string;
  editionHint?: EditionMode;
}

export interface SearchOptions {
  editionMode?: EditionMode;
  spoilerSafe?: boolean;
  limit?: number;
}

interface MakeDocInput {
  id: string;
  tab: NavTabId;
  stopId: string;
  actId?: ActId;
  category: string;
  title: string;
  safeTitleOverride?: string;
  subtitle: string;
  safeSubtitleOverride?: string;
  body?: string[];
  safeBody?: string[];
  editionHint?: EditionMode;
}

const INLINE_ENEMY_SAFE_ALIAS: Record<string, string> = {
  'Nil Vata': 'Dark Gate Guardian',
  'Chaos Elgo': 'Final Dimensional Boss',
};

function normalizeSearchText(raw: string): string {
  return raw
    .replace(/[Ωω]/g, ' omega ')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function makeDoc(input: MakeDocInput): SearchDoc {
  const fullTitle = resolveSpoilerString(input.title, false);
  const safeTitle = resolveSpoilerString(input.safeTitleOverride ?? input.title, true);
  const fullSubtitle = resolveSpoilerString(input.subtitle, false);
  const safeSubtitle = resolveSpoilerString(input.safeSubtitleOverride ?? input.subtitle, true);

  const rawBody = input.body ?? [];
  const rawSafeBody = input.safeBody ?? rawBody;

  const fullSearchText = normalizeSearchText(
    [
      fullTitle,
      fullSubtitle,
      input.category,
      ...rawBody.map((s) => resolveSpoilerString(s, false)),
    ].join(' '),
  );
  const safeSearchText = normalizeSearchText(
    [
      safeTitle,
      safeSubtitle,
      input.category,
      ...rawSafeBody.map((s) => resolveSpoilerString(s, true)),
    ].join(' '),
  );

  return {
    id: input.id,
    tab: input.tab,
    stopId: input.stopId,
    actId: input.actId,
    category: input.category,
    fullTitle,
    safeTitle,
    fullSubtitle,
    safeSubtitle,
    fullSearchText,
    safeSearchText,
    editionHint: input.editionHint,
  };
}

const HUB_DOCS: SearchDoc[] = [
  makeDoc({
    id: 'hub-overview',
    tab: 'hub',
    stopId: '',
    category: 'Hub',
    title: `${GUIDE_TITLE} — Light & Dark 100% Hub`,
    subtitle: GUIDE_SUBTITLE,
    body: [
      '100% progress tracker',
      'Split World Light and Dark roadmap',
      'World of Anguish Genji Helm Genji Armor Moogle Coin Masamune permanent missable cutoff',
      '18 Jobs 49 Fusion Abilities 14 Eidolons 46 Memories 8 Colored Tails Gladiators Hall',
    ],
  }),
  ...ACT_META.map((act) =>
    makeDoc({
      id: `hub-act-${act.id}`,
      tab: 'hub',
      stopId: '',
      actId: act.id,
      category: 'Act Overview',
      title: act.label,
      subtitle: act.scope,
      body: [act.shortLabel, act.scope, act.highlight ?? ''],
    }),
  ),
  makeDoc({
    id: 'hub-edition-mobile-global',
    tab: 'hub',
    stopId: '',
    category: 'Edition Lens',
    title: EDITION_META['mobile-global'].label,
    subtitle: EDITION_META['mobile-global'].platforms,
    body: [
      EDITION_META['mobile-global'].gameplayNote,
      EDITION_META['mobile-global'].audioAndSaveNote,
    ],
    editionHint: 'mobile-global',
  }),
  makeDoc({
    id: 'hub-edition-jp-feature-phone',
    tab: 'hub',
    stopId: '',
    category: 'Edition Lens',
    title: EDITION_META['jp-feature-phone'].label,
    subtitle: EDITION_META['jp-feature-phone'].platforms,
    body: [
      EDITION_META['jp-feature-phone'].gameplayNote,
      EDITION_META['jp-feature-phone'].audioAndSaveNote,
    ],
    editionHint: 'jp-feature-phone',
  }),
];

const WALKTHROUGH_DOCS: SearchDoc[] = WALKTHROUGH_STOPS.map((stop) => {
  const routeText = (stop.routeSections ?? []).flatMap((sec) => [sec.area, ...sec.details]);
  const extraBody = [
    stop.highlightCallout?.label ?? '',
    stop.highlightCallout?.text ?? '',
    ...routeText,
  ];
  const fullBody = [
    stop.actLabel,
    stop.partyBadge,
    stop.guestSlot,
    stop.summary,
    stop.cutoffWarning ?? '',
    stop.versionDelta?.mobileGlobal ?? '',
    stop.versionDelta?.jpFeaturePhone ?? '',
    ...stop.steps,
    ...extraBody,
    ...stop.pickups.flatMap((p) => [p.name, p.location, p.missable ? 'missable cutoff' : '']),
    ...(stop.boss
      ? [
          stop.boss.name,
          stop.boss.hp ?? '',
          stop.boss.weakness,
          stop.boss.threats,
          ...stop.boss.strategy,
        ]
      : []),
    ...stop.inlineEnemies,
  ];
  const safeBody = [
    stop.actLabel,
    stop.partyBadge,
    stop.guestSlot,
    stop.summary,
    stop.cutoffWarning ?? '',
    stop.versionDelta?.mobileGlobal ?? '',
    stop.versionDelta?.jpFeaturePhone ?? '',
    ...stop.steps,
    ...extraBody,
    ...stop.pickups.flatMap((p) => [p.name, p.location, p.missable ? 'missable cutoff' : '']),
    ...(stop.boss
      ? [
          stop.boss.spoilerAlias ?? stop.boss.name,
          stop.boss.hp ?? '',
          stop.boss.weakness,
          stop.boss.threats,
          ...stop.boss.strategy,
        ]
      : []),
    ...stop.inlineEnemies.map((enemy) => INLINE_ENEMY_SAFE_ALIAS[enemy] ?? enemy),
  ];

  return makeDoc({
    id: `doc-${stop.id}`,
    tab: 'walkthrough',
    stopId: stop.id,
    actId: stop.actId,
    category: 'Walkthrough',
    title: `Stop ${stop.order}: ${stop.title}`,
    safeTitleOverride: stop.spoilerTitle ? `Stop ${stop.order}: ${stop.spoilerTitle}` : undefined,
    subtitle: `${stop.actLabel} · ${stop.partyBadge} · Guest: ${stop.guestSlot}`,
    body: fullBody,
    safeBody,
  });
});

export const CORE_SEARCH_DOCS: SearchDoc[] = [...HUB_DOCS, ...WALKTHROUGH_DOCS];

let extendedDocsCache: Promise<SearchDoc[]> | null = null;

export function loadExtendedSearchDocs(): Promise<SearchDoc[]> {
  if (!extendedDocsCache) {
    extendedDocsCache = Promise.all([
      import('./jobsFusionsData'),
      import('./collectiblesData'),
      import('./encyclopediaData'),
      import('./achievementsData'),
    ])
      .then(([jobsMod, collMod, codexMod, achMod]) => {
        const jobsDocs: SearchDoc[] = [
          ...jobsMod.JOBS.map((job) =>
            makeDoc({
              id: `doc-${job.id}`,
              tab: 'jobs-fusions',
              stopId: job.id,
              category: `Job (${job.faction})`,
              title: `${job.name} (${job.faction})`,
              subtitle: `${job.unlockChapter} · ${job.apToMaster} · ${job.jpName}`,
              body: [
                job.name,
                job.jpName,
                job.faction,
                job.unlockChapter,
                job.apToMaster,
                job.keyAbilities,
                job.endgameRole,
              ],
            }),
          ),
          ...jobsMod.FUSION_ABILITIES.map((fa) =>
            makeDoc({
              id: `doc-${fa.id}`,
              tab: 'jobs-fusions',
              stopId: fa.id,
              category: `F-Ability (${fa.faction})`,
              title: `${fa.name} (${fa.mp} MP${fa.staple ? ' · Staple' : ''})`,
              subtitle: `${fa.pairing} · ${fa.minJobPath}`,
              body: [
                fa.name,
                fa.faction,
                `${fa.mp} mp`,
                fa.pairing,
                fa.minJobPath,
                fa.effect,
                fa.staple ? 'endgame staple f-ability fusion ability' : 'f-ability fusion ability',
              ],
            }),
          ),
          makeDoc({
            id: 'doc-jp-economy-notes',
            tab: 'jobs-fusions',
            stopId: 'jp-economy-notes',
            category: 'JP Economy & Mechanics',
            title: 'JP Economy, 6-Slot Jobless & Passive Ability Notes',
            subtitle: '69 Story JP + 30 Coin JP = 99 Pre-Postgame · 204 JP Mastery · Gigantuar Infinite Coins',
            body: jobsMod.JP_ECONOMY_NOTES,
          }),
        ];

        const collectiblesDocs: SearchDoc[] = [
          ...collMod.EIDOLONS.map((eid) =>
            makeDoc({
              id: `doc-${eid.id}`,
              tab: 'collectibles',
              stopId: eid.id,
              category: 'Eidolon Summon',
              title: `${eid.name} (Lv. ${eid.level} · ${eid.ability})`,
              subtitle: `${eid.mp} MP · ${eid.unlockLocation}`,
              body: [
                eid.name,
                eid.ability,
                `lv ${eid.level}`,
                `${eid.mp} mp`,
                eid.elementAndEffect,
                eid.unlockLocation,
              ],
            }),
          ),
          ...collMod.MEMORY_GROUPS.map((grp) =>
            makeDoc({
              id: `doc-${grp.id}`,
              tab: 'collectibles',
              stopId: grp.id,
              category: 'Memorist Memories',
              title: grp.actLabel,
              subtitle: grp.countAndPoints,
              body: [grp.actLabel, grp.countAndPoints, ...grp.spots, 'memorist memory recollect argy'],
            }),
          ),
          ...collMod.TAIL_TRADES.map((tail) =>
            makeDoc({
              id: `doc-${tail.id}`,
              tab: 'collectibles',
              stopId: tail.id,
              category: 'Colored Tail Trade',
              title: `${tail.tailName} → ${tail.weaponName}`,
              subtitle: `${tail.rareEnemy} · ${tail.weaponStats}`,
              body: [
                tail.tailName,
                tail.rareEnemy,
                tail.locations,
                tail.weaponName,
                tail.weaponStats,
                'moogle cave tail collector gnome coliseum',
              ],
            }),
          ),
          ...collMod.VAULT_AND_ULTIMATE_GEAR.map((vg) => {
            const safeSource =
              vg.source === 'Void / Nil Ultimate' ? 'Void & Finale Ultimate' : vg.source;
            return makeDoc({
              id: `doc-${vg.id}`,
              tab: 'collectibles',
              stopId: vg.id,
              category: safeSource,
              title: vg.name,
              subtitle: `${vg.source === 'Void / Nil Ultimate' ? '[[SPOILER:Void & Finale Ultimate|Void / Nil Ultimate]]' : vg.source} · ${vg.costOrLimit}`,
              body: [vg.source, vg.name, vg.costOrLimit, vg.statsAndEffects],
              safeBody: [safeSource, vg.name, vg.costOrLimit, vg.statsAndEffects],
            });
          }),
        ];

        const codexDocs: SearchDoc[] = [
          ...codexMod.BESTIARY_ENTRIES.map((boss) =>
            makeDoc({
              id: `doc-${boss.id}`,
              tab: 'codex',
              stopId: boss.id,
              category: boss.category,
              title: boss.name,
              safeTitleOverride: boss.spoilerAlias,
              subtitle: [boss.category, boss.hp, boss.location].filter(Boolean).join(' · '),
              body: [
                boss.name,
                boss.category,
                boss.location,
                boss.hp ?? '',
                boss.weakness,
                boss.stealOrDrop ?? '',
                boss.keyAttacks,
                boss.tactics,
              ],
              safeBody: [
                boss.spoilerAlias ?? boss.name,
                boss.category,
                boss.location,
                boss.hp ?? '',
                boss.weakness,
                boss.stealOrDrop ?? '',
                boss.keyAttacks,
                boss.tactics,
              ],
            }),
          ),
          ...codexMod.ZONE_BESTIARY_ENTRIES.map((zone) =>
            makeDoc({
              id: `doc-${zone.id}`,
              tab: 'codex',
              stopId: zone.id,
              actId: zone.actId,
              category: 'Area Enemies & Steals',
              title: zone.zoneName,
              subtitle: `${zone.actLabel} · ${zone.partyTag} Party`,
              body: [
                zone.zoneName,
                zone.actLabel,
                zone.partyTag,
                zone.oneVisitWarning ?? '',
                zone.highlights,
                ...zone.enemies.flatMap((e) => [
                  e.name,
                  e.weaknessAndThreats,
                  e.steal ?? '',
                  e.drops ?? '',
                ]),
              ],
            }),
          ),
          ...codexMod.TAIL_MONSTER_DOSSIERS.map((td) =>
            makeDoc({
              id: `doc-${td.id}`,
              tab: 'codex',
              stopId: td.id,
              category: 'Colored-Tail Monster',
              title: `${td.rareEnemy} (${td.tailName})`,
              subtitle: `${td.tradeReward} · Steal: ${td.steal}`,
              body: [
                td.rareEnemy,
                td.tailName,
                td.earlyLocation,
                td.ch4Locations,
                td.weaknessAndThreats,
                td.steal,
                td.drops,
                td.tradeReward,
              ],
            }),
          ),
          makeDoc({
            id: 'doc-fang-rules',
            tab: 'codex',
            stopId: 'fang-rules',
            category: 'Fang Collector Guide',
            title: 'Fang Point Rules & Top Giant Fang Farms',
            subtitle: 'Small 10 · Regular 20 · Large 30 · Giant 40 FP · Brown-Haired Moogle Cave Gnome',
            body: codexMod.FANG_POINT_RULES,
          }),
          ...codexMod.FANG_TRADES.map((fang) =>
            makeDoc({
              id: `doc-${fang.id}`,
              tab: 'codex',
              stopId: fang.id,
              category: 'Fang Trade',
              title: `${fang.itemName} (${fang.costFp})`,
              subtitle: fang.effect,
              body: [fang.itemName, fang.costFp, fang.effect, fang.note ?? '', 'moogle cave fang collector'],
            }),
          ),
          makeDoc({
            id: 'doc-coliseum-guide',
            tab: 'codex',
            stopId: 'coliseum-guide',
            category: 'Ch. 4 Coliseum',
            title: 'Chapter 4 Desert Coliseum — Rules, Formations & Prize Pools',
            subtitle: '1,000 gil · 3-win gauntlet · Orochi / Djinn / Nue prize pools · Cactuar Island',
            body: [
              codexMod.COLISEUM_GUIDE.locationAndRules,
              codexMod.COLISEUM_GUIDE.round1And2Formations,
              codexMod.COLISEUM_GUIDE.midBosses,
              codexMod.COLISEUM_GUIDE.repeatableAccessories,
              codexMod.COLISEUM_GUIDE.consumableBundles,
              codexMod.COLISEUM_GUIDE.dropRateNote,
              'cactuar island coliseum',
            ],
          }),
          ...codexMod.COLISEUM_GUIDE.bossPools.map((pool) =>
            makeDoc({
              id: `doc-${pool.id}`,
              tab: 'codex',
              stopId: pool.id,
              category: 'Coliseum Battle 3 Boss',
              title: `Coliseum Battle 3: ${pool.bossName}`,
              subtitle: `Steal: ${pool.steal}`,
              body: [pool.bossName, pool.steal, pool.attacksAndTip, pool.prizes, 'coliseum'],
            }),
          ),
          makeDoc({
            id: 'doc-superboss-scaling',
            tab: 'codex',
            stopId: 'superboss-scaling',
            category: 'Gladiators’ Hall Mechanics',
            title: 'Gladiators’ Hall Lv. 1 → Lv. 6 Scaling, Shop & Myth-Buster',
            subtitle: 'Adamantoise & Ω Weapon (+1/2 wins) · Gigantuar (+1/3 wins) · Elixir/Fuuga 50k Shop · No Shinryu/Gladiolus',
            body: codexMod.SUPERBOSS_SCALING_NOTES,
          }),
        ];

        const achievementsDocs: SearchDoc[] = [
          makeDoc({
            id: 'doc-platform-comparison',
            tab: 'achievements',
            stopId: 'platform-comparison',
            category: 'Platform & Achievements',
            title: '2010 JP Feature-Phone vs. 2012 iOS/Android & Achievement Audit',
            subtitle: achMod.MASTERY_SUMMARY.platformStatus,
            body: [
              achMod.MASTERY_SUMMARY.platformStatus,
              achMod.MASTERY_SUMMARY.mobileNote,
              ...achMod.MASTERY_SUMMARY.platformComparison.flatMap((row) => [
                row.feature,
                row.jp2010,
                row.mobile2012,
              ]),
            ],
          }),
          ...achMod.MASTERY_MILESTONES.map((ms) =>
            makeDoc({
              id: `doc-${ms.id}`,
              tab: 'achievements',
              stopId: ms.id,
              category: `${ms.tier} Milestone`,
              title: ms.name,
              subtitle: ms.requirement,
              body: [ms.name, ms.tier, ms.requirement, ms.tip],
            }),
          ),
        ];

        return [...jobsDocs, ...collectiblesDocs, ...codexDocs, ...achievementsDocs];
      })
      .catch((err: unknown) => {
        extendedDocsCache = null;
        throw err;
      });
  }
  return extendedDocsCache;
}

export function mergeSearchDocs(core: SearchDoc[], extended: SearchDoc[]): SearchDoc[] {
  if (extended.length === 0) return core;
  const seen = new Set<string>();
  const out: SearchDoc[] = [];
  for (const doc of core) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      out.push(doc);
    }
  }
  for (const doc of extended) {
    if (!seen.has(doc.id)) {
      seen.add(doc.id);
      out.push(doc);
    }
  }
  return out;
}

export function searchDocs(
  docs: SearchDoc[],
  query: string,
  options: SearchOptions = {},
): SearchDoc[] {
  const spoilerSafe = options.spoilerSafe ?? true;
  const limit = options.limit ?? 24;
  const normalized = normalizeSearchText(query);
  if (!normalized) return docs.slice(0, limit);

  const tokens = normalized.split(' ').filter(Boolean);
  if (tokens.length === 0) return docs.slice(0, limit);

  const scored: { doc: SearchDoc; score: number; index: number }[] = [];

  for (let i = 0; i < docs.length; i += 1) {
    const doc = docs[i];
    const haystack = spoilerSafe ? doc.safeSearchText : doc.fullSearchText;
    const padded = ` ${haystack}`;
    let allMatched = true;
    for (const token of tokens) {
      if (!padded.includes(` ${token}`)) {
        allMatched = false;
        break;
      }
    }
    if (!allMatched) continue;

    const titleNorm = normalizeSearchText(spoilerSafe ? doc.safeTitle : doc.fullTitle);
    const subtitleNorm = normalizeSearchText(spoilerSafe ? doc.safeSubtitle : doc.fullSubtitle);
    let score = 10;

    if (titleNorm === normalized) score += 120;
    else if (titleNorm.startsWith(normalized)) score += 80;
    else if (titleNorm.includes(normalized)) score += 50;
    else if (tokens.every((t) => titleNorm.includes(t))) score += 35;

    if (subtitleNorm.includes(normalized)) score += 20;
    if (options.editionMode && doc.editionHint === options.editionMode) score += 5;

    scored.push({ doc, score, index: i });
  }

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.index - b.index));
  return scored.slice(0, limit).map((entry) => entry.doc);
}
