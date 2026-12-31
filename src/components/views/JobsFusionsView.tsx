import { useEffect, useMemo, useState } from 'react';
import {
  FUSION_ABILITIES,
  JOBS,
  JP_ECONOMY_NOTES,
} from '../../data/jobsFusionsData';
import { JobAndJpMatrixSchematic } from '../svg/JobAndJpMatrixSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface JobsFusionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type SubTab = 'jobs' | 'fusions';
type FactionFilter = 'All' | 'Shared' | 'Light-Exclusive' | 'Dark-Exclusive';

export function JobsFusionsView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: JobsFusionsViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('jobs');
  const [factionFilter, setFactionFilter] = useState<FactionFilter>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (FUSION_ABILITIES.some((f) => f.id === id)) setSubTab('fusions');
    else setSubTab('jobs');
    setFactionFilter('All');
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const q = query.trim().toLowerCase();

  const filteredJobs = useMemo(
    () =>
      JOBS.filter((j) => {
        if (factionFilter !== 'All' && j.faction !== factionFilter) return false;
        if (!q) return true;
        return `${j.name} ${j.jpName} ${j.keyAbilities} ${j.endgameRole}`.toLowerCase().includes(q);
      }),
    [factionFilter, q],
  );

  const filteredFusions = useMemo(
    () =>
      FUSION_ABILITIES.filter((f) => {
        if (factionFilter !== 'All' && f.faction !== factionFilter) return false;
        if (!q) return true;
        return `${f.name} ${f.pairing} ${f.minJobPath} ${f.effect}`.toLowerCase().includes(q);
      }),
    [factionFilter, q],
  );

  const jobsDone = JOBS.filter((j) => checked[j.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
          All 18 Jobs (8 Shared · 5 Light · 5 Dark) · JP Mastery · Complete 49 Fusion Abilities
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Job Registry ({jobsDone}/18) &amp; Complete 49 Fusion Abilities Codex
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={subTab === 'jobs'}
            onClick={() => setSubTab('jobs')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
              subTab === 'jobs'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
            }`}
          >
            18 Jobs ({jobsDone}/18)
          </button>
          <button
            type="button"
            aria-pressed={subTab === 'fusions'}
            onClick={() => setSubTab('fusions')}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
              subTab === 'fusions'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
            }`}
          >
            All 49 Fusion Abilities ({filteredFusions.length})
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(['All', 'Shared', 'Light-Exclusive', 'Dark-Exclusive'] as FactionFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={factionFilter === f}
              onClick={() => setFactionFilter(f)}
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                factionFilter === f
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter jobs or F-Abilities (e.g. Final Heaven, Phantom Rush, Midareyuki, Hastega, Doublehand)…"
          aria-label="Filter jobs and Fusion Abilities"
          className="ffd-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
        />
      </div>

      <JobAndJpMatrixSchematic />

      {subTab === 'jobs' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((j) => (
            <div key={j.id} id={j.id} className="ffd-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${j.id}`}
                  type="checkbox"
                  checked={checked[j.id] === true}
                  onChange={() => onToggle(j.id)}
                  aria-label={`Mark Job ${j.name} unlocked or mastered`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${j.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {j.name} <span className="font-mono text-[10px] font-normal text-[var(--ink-muted)]">({j.jpName})</span>
                  </label>
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                      j.faction === 'Light-Exclusive'
                        ? 'ffd-badge-light'
                        : j.faction === 'Dark-Exclusive'
                          ? 'ffd-badge-dark'
                          : 'ffd-badge-aether'
                    }`}
                  >
                    {j.faction}
                  </span>
                </div>
                <p className="font-mono text-[10.5px] text-[var(--accent-aether)]">
                  {j.unlockChapter} · Master: {j.apToMaster}
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Skills:</strong> {j.keyAbilities}
                </p>
                <p className="text-[11px] text-[var(--ink-primary)]">
                  <SpoilerText text={j.endgameRole} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'fusions' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredFusions.map((fa) => (
            <article
              key={fa.id}
              id={fa.id}
              className={`ffd-card rounded-2xl p-4 text-xs ${
                fa.staple ? 'border-[var(--accent-light)]' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {fa.name}{' '}
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">({fa.mp} MP)</span>
                </h2>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                    fa.faction === 'Light-Exclusive'
                      ? 'ffd-badge-light'
                      : fa.faction === 'Dark-Exclusive'
                        ? 'ffd-badge-dark'
                        : 'ffd-badge-aether'
                  }`}
                >
                  {fa.staple ? `★ ${fa.faction}` : fa.faction}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] text-[var(--accent-light)]">
                Pair: {fa.pairing}
              </p>
              <p className="font-mono text-[10px] text-[var(--ink-muted)]">Min JLV: {fa.minJobPath}</p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <SpoilerText text={fa.effect} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      )}

      <section id="jp-economy-notes" className="ffd-callout-aether rounded-2xl p-4 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Verified JP Economy, 6-Slot Jobless &amp; Passive Clarifications
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
          {JP_ECONOMY_NOTES.map((line, i) => (
            <li key={i}>
              <SpoilerText text={line} spoilerSafe={spoilerSafe} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
