import { useEffect, useMemo, useState } from 'react';
import {
  BESTIARY_ENTRIES,
  SUPERBOSS_SCALING_NOTES,
} from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import { GladiatorsHallSuperbossSchematic } from '../svg/GladiatorsHallSuperbossSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type BossCatFilter = 'All' | 'Story Boss' | 'Eidolon Boss' | 'Endgame Boss' | 'Postgame Superboss';

export function CodexView({
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [catFilter, setCatFilter] = useState<BossCatFilter>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    setCatFilter('All');
    setQuery('');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
          `${visibleName} ${b.location} ${b.weakness} ${b.keyAttacks} ${b.tactics}`,
          spoilerSafe,
        ).toLowerCase();
        return searchable.includes(q);
      }),
    [catFilter, q, spoilerSafe],
  );

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
          Story, Eidolon, Four Divine Generals &amp; 3 Gladiators’ Hall Lv. 1–6 Superbosses
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Boss Strategy Guides ({filteredBosses.length}) &amp; Postgame Arena
        </h1>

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
          placeholder="Filter bosses by name, chapter, weakness, or counter mechanic…"
          aria-label="Filter boss guides"
          className="ffd-input mt-3 w-full rounded-xl px-3.5 py-2 text-xs"
        />
      </div>

      <GladiatorsHallSuperbossSchematic />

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
    </div>
  );
}
