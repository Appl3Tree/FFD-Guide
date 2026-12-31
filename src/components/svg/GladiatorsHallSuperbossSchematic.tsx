export function GladiatorsHallSuperbossSchematic() {
  const doors = [
    {
      title: 'Door 1 · Adamantoise',
      hp: '270,000 HP (Lv.6)',
      drop: '1–3 Adamantite → 9 Ultimate Armors',
      tip: 'Draw Attack + Final Heaven / Doublecast Meteor',
      x: 18,
      col: 'var(--accent-aether)',
    },
    {
      title: 'Door 2 · Ω Weapon',
      hp: '360,000 HP (Lv.6)',
      drop: '9 Unique Weapons + Infinite Ribbons/Hermes',
      tip: 'Shell Ph.1 → Soul Despair 50% → Protect Ph.2',
      x: 334,
      col: 'var(--accent-danger)',
    },
    {
      title: 'Door 3 · Gigantuar',
      hp: '200,000 HP (Lv.6)',
      drop: '1–3 Moogle Coins (3–9 JP for all 8 heroes)',
      tip: '100%-hit F-Skills (Final Heaven/Phantom Rush)',
      x: 650,
      col: 'var(--accent-light)',
    },
  ];

  return (
    <div className="ffd-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-danger)]">
            Gladiators’ Hall Postgame Arena (Void Castle Lux NW Moogle Room)
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Exactly 3 Scaling Superbosses (Lv. 1 → Lv. 6 Permanent Scaling · Only Shop Selling Elixirs!)
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          No Shinryu / Gladiolus in FFD
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 156"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Gladiators' Hall 3 superboss doors showing Adamantoise for Adamantite, Omega Weapon for 9 unique vault weapons and infinite Ribbons, and Gigantuar for infinite Moogle Coins"
        >
          {doors.map((d) => (
            <g key={d.title}>
              <rect x={d.x} y="14" width="294" height="128" rx="10" className="svg-node-bg" strokeWidth="1.4" />
              <rect x={d.x + 8} y="15" width="278" height="4" rx="2" fill={d.col} />
              <text x={d.x + 12} y="40" className="svg-label" fontSize="11.8" fontWeight="700">
                {d.title}
              </text>
              <text x={d.x + 12} y="60" fill={d.col} fontSize="10.4" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                {d.hp}
              </text>
              <text x={d.x + 12} y="86" className="svg-label" fontSize="10.2">
                {d.drop}
              </text>
              <text x={d.x + 12} y="116" className="svg-sub" fontSize="9.8" fontFamily="JetBrains Mono, monospace">
                {d.tip}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
