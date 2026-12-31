import { useEffect, useState } from 'react';
import {
  EIDOLONS,
  MEMORY_GROUPS,
  TAIL_TRADES,
  VAULT_AND_ULTIMATE_GEAR,
} from '../../data/collectiblesData';
import { SpoilerText } from '../ui/SpoilerText';

interface CollectiblesViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type ColTab = 'eidolons' | 'memories' | 'tails' | 'vault';

export function CollectiblesView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CollectiblesViewProps) {
  const [subTab, setSubTab] = useState<ColTab>('eidolons');

  useEffect(() => {
    if (!focusRequest) return;
    const id = focusRequest.id;
    if (MEMORY_GROUPS.some((m) => m.id === id)) setSubTab('memories');
    else if (TAIL_TRADES.some((t) => t.id === id)) setSubTab('tails');
    else if (VAULT_AND_ULTIMATE_GEAR.some((v) => v.id === id)) setSubTab('vault');
    else setSubTab('eidolons');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const eidDone = EIDOLONS.filter((e) => checked[e.id]).length;
  const tailDone = TAIL_TRADES.filter((t) => checked[t.id]).length;

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-aether)]">
          14 Eidolons · 46 Memorist Memories (+235 Stat Pts) · 8 Colored Tails · Ω Vault &amp; Adamantite
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Summons, Memories &amp; Endgame Gear Treasury
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ['eidolons', `14 Eidolons (${eidDone}/14)`],
              ['memories', '46 Memorist Memories (235 Pts)'],
              ['tails', `8 Colored Tails (${tailDone}/8)`],
              ['vault', `Ω Vault, Adamantite & Void Gear (${VAULT_AND_ULTIMATE_GEAR.length})`],
            ] as [ColTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={subTab === id}
              onClick={() => setSubTab(id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                subTab === id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'eidolons' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {EIDOLONS.map((e) => (
            <div key={e.id} id={e.id} className="ffd-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${e.id}`}
                  type="checkbox"
                  checked={checked[e.id] === true}
                  onChange={() => onToggle(e.id)}
                  aria-label={`Mark Eidolon ${e.name} acquired`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${e.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    Lv.{e.level} · {e.name}
                  </label>
                  <span className="ffd-badge-aether rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {e.ability} ({e.mp} MP)
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">{e.elementAndEffect}</p>
                <p className="font-mono text-[10.5px] text-[var(--accent-light)]">
                  <SpoilerText text={e.unlockLocation} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'memories' && (
        <div className="space-y-4">
          <div className="ffd-callout-light rounded-2xl p-4 text-xs text-[var(--ink-primary)]">
            <strong>Zero-Missable Verification:</strong> None of the 46 Memories (25 Small +3, 10
            Lovely +5, 11 Valuable +10 = <strong>235 stat pts</strong>) can be permanently missed!
            Put a <strong>Memorist</strong> in your active 5-member party to see sparkle tiles, and
            talk to <strong>Argy</strong> in the Airship cabin anytime to respec all allocated
            Memory points for free.
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {MEMORY_GROUPS.map((grp) => (
              <article key={grp.id} id={grp.id} className="ffd-card rounded-2xl p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={grp.actLabel} spoilerSafe={spoilerSafe} />
                  </h2>
                  <span className="ffd-badge-light rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {grp.countAndPoints}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-[var(--ink-secondary)]">
                  {grp.spots.map((sp, i) => (
                    <li key={i}>
                      <SpoilerText text={sp} spoilerSafe={spoilerSafe} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      )}

      {subTab === 'tails' && (
        <div className="grid gap-3 md:grid-cols-2">
          {TAIL_TRADES.map((t) => (
            <div key={t.id} id={t.id} className="ffd-card flex items-start gap-3 rounded-2xl p-4 text-xs">
              <label className="-m-1 mt-0.5 flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg">
                <input
                  id={`chk-${t.id}`}
                  type="checkbox"
                  checked={checked[t.id] === true}
                  onChange={() => onToggle(t.id)}
                  aria-label={`Mark ${t.tailName} (${t.weaponName}) traded`}
                  className="h-4 w-4 cursor-pointer accent-[var(--accent-dark)]"
                />
              </label>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label htmlFor={`chk-${t.id}`} className="cursor-pointer font-display text-sm font-bold text-[var(--ink-primary)]">
                    {t.tailName} → {t.weaponName}
                  </label>
                  <span className="ffd-badge-dark rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    {t.rareEnemy}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Hunt Locations:</strong>{' '}
                  <SpoilerText text={t.locations} spoilerSafe={spoilerSafe} />
                </p>
                <p className="font-mono text-[10.5px] text-[var(--accent-aether)]">{t.weaponStats}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'vault' && (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {VAULT_AND_ULTIMATE_GEAR.map((vg) => (
            <article key={vg.id} id={vg.id} className="ffd-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">{vg.name}</h2>
                <span
                  className={`rounded px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                    vg.source === 'Omega Vault'
                      ? 'ffd-badge-danger'
                      : vg.source === 'Adamantite Forge'
                        ? 'ffd-badge-aether'
                        : 'ffd-badge-light'
                  }`}
                >
                  {spoilerSafe && vg.source === 'Void / Nil Ultimate'
                    ? 'Void / Endgame Ultimate'
                    : vg.source}{' '}
                  · <SpoilerText text={vg.costOrLimit} spoilerSafe={spoilerSafe} />
                </span>
              </div>
              <p className="mt-1.5 text-[var(--ink-secondary)]">
                <SpoilerText text={vg.statsAndEffects} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
