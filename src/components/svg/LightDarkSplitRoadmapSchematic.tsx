interface LightDarkSplitRoadmapSchematicProps {
  spoilerSafe: boolean;
  onSelectStop?: (stopId: string) => void;
}

export function LightDarkSplitRoadmapSchematic({
  spoilerSafe,
  onSelectStop,
}: LightDarkSplitRoadmapSchematicProps) {
  const finaleSub = spoilerSafe ? 'Void → Dark Gate → Final Realm' : 'Void → Nil Vata → World of Nil';

  const nodes = [
    { id: 'n1', stopId: 'wt-01-prologue-lux', title: 'Prologue & Ch. 1', sub: 'Lux · Harmonia · Split', badge: '7 Shared Jobs Unlock', x: 18, y: 46, w: 180, accent: 'var(--accent-aether)' },
    { id: 'n2', stopId: 'wt-03-ch2-dragoon', title: 'Ch. 2–3 · Light Party', sub: 'Sol · Aigis · Dusk · Sarah', badge: 'Dragoon·Bard·Mem·Pal', x: 214, y: 46, w: 230, accent: 'var(--accent-light)' },
    { id: 'n3', stopId: 'wt-04-ch2-ranger', title: 'Ch. 2–3 · Dark Party', sub: 'Nacht · Alba · Glaive · Diana', badge: 'Ranger·DK·Dancer·Ninja', x: 214, y: 152, w: 230, accent: 'var(--accent-dark)' },
    { id: 'n4', stopId: 'wt-11-ch4-mysidia-lufenia', title: 'Ch. 4 · Reunion', sub: 'Seer & Magus · 8 Heroes', badge: 'World of Dusk · 10 Coins', x: 466, y: 98, w: 222, accent: 'var(--accent-aether)' },
    { id: 'n5', stopId: 'wt-13-ch4-the-void-anguish', title: 'The Void & Finale', sub: finaleSub, badge: 'ANGUISH MISSABLE!', x: 708, y: 46, w: 234, accent: 'var(--accent-danger)' },
    { id: 'n6', stopId: 'wt-16-postgame-gladiators-hall', title: 'Gladiators’ Hall', sub: 'Adamantoise · Gigantuar · Ω', badge: 'Infinite JP · Ultima Wpn', x: 708, y: 152, w: 234, accent: 'var(--accent-light)' },
  ];

  return (
    <div className="ffd-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            Verified Split-World Episode Architecture &amp; Reunion Schematic
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Parallel Light &amp; Dark Parties Merge in Chapter 4 (5 Active + 3 Reserves · 0 Reserve EXP/AP)
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          18 Jobs · 49 F-Abilities · 14 Eidolons
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 244"
          className="h-auto min-w-[680px] w-full"
          role="group"
          aria-label="Interactive Final Fantasy Dimensions split Light and Dark party progression schematic through Chapter 4 reunion, The Void, and Gladiators' Hall postgame"
        >
          <defs>
            <marker id="ffd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-light)" />
            </marker>
          </defs>

          <text x="18" y="28" className="svg-title" fontSize="11.2">
            WORLD SPLIT (PROLOGUE/CH.1) → PARALLEL LIGHT &amp; DARK ARCS (CH.2–3) → 8-HERO MERGE (CH.4) → POSTGAME
          </text>

          <path d="M 198 83 L 210 83" className="svg-light-stroke" strokeWidth="1.6" markerEnd="url(#ffd-arr)" />
          <path d="M 108 120 L 108 189 L 210 189" fill="none" className="svg-dark-stroke" strokeWidth="1.6" markerEnd="url(#ffd-arr)" />
          <path d="M 444 83 L 455 83 L 455 125 L 462 125" fill="none" className="svg-light-stroke" strokeWidth="1.6" markerEnd="url(#ffd-arr)" />
          <path d="M 444 189 L 455 189 L 455 145 L 462 145" fill="none" className="svg-dark-stroke" strokeWidth="1.6" markerEnd="url(#ffd-arr)" />
          <path d="M 688 125 L 698 125 L 698 83 L 704 83" fill="none" className="svg-light-stroke" strokeWidth="1.6" markerEnd="url(#ffd-arr)" />
          <path d="M 688 145 L 698 145 L 698 189 L 704 189" fill="none" className="svg-dark-stroke" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#ffd-arr)" />

          {nodes.map((n) => (
            <g
              key={n.id}
              onClick={() => onSelectStop?.(n.stopId)}
              onKeyDown={(e) => {
                if (onSelectStop && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectStop(n.stopId);
                }
              }}
              role={onSelectStop ? 'button' : undefined}
              tabIndex={onSelectStop ? 0 : undefined}
              aria-label={onSelectStop ? `Jump to ${n.title}` : undefined}
              className={onSelectStop ? 'svg-interactive-node cursor-pointer' : undefined}
            >
              <rect x={n.x} y={n.y} width={n.w} height="74" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={n.x + 8} y={n.y + 1} width={n.w - 16} height="4" rx="2" fill={n.accent} />
              <text x={n.x + 12} y={n.y + 26} className="svg-label" fontSize="11.4" fontWeight="700">
                {n.title}
              </text>
              <text x={n.x + 12} y={n.y + 44} className="svg-sub" fontSize="10">
                {n.sub}
              </text>
              <text x={n.x + 12} y={n.y + 62} fill={n.accent} fontSize="9.6" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {n.badge}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
