import { useEffect, useMemo, useState } from 'react';
import { ACT_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type {
  ActId,
  BossBestiaryEntry,
  EditionMode,
  GuideMode,
  ZoneBestiaryEntry,
} from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeActFilter: ActId | 'all';
  showOnlyMissablesAndJobs: boolean;
  onSetActFilter: (a: ActId | 'all') => void;
  onSetShowOnlyMissablesAndJobs: (v: boolean) => void;
  onVisitStop: (stopId: string) => void;
  onSetGuideMode?: (mode: GuideMode) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const BOSS_SPOILER_ALIASES: Record<string, string> = {
  'Nil Vata': 'Dark Gate Final General',
  'Chaos Elgo': 'True Final Boss',
  Elgo: 'Final Boss Phase 1',
};

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeActFilter,
  showOnlyMissablesAndJobs,
  onSetActFilter,
  onSetShowOnlyMissablesAndJobs,
  onVisitStop,
  onSetGuideMode,
  focusRequest,
  onClearFocus,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [expandedZoneStops, setExpandedZoneStops] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BossBestiaryEntry> | null>(null);
  const [zoneBestiaryMap, setZoneBestiaryMap] = useState<Record<string, ZoneBestiaryEntry[]> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);
  const [bestiaryError, setBestiaryError] = useState(false);
  const [pinnedStopId, setPinnedStopId] = useState<string | null>(null);

  const ensureBestiaryLoaded = async () => {
    if ((bestiaryMap && zoneBestiaryMap) || loadingBestiary) return;
    setLoadingBestiary(true);
    setBestiaryError(false);
    try {
      const mod = await import('../../data/encyclopediaData');
      const map: Record<string, BossBestiaryEntry> = {};
      for (const entry of mod.BESTIARY_ENTRIES) {
        map[entry.name] = entry;
      }
      const zMap: Record<string, ZoneBestiaryEntry[]> = {};
      for (const zone of mod.ZONE_BESTIARY_ENTRIES) {
        if (!zMap[zone.stopId]) zMap[zone.stopId] = [];
        zMap[zone.stopId].push(zone);
      }
      setBestiaryMap(map);
      setZoneBestiaryMap(zMap);
    } catch {
      setBestiaryError(true);
    } finally {
      setLoadingBestiary(false);
    }
  };

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    const matchingStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === targetId || s.pickups.some((p) => p.id === targetId),
    );
    if (matchingStop) {
      setPinnedStopId(matchingStop.id);
      if (activeActFilter !== 'all' && activeActFilter !== matchingStop.actId) {
        onSetActFilter('all');
      }
      if (showOnlyMissablesAndJobs) onSetShowOnlyMissablesAndJobs(false);
    }
    const timer = window.setTimeout(() => {
      const el =
        document.getElementById(targetId) ?? document.getElementById(`wt-pk-${targetId}`);
      if (matchingStop && targetId === matchingStop.id) {
        const routeEl = document.querySelector<HTMLDetailsElement>(
          `details[data-stop-route="${matchingStop.id}"]`,
        );
        if (routeEl) routeEl.open = true;
      }
      el?.scrollIntoView({
        behavior: 'smooth',
        block: matchingStop && targetId === matchingStop.id ? 'start' : 'center',
      });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [
    focusRequest,
    activeActFilter,
    showOnlyMissablesAndJobs,
    onSetActFilter,
    onSetShowOnlyMissablesAndJobs,
    onClearFocus,
  ]);

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (pinnedStopId && stop.id === pinnedStopId) return true;
      if (activeActFilter !== 'all' && stop.actId !== activeActFilter) return false;
      if (guideMode === 'story' && !stop.storyModeEssential) return false;
      if (
        showOnlyMissablesAndJobs &&
        !stop.cutoffWarning &&
        !stop.pickups.some((p) => p.missable || p.category === 'job')
      ) {
        return false;
      }
      return true;
    });
  }, [activeActFilter, guideMode, showOnlyMissablesAndJobs, pinnedStopId]);

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-light)]">
              Side-by-Side Split-Party Walkthrough (Light, Dark &amp; 8-Hero Reunion)
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Complete Episodic Route ({visibleStops.length} Stops)
            </h1>
          </div>
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]">
            <input
              type="checkbox"
              checked={showOnlyMissablesAndJobs}
              onChange={(e) => {
                setPinnedStopId(null);
                onSetShowOnlyMissablesAndJobs(e.target.checked);
              }}
              className="h-4 w-4 accent-[var(--accent-dark)]"
            />
            Only Cutoffs &amp; Job Unlocks
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={activeActFilter === 'all'}
            onClick={() => {
              setPinnedStopId(null);
              onSetActFilter('all');
            }}
            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
              activeActFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            All
          </button>
          {ACT_META.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={activeActFilter === a.id}
              onClick={() => {
                setPinnedStopId(null);
                onSetActFilter(a.id);
              }}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                activeActFilter === a.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {a.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {visibleStops.length === 0 && (
        <div className="ffd-callout-light rounded-2xl p-6 text-center text-sm text-[var(--ink-primary)]">
          <p className="font-display text-base font-bold">
            No stops match your current Story + Cutoffs / filter.
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Postgame Gladiators’ Hall and optional farming stops appear in True 100% Grimoire mode.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {guideMode === 'story' && onSetGuideMode && (
              <button
                type="button"
                onClick={() => onSetGuideMode('completionist')}
                className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Switch to True 100% Grimoire
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setPinnedStopId(null);
                onSetActFilter('all');
                onSetShowOnlyMissablesAndJobs(false);
              }}
              className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Show All 16 Stops
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle = spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;
          const edNote =
            editionMode === 'mobile-global'
              ? stop.versionDelta?.mobileGlobal
              : stop.versionDelta?.jpFeaturePhone;
          const partyClass =
            stop.partyBadge === 'Warriors of Light'
              ? 'ffd-badge-light'
              : stop.partyBadge === 'Warriors of Darkness'
                ? 'ffd-badge-dark'
                : 'ffd-badge-aether';

          const displayPickups =
            guideMode === 'story' ? stop.pickups.filter((p) => !p.optional) : stop.pickups;
          const hiddenOptional = stop.pickups.length - displayPickups.length;

          return (
            <article
              key={stop.id}
              id={stop.id}
              className={`ffd-card scroll-mt-20 rounded-2xl p-5 transition ${
                isDone ? 'border-[var(--accent-aether)]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                  <input
                    type="checkbox"
                    id={`chk-${stop.id}`}
                    checked={isDone}
                    onChange={() => {
                      onVisitStop(stop.id);
                      onToggle(stop.id);
                    }}
                    aria-label={`Mark ${resolveSpoilerString(displayTitle, spoilerSafe)} complete`}
                    className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
                  />
                </label>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-light)]">
                      STOP {stop.order} · {stop.actLabel}
                    </span>
                    <span className={`${partyClass} rounded-md px-2 py-0.5 font-mono text-[10px] font-bold`}>
                      {stop.partyBadge}
                    </span>
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
                      5th Guest: <SpoilerText text={stop.guestSlot} spoilerSafe={spoilerSafe} />
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </h2>
                </div>
              </div>

              {stop.cutoffWarning && (
                <div className="ffd-callout-danger mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-danger)]">
                    Permanent Missable Guard:{' '}
                  </strong>
                  <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {stop.highlightCallout && (
                <div className="ffd-callout-dark mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-dark)]">
                    {stop.highlightCallout.label}:{' '}
                  </strong>
                  <SpoilerText text={stop.highlightCallout.text} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {edNote && (
                <div className="ffd-callout-aether mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-mono uppercase text-[var(--accent-aether)]">
                    {editionMode === 'mobile-global' ? '2012 iOS/Android Note: ' : '2010 JP Feature-Phone Note: '}
                  </strong>
                  <SpoilerText text={edNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => (
                  <li key={i} className="leading-relaxed">
                    <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                  </li>
                ))}
              </ol>

              {stop.routeSections && stop.routeSections.length > 0 && (
                <details
                  data-stop-route={stop.id}
                  className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5"
                >
                  <summary className="cursor-pointer select-none font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                    Step-by-Step Town, Dungeon &amp; Treasure Route ({stop.routeSections.length} Areas)
                  </summary>
                  <div className="mt-3 space-y-3 border-t border-[var(--border-subtle)] pt-3 text-xs">
                    {stop.routeSections.map((sec, sIdx) => (
                      <div key={sIdx} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3">
                        <h3 className="font-display text-xs font-bold text-[var(--ink-primary)]">
                          <SpoilerText text={sec.area} spoilerSafe={spoilerSafe} />
                        </h3>
                        <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
                          {sec.details.map((line, dIdx) => (
                            <li key={dIdx} className="leading-relaxed">
                              <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              {(displayPickups.length > 0 || hiddenOptional > 0) && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <div className={`${displayPickups.length > 0 ? 'mb-2 ' : ''}flex flex-wrap items-center justify-between gap-2`}>
                    {displayPickups.length > 0 && (
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                        Check Off Here ({displayPickups.filter((p) => checked[p.id]).length}/{displayPickups.length})
                      </p>
                    )}
                    {hiddenOptional > 0 && (
                      <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                        {hiddenOptional} optional side pickup{hiddenOptional > 1 ? 's' : ''} hidden in Story + Cutoffs
                      </span>
                    )}
                  </div>
                  {displayPickups.length > 0 && (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {displayPickups.map((pickup) => (
                      <div
                        key={pickup.id}
                        id={`wt-pk-${pickup.id}`}
                        className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-dark)]"
                      >
                        <label className="-m-1.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                          <input
                            id={`chk-${stop.id}-${pickup.id}`}
                            type="checkbox"
                            checked={checked[pickup.id] === true}
                            onChange={() => {
                              onVisitStop(stop.id);
                              onToggle(pickup.id);
                            }}
                            aria-label={`Mark ${resolveSpoilerString(pickup.name, spoilerSafe)} collected`}
                            className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
                          />
                        </label>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[var(--ink-primary)]">
                              <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                            </span>
                            {pickup.missable && (
                              <span className="ffd-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                MISSABLE
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                            <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  )}
                </div>
              )}

              {stop.boss && (
                <div className="ffd-callout-light mt-4 rounded-xl p-4">
                  <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    ⚔ Boss Guide:{' '}
                    {spoilerSafe && stop.boss.spoilerAlias ? (
                      <SpoilerText
                        text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                        spoilerSafe={spoilerSafe}
                      />
                    ) : (
                      stop.boss.name
                    )}
                    {stop.boss.hp && (
                      <>
                        {' '}
                        <span className="font-mono text-[11px] font-normal text-[var(--accent-light)]">
                          (<SpoilerText text={stop.boss.hp} spoilerSafe={spoilerSafe} />)
                        </span>
                      </>
                    )}
                  </h3>
                  <div className="mt-2 grid gap-2 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Weakness:</strong>{' '}
                      <SpoilerText text={stop.boss.weakness} spoilerSafe={spoilerSafe} />
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Threats:</strong>{' '}
                      <SpoilerText text={stop.boss.threats} spoilerSafe={spoilerSafe} />
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4">
                <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Inline Enemy &amp; Boss Reference (Open Without Leaving Your Step)
                </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      aria-expanded={Boolean(expandedZoneStops[stop.id])}
                      onClick={() => {
                        void ensureBestiaryLoaded();
                        setExpandedZoneStops((prev) => ({
                          ...prev,
                          [stop.id]: !prev[stop.id],
                        }));
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        expandedZoneStops[stop.id]
                          ? 'ffd-badge-aether'
                          : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      Area Enemies, Steals &amp; Drops {expandedZoneStops[stop.id] ? '▲' : '▼'}
                    </button>
                    {stop.inlineEnemies.map((enemyName) => {
                      const key = `${stop.id}::${enemyName}`;
                      const isOpen = Boolean(expandedEnemies[key]);
                      const btnLabel =
                        spoilerSafe && BOSS_SPOILER_ALIASES[enemyName]
                          ? BOSS_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => {
                            void ensureBestiaryLoaded();
                            setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
                          }}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            isOpen
                              ? 'ffd-badge-dark'
                              : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {btnLabel} {isOpen ? '▲' : '▼'}
                        </button>
                      );
                    })}
                  </div>

                  {expandedZoneStops[stop.id] && (
                    <div className="mt-2 space-y-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs">
                      {!zoneBestiaryMap ? (
                        bestiaryError ? (
                          <button
                            type="button"
                            onClick={() => void ensureBestiaryLoaded()}
                            className="text-left font-semibold text-[var(--accent-danger)] underline"
                          >
                            Offline — could not load area enemies. Click to retry.
                          </button>
                        ) : (
                          <p className="text-[var(--ink-muted)]">
                            {loadingBestiary ? 'Loading area enemies, steals, and drops…' : 'Loading area details…'}
                          </p>
                        )
                      ) : (zoneBestiaryMap[stop.id] ?? []).length === 0 ? (
                        <p className="text-[var(--ink-muted)]">No ordinary enemy encounters in this stop.</p>
                      ) : (
                        (zoneBestiaryMap[stop.id] ?? []).map((zone) => (
                          <div
                            key={zone.id}
                            className="space-y-1.5 border-b border-[var(--border-subtle)] pb-2.5 last:border-b-0 last:pb-0"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-bold text-[var(--ink-primary)]">
                                <SpoilerText text={zone.zoneName} spoilerSafe={spoilerSafe} />
                              </span>
                              <span className="font-mono text-[10px] text-[var(--accent-aether)]">
                                {zone.partyTag} Party
                              </span>
                            </div>
                            {zone.oneVisitWarning && (
                              <p className="font-semibold text-[var(--accent-danger)]">
                                <SpoilerText text={zone.oneVisitWarning} spoilerSafe={spoilerSafe} />
                              </p>
                            )}
                            <p className="text-[var(--ink-secondary)]">
                              <SpoilerText text={zone.highlights} spoilerSafe={spoilerSafe} />
                            </p>
                            <ul className="space-y-1.5 pl-0">
                              {zone.enemies.map((e) => (
                                <li
                                  key={`${zone.id}-${e.name}`}
                                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-2.5 py-1.5"
                                >
                                  <span className="font-semibold text-[var(--ink-primary)]">
                                    <SpoilerText text={e.name} spoilerSafe={spoilerSafe} />
                                  </span>
                                  <span className="text-[var(--ink-secondary)]">
                                    {' — '}
                                    <SpoilerText text={e.weaknessAndThreats} spoilerSafe={spoilerSafe} />
                                  </span>
                                  {(e.steal || e.drops) && (
                                    <span className="mt-0.5 block text-[11px] text-[var(--ink-secondary)]">
                                      {e.steal && (
                                        <>
                                          <strong className="text-[var(--accent-aether)]">Steal:</strong>{' '}
                                          <SpoilerText text={e.steal} spoilerSafe={spoilerSafe} />
                                        </>
                                      )}
                                      {e.steal && e.drops ? ' · ' : ''}
                                      {e.drops && (
                                        <>
                                          <strong className="text-[var(--accent-light)]">Drops:</strong>{' '}
                                          <SpoilerText text={e.drops} spoilerSafe={spoilerSafe} />
                                        </>
                                      )}
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {stop.inlineEnemies
                    .filter((enemyName) => expandedEnemies[`${stop.id}::${enemyName}`])
                    .map((enemyName) => {
                      const entry = bestiaryMap?.[enemyName];
                      const fallbackAlias =
                        spoilerSafe && BOSS_SPOILER_ALIASES[enemyName]
                          ? BOSS_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? fallbackAlias;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            bestiaryError ? (
                              <button
                                type="button"
                                onClick={() => void ensureBestiaryLoaded()}
                                className="text-left font-semibold text-[var(--accent-danger)] underline"
                              >
                                Offline — could not load boss details. Click to retry.
                              </button>
                            ) : (
                              <p className="text-[var(--ink-muted)]">
                                {loadingBestiary ? 'Loading boss details…' : `No entry for ${fallbackAlias}.`}
                              </p>
                            )
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                                  {entry.hp && (
                                    <>
                                      {' — '}
                                      <SpoilerText text={entry.hp} spoilerSafe={spoilerSafe} />
                                    </>
                                  )}
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-light)]">
                                  Weak: {entry.weakness}
                                </span>
                              </div>
                              {entry.stealOrDrop && (
                                <p className="text-[var(--ink-secondary)]">
                                  <strong className="text-[var(--accent-aether)]">Steal / Drop:</strong>{' '}
                                  <SpoilerText text={entry.stealOrDrop} spoilerSafe={spoilerSafe} />
                                </p>
                              )}
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Key Attacks:</strong>{' '}
                                <SpoilerText text={entry.keyAttacks} spoilerSafe={spoilerSafe} />
                              </p>
                              <p className="text-[var(--ink-primary)]">
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
