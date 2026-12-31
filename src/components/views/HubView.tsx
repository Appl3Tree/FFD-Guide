import { ACT_META, EDITION_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { DimensionGateStatus, ProgressSnapshot } from '../../lib/progressAndGate';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { ActId, EditionMode, GuideMode, NavTabId } from '../../types/guide';
import { LightDarkSplitRoadmapSchematic } from '../svg/LightDarkSplitRoadmapSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: DimensionGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (mode: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToAct: (a: ActId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToAct,
}: HubViewProps) {
  const activeEdition = EDITION_META[editionMode];
  const resumeStop = WALKTHROUGH_STOPS.find(
    (s) => s.id === lastVisitedStopId && (guideMode !== 'story' || s.storyModeEssential),
  );
  const gatesDone = gates.filter((g) => g.satisfied).length;

  return (
    <div className="space-y-6">
      <section className="ffd-hero rounded-3xl p-6 shadow-xl md:p-8">
        <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="min-w-0 space-y-3 lg:col-span-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="ffd-badge-light rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                Light &amp; Dark 100% Grimoire
              </span>
              <span className="ffd-badge-dark rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {activeEdition.shortLabel} · 18 Jobs · 49 F-Abilities · 14 Eidolons
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] md:text-4xl">
              Final Fantasy Dimensions
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              Definitive 100% companion for the <strong>Warriors of Light</strong> &amp;{' '}
              <strong>Warriors of Darkness</strong>: all <strong>18 Jobs</strong> (8 Shared + 5 Light
              incl. Dragoon + 5 Dark incl. Ranger), all <strong>49 verified Fusion Abilities</strong>,{' '}
              <strong>14 Eidolons</strong>, <strong>46 Memorist Memories</strong>,{' '}
              <strong>8 Colored Tails</strong>, the <strong>World of Anguish</strong> permanent cutoff,
              and <strong>Gladiators’ Hall</strong> (Adamantoise, Gigantuar &amp; Ω Weapon Lv. 1–6).
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() =>
                  resumeStop
                    ? onNavigate('walkthrough', resumeStop.id)
                    : onNavigate('walkthrough', 'wt-01-prologue-lux')
                }
                className="btn-primary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                {resumeStop ? `Resume: ${resumeStop.actLabel}` : 'Start Prologue: Lux'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('jobs-fusions')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                18 Jobs &amp; 49 F-Abilities
              </button>
              <button
                type="button"
                onClick={() => onNavigate('collectibles')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
              >
                Eidolons, Memories &amp; Tails
              </button>
            </div>
          </div>

          <div className="ffd-card min-w-0 rounded-2xl p-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-light)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.completed}
              max={Math.max(1, progress.total)}
              aria-label={`Overall 100% completion: ${progress.percent}%`}
              className="ffd-progress mt-2.5 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} tracked milestones
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Cutoff Guards</p>
                <p className="font-mono font-bold text-[var(--accent-danger)]">
                  {progress.missablesCompleted}/{progress.missablesTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">Mastery Gates</p>
                <p className="font-mono font-bold text-[var(--accent-aether)]">
                  {gatesDone}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="ffd-card min-w-0 rounded-2xl p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
            Active Edition Lens
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            2012 Global Mobile (iOS / Android) vs. 2010 JP Feature-Phone (FF Legends)
          </h2>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {(['mobile-global', 'jp-feature-phone'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSetEdition(mode)}
                  className={`min-w-0 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'ffd-callout-dark border-[var(--accent-dark)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--accent-light)]'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--ink-primary)]">{info.label}</p>
                  <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <p>
              <strong className="text-[var(--ink-primary)]">Systems &amp; JP:</strong>{' '}
              <SpoilerText text={activeEdition.gameplayNote} spoilerSafe={spoilerSafe} />
            </p>
            <p>
              <strong className="text-[var(--ink-primary)]">Audio &amp; Achievements:</strong>{' '}
              <SpoilerText text={activeEdition.audioAndSaveNote} spoilerSafe={spoilerSafe} />
            </p>
          </div>
        </div>

        <div className="ffd-card flex min-w-0 flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-light)]">
              Playstyle &amp; Irreversible Cutoff Guards
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Guide Focus
            </h2>
            <div className="mt-3 flex gap-2">
              {(['completionist', 'story'] as GuideMode[]).map((gm) => (
                <button
                  key={gm}
                  type="button"
                  aria-pressed={guideMode === gm}
                  onClick={() => onSetGuideMode(gm)}
                  className={`flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    guideMode === gm
                      ? 'ffd-callout-light border-[var(--accent-light)] text-[var(--ink-primary)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {gm === 'completionist' ? 'True 100% Grimoire' : 'Story + Cutoffs'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Key Dimensions Gates
            </p>
            {gates.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">
                  {resolveSpoilerString(g.label, spoilerSafe)}
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    g.satisfied ? 'text-[var(--accent-aether)]' : 'text-[var(--accent-light)]'
                  }`}
                >
                  {g.satisfied ? '✓ SECURED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ffd-card rounded-2xl p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-aether)]">
              Act-by-Act Completion Telemetry
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Prologue, Chapters 1–4 &amp; Gladiators’ Hall Postgame
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any Act to jump straight into its chapters &amp; boss dossiers
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {ACT_META.map((a) => {
            const stat = progress.byAct[a.id];
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => onJumpToAct(a.id)}
                className="group min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-dark)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-dark)]">
                    {a.shortLabel}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-0.5 truncate font-display text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-light)]">
                  {a.scope}
                </p>
                {a.highlight && (
                  <p className="mt-0.5 truncate font-mono text-[9.5px] font-bold text-[var(--accent-light)]">
                    {a.highlight}
                  </p>
                )}
                <progress
                  value={stat.completed}
                  max={Math.max(1, stat.total)}
                  aria-label={`${a.label} progress: ${stat.percent}%`}
                  className="ffd-progress mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} milestones
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <LightDarkSplitRoadmapSchematic
        spoilerSafe={spoilerSafe}
        onSelectStop={(stopId) => onNavigate('walkthrough', stopId)}
      />
    </div>
  );
}
