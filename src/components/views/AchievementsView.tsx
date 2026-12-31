import { useEffect } from 'react';
import { MASTERY_MILESTONES, MASTERY_SUMMARY } from '../../data/achievementsData';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function AchievementsView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: AchievementsViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const doneCount = MASTERY_MILESTONES.filter((m) => checked[m.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-light)]">
          Platform Trophy Note &amp; Definitive 100% Dimensions Mastery Ledger
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          100% Completionist Milestones ({doneCount}/{MASTERY_MILESTONES.length})
        </h1>
        <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-aether)]">
          {MASTERY_SUMMARY.platformStatus}
        </p>
        <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
          {MASTERY_SUMMARY.mobileNote}
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {MASTERY_MILESTONES.map((m) => (
          <div key={m.id} id={m.id} className="ffd-card flex items-start gap-3 rounded-2xl p-4 text-xs">
            <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
              <input
                id={`chk-${m.id}`}
                type="checkbox"
                checked={checked[m.id] === true}
                onChange={() => onToggle(m.id)}
                aria-label={`Mark Mastery Milestone ${m.name} completed`}
                className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
              />
            </label>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={`chk-${m.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                  {m.name}
                </label>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                    m.tier === 'Superboss'
                      ? 'ffd-badge-danger'
                      : m.tier === 'Mastery'
                        ? 'ffd-badge-dark'
                        : 'ffd-badge-light'
                  }`}
                >
                  {m.tier}
                </span>
              </div>
              <p className="text-[var(--ink-primary)]">
                <SpoilerText text={m.requirement} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={m.tip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </div>
        ))}
      </div>

      <section id="platform-comparison" className="ffd-card overflow-x-auto rounded-2xl p-5 text-xs">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          2010 JP Feature-Phone (FF Legends) vs. 2012 Global iOS / Android Differences
        </h2>
        <table className="mt-3 w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--ink-muted)]">
              <th className="py-2 pr-3">Feature</th>
              <th className="py-2 pr-3">2010 JP Feature-Phone (FF Legends)</th>
              <th className="py-2">2012 Global iOS / Android (FF Dimensions)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {MASTERY_SUMMARY.platformComparison.map((row) => (
              <tr key={row.feature}>
                <td className="py-2 pr-3 font-semibold text-[var(--ink-primary)]">{row.feature}</td>
                <td className="py-2 pr-3 text-[var(--ink-secondary)]">
                  <SpoilerText text={row.jp2010} spoilerSafe={spoilerSafe} />
                </td>
                <td className="py-2 text-[var(--ink-primary)]">
                  <SpoilerText text={row.mobile2012} spoilerSafe={spoilerSafe} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
