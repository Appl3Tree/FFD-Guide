import { useEffect, useMemo, useState } from 'react';
import {
  BESTIARY_ENTRIES,
  COLISEUM_GUIDE,
  FANG_POINT_RULES,
  FANG_TRADES,
  SUPERBOSS_SCALING_NOTES,
  TAIL_MONSTER_DOSSIERS,
  ZONE_BESTIARY_ENTRIES,
} from '../../data/encyclopediaData';
import { ACT_META } from '../../data/guideMeta';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { ActId } from '../../types/guide';
import { GladiatorsHallSuperbossSchematic } from '../svg/GladiatorsHallSuperbossSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexSubTab = 'bosses' | 'zones' | 'tails-fangs' | 'coliseum';
type BossCatFilter = 'All' | 'Story Boss' | 'Eidolon Boss' | 'Endgame Boss' | 'Postgame Superboss';

const PARTY_TAG_BADGE: Record<'Shared' | 'Light' | 'Dark' | 'Merged', string> = {
  Shared: 'ffd-badge-aether',
  Light: 'ffd-badge-light',
  Dark: 'ffd-badge-dark',
  Merged: 'ffd-badge-aether',
};

export function CodexView({
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [subTab, setSubTab] = useState<CodexSubTab>('bosses');
  const [catFilter, setCatFilter] = useState<BossCatFilter>('All');
  const [zoneActFilter, setZoneActFilter] = useState<ActId | 'all'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (id.startsWith('zone-')) {
      setSubTab('zones');
      setZoneActFilter('all');
    } else if (id.startsWith('td-') || id.startsWith('fang-') || id === 'fang-rules') {
      setSubTab('tails-fangs');
    } else if (id.startsWith('col-') || id === 'coliseum-guide') {
      setSubTab('coliseum');
    } else {
      setSubTab('bosses');
      setCatFilter('All');
    }
    setQuery('');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({
          behavior: 'smooth',
          block: id === 'coliseum-guide' ? 'start' : 'center',
        });
      }
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const q = query.trim().toLowerCase();

  const filteredBosses = useMemo(
    () =>
      BESTIARY_ENTRIES.filter((b) => {
        if (catFilter !== 'All' && b.category !== catFilter) return false;
        if (!q) return true;
        const visibleName = spoilerSafe && b.spoilerAlias ? b.spoilerAlias : b.name;
        const searchable = resolveSpoilerString(
          `${visibleName} ${b.location} ${b.weakness} ${b.keyAttacks} ${b.stealOrDrop ?? ''} ${b.tactics}`,
          spoilerSafe,
        ).toLowerCase();
        return searchable.includes(q);
      }),
    [catFilter, q, spoilerSafe],
  );

  const filteredZones = useMemo(
    () =>
      ZONE_BESTIARY_ENTRIES.filter((z) => {
        if (zoneActFilter !== 'all' && z.actId !== zoneActFilter) return false;
        if (!q) return true;
        const enemyBlob = z.enemies
          .map((e) => `${e.name} ${e.weaknessAndThreats} ${e.steal ?? ''} ${e.drops ?? ''}`)
          .join(' ');
        const searchable = resolveSpoilerString(
          `${z.zoneName} ${z.actLabel} ${z.partyTag} ${z.oneVisitWarning ?? ''} ${z.highlights} ${enemyBlob}`,
          spoilerSafe,
        ).toLowerCase();
        return searchable.includes(q);
      }),
    [zoneActFilter, q, spoilerSafe],
  );

  const filteredTails = useMemo(
    () =>
      TAIL_MONSTER_DOSSIERS.filter((t) => {
        if (!q) return true;
        const searchable = resolveSpoilerString(
          `${t.tailName} ${t.rareEnemy} ${t.earlyLocation} ${t.ch4Locations} ${t.weaknessAndThreats} ${t.steal} ${t.drops} ${t.tradeReward}`,
          spoilerSafe,
        ).toLowerCase();
        return searchable.includes(q);
      }),
    [q, spoilerSafe],
  );

  const filteredFangs = useMemo(
    () =>
      FANG_TRADES.filter((f) => {
        if (!q) return true;
        const searchable = `${f.itemName} ${f.costFp} ${f.effect} ${f.note ?? ''}`.toLowerCase();
        return searchable.includes(q);
      }),
    [q],
  );

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
          Bosses · Area Enemies, Steals &amp; Drops · 8 Tails &amp; 9 Fang Trades · Ch. 4 Coliseum
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Enemies, Steals, Bosses &amp; Coliseum
        </h1>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Bestiary sections">
          {(
            [
              ['bosses', `Bosses (${BESTIARY_ENTRIES.length})`],
              ['zones', `Area Enemies & Steals (${ZONE_BESTIARY_ENTRIES.length})`],
              ['tails-fangs', `Tails & Fangs (${TAIL_MONSTER_DOSSIERS.length + FANG_TRADES.length})`],
              ['coliseum', 'Ch. 4 Coliseum'],
            ] as [CodexSubTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={subTab === id}
              onClick={() => {
                setSubTab(id);
                setQuery('');
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                subTab === id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {subTab === 'bosses' && (
          <>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(['All', 'Story Boss', 'Eidolon Boss', 'Endgame Boss', 'Postgame Superboss'] as BossCatFilter[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={catFilter === c}
                  onClick={() => setCatFilter(c)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                    catFilter === c
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter bosses by name, chapter, steal, weakness, or counter…"
              aria-label="Filter boss guides"
              className="ffd-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
            />
          </>
        )}

        {subTab === 'zones' && (
          <>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={zoneActFilter === 'all'}
                onClick={() => setZoneActFilter('all')}
                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                  zoneActFilter === 'all'
                    ? 'tab-pill-active'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                All Acts ({ZONE_BESTIARY_ENTRIES.length})
              </button>
              {ACT_META.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  aria-pressed={zoneActFilter === act.id}
                  onClick={() => setZoneActFilter(act.id)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                    zoneActFilter === act.id
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {act.shortLabel}
                </button>
              ))}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter areas or enemies by name, steal (e.g. Poison Rod), rare drop (e.g. Elven Bangle), or weakness…"
              aria-label="Filter area enemies, steals, and drops"
              className="ffd-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
            />
          </>
        )}

        {subTab === 'tails-fangs' && (
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Tail monsters, Fang Bands, or weapons (e.g. Valhalla, Treasure Band, Flan Princess)…"
            aria-label="Filter Tails and Fang trades"
            className="ffd-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
          />
        )}
      </div>

      {subTab === 'bosses' && (
        <>
          <GladiatorsHallSuperbossSchematic />

          {filteredBosses.length === 0 ? (
            <div className="ffd-card rounded-2xl p-5 text-xs text-[var(--ink-muted)]">
              No bosses matched that filter. Clear the search box or switch categories to view all {BESTIARY_ENTRIES.length} bosses.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {filteredBosses.map((b) => {
              const safeName =
                spoilerSafe && b.spoilerAlias
                  ? `[[SPOILER:${b.spoilerAlias}|${b.name}]]`
                  : b.name;
              return (
                <article key={b.id} id={b.id} className="ffd-card rounded-2xl p-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                    </h2>
                    {b.hp && (
                      <span className="ffd-badge-danger rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                        <SpoilerText text={b.hp} spoilerSafe={spoilerSafe} />
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-light)]">
                    {b.category} · <SpoilerText text={b.location} spoilerSafe={spoilerSafe} /> · Weak: {b.weakness}
                  </p>
                  {b.stealOrDrop && (
                    <p className="mt-1.5 text-[var(--ink-secondary)]">
                      <strong className="text-[var(--accent-aether)]">Steal / Drop:</strong>{' '}
                      <SpoilerText text={b.stealOrDrop} spoilerSafe={spoilerSafe} />
                    </p>
                  )}
                  <p className="mt-1.5 text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                    <SpoilerText text={b.keyAttacks} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="mt-1 text-[var(--ink-primary)]">
                    <SpoilerText text={b.tactics} spoilerSafe={spoilerSafe} />
                  </p>
                </article>
              );
            })}
            </div>
          )}

          <section id="superboss-scaling" className="ffd-callout-danger rounded-2xl p-4 text-xs">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Gladiators’ Hall Lv. 1 → Lv. 6 Scaling &amp; Postgame Rules
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
              {SUPERBOSS_SCALING_NOTES.map((line, i) => (
                <li key={i}>
                  <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {subTab === 'zones' && (
        <div className="space-y-3">
          {filteredZones.length === 0 ? (
            <div className="ffd-card rounded-2xl p-5 text-xs text-[var(--ink-muted)]">
              No areas or enemies matched that filter. Clear the search box or switch Acts to view all {ZONE_BESTIARY_ENTRIES.length} zones.
            </div>
          ) : (
            filteredZones.map((zone) => (
              <article key={zone.id} id={zone.id} className="ffd-card rounded-2xl p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-muted)]">
                      <SpoilerText text={zone.actLabel} spoilerSafe={spoilerSafe} />
                    </p>
                    <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      <SpoilerText text={zone.zoneName} spoilerSafe={spoilerSafe} />
                    </h2>
                  </div>
                  <span className={`${PARTY_TAG_BADGE[zone.partyTag]} rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold`}>
                    {zone.partyTag} Party
                  </span>
                </div>

                {zone.oneVisitWarning && (
                  <div className="ffd-callout-danger mt-2.5 rounded-xl px-3 py-2 text-xs text-[var(--ink-primary)]">
                    <strong className="text-[var(--accent-danger)]">Cutoff Notice:</strong>{' '}
                    <SpoilerText text={zone.oneVisitWarning} spoilerSafe={spoilerSafe} />
                  </div>
                )}

                <p className="mt-2 text-[var(--ink-secondary)]">
                  <SpoilerText text={zone.highlights} spoilerSafe={spoilerSafe} />
                </p>

                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {zone.enemies.map((enemy) => (
                    <div
                      key={`${zone.id}-${enemy.name}`}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
                    >
                      <p className="font-semibold text-[var(--ink-primary)]">
                        <SpoilerText text={enemy.name} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">
                        <SpoilerText text={enemy.weaknessAndThreats} spoilerSafe={spoilerSafe} />
                      </p>
                      {(enemy.steal || enemy.drops) && (
                        <div className="mt-1.5 space-y-0.5 border-t border-[var(--border-subtle)] pt-1.5 text-[11px]">
                          {enemy.steal && (
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--accent-aether)]">Steal:</strong>{' '}
                              <SpoilerText text={enemy.steal} spoilerSafe={spoilerSafe} />
                            </p>
                          )}
                          {enemy.drops && (
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--accent-light)]">Drops:</strong>{' '}
                              <SpoilerText text={enemy.drops} spoilerSafe={spoilerSafe} />
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))
          )}
        </div>
      )}

      {subTab === 'tails-fangs' && (
        <div className="space-y-5">
          <section className="space-y-3">
            <div className="ffd-card rounded-2xl p-4 text-xs">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                8 Colored-Tail Rare Monsters ({filteredTails.length})
              </h2>
              <p className="mt-1 text-[var(--ink-secondary)]">
                Trade every Colored Tail to the <strong>yellow-haired Tail Collector Gnome</strong> in Chapter 4’s Moogle Cave. Equip Thief’s <strong>Treasure Hunter</strong> (Job Level 20) and a <strong>Treasure Band</strong> (200 Fang Points) to improve rare tail drops.
              </p>
            </div>

            {filteredTails.length === 0 ? (
              <div className="ffd-card rounded-2xl p-4 text-xs text-[var(--ink-muted)]">
                No Colored-Tail monsters matched that filter. Clear the search box to view all {TAIL_MONSTER_DOSSIERS.length} tail hunts.
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {filteredTails.map((td) => (
                  <article key={td.id} id={td.id} className="ffd-card rounded-2xl p-4 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                        {td.tailName} — {td.rareEnemy}
                      </h3>
                    </div>
                    <p className="mt-1 font-mono text-[10.5px] text-[var(--accent-aether)]">
                      {td.tradeReward}
                    </p>
                    <p className="mt-2 text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Early Spot:</strong>{' '}
                      <SpoilerText text={td.earlyLocation} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="mt-1 text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Ch. 4 World of Dusk &amp; Coliseum:</strong>{' '}
                      <SpoilerText text={td.ch4Locations} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="mt-1 text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Steal:</strong> {td.steal} ·{' '}
                      <strong className="text-[var(--ink-primary)]">Drops:</strong> {td.drops}
                    </p>
                    <p className="mt-1 text-[var(--ink-primary)]">
                      <strong className="text-[var(--accent-danger)]">Watch Out:</strong>{' '}
                      <SpoilerText text={td.weaknessAndThreats} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="fang-rules" className="ffd-callout-light rounded-2xl p-4 text-xs">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Fang Point Rules &amp; Moogle Cave Collector (Brown-Haired Gnome)
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
              {FANG_POINT_RULES.map((rule, idx) => (
                <li key={idx}>
                  <SpoilerText text={rule} spoilerSafe={spoilerSafe} />
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3">
            <div className="ffd-card rounded-2xl p-4 text-xs">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                All 9 Fang Collector Trades ({filteredFangs.length})
              </h2>
            </div>
            {filteredFangs.length === 0 ? (
              <div className="ffd-card rounded-2xl p-4 text-xs text-[var(--ink-muted)]">
                No Fang trades matched that filter. Clear the search box to view all {FANG_TRADES.length} Fang Collector trades.
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {filteredFangs.map((f) => (
                  <article key={f.id} id={f.id} className="ffd-card rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        {f.itemName}
                      </h3>
                      <span className="ffd-badge-aether rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                        {f.costFp}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[var(--ink-primary)]">{f.effect}</p>
                    {f.note && (
                      <p className="mt-1.5 text-[var(--ink-secondary)]">{f.note}</p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {subTab === 'coliseum' && (
        <div id="coliseum-guide" className="scroll-mt-24 space-y-4 text-xs">
          <section className="ffd-card rounded-2xl p-4 space-y-2">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Desert Coliseum Entry &amp; 3-Round Rules
            </h2>
            <p className="text-[var(--ink-secondary)]">{COLISEUM_GUIDE.locationAndRules}</p>
            <p className="text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Rounds 1 &amp; 2 Squads:</strong>{' '}
              {COLISEUM_GUIDE.round1And2Formations}
            </p>
            <p className="text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Solo Mid-Bosses:</strong>{' '}
              {COLISEUM_GUIDE.midBosses}
            </p>
          </section>

          <section className="space-y-3">
            <div className="ffd-card rounded-2xl p-4">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                Battle 3 Bosses &amp; Prize Pools (3)
              </h2>
              <p className="mt-1 text-[var(--ink-secondary)]">
                Which boss appears in Battle 3 decides which rare prize pool can roll after your 3rd win.
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {COLISEUM_GUIDE.bossPools.map((pool) => (
                <article key={pool.id} id={pool.id} className="ffd-card rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                      {pool.bossName}
                    </h3>
                    <span className="ffd-badge-danger rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                      Battle 3
                    </span>
                  </div>
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Steal:</strong> {pool.steal}
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">Tactics:</strong> {pool.attacksAndTip}
                  </p>
                  <p className="text-[var(--ink-primary)]">
                    <strong className="text-[var(--accent-aether)]">Prize Pool:</strong> {pool.prizes}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="ffd-callout-light rounded-2xl p-4 space-y-2">
            <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Repeatable Accessories, Consumable Bundles &amp; Drop-Rate Note
            </h2>
            <p className="text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Repeatable Accessories:</strong>{' '}
              {COLISEUM_GUIDE.repeatableAccessories}
            </p>
            <p className="text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">Consumable Bundles:</strong>{' '}
              {COLISEUM_GUIDE.consumableBundles}
            </p>
            <p className="text-[var(--ink-primary)]">{COLISEUM_GUIDE.dropRateNote}</p>
          </section>
        </div>
      )}
    </div>
  );
}
