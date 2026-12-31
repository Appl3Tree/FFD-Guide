export function JobAndJpMatrixSchematic() {
  return (
    <div className="ffd-card overflow-hidden rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-dark)]">
            18-Job Faction Split &amp; Job Points (69 Story + 30 from Coins → Infinite Postgame)
          </p>
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Dragoon Is Light-Exclusive · Ranger Is Dark-Exclusive · 204 JP = 6-Slot Mastered Jobless
          </h3>
        </div>
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]">
          17 JP per Job (Job Level 3→20)
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 198"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Final Fantasy Dimensions 18-job faction split showing 8 shared jobs, 5 Light-exclusive jobs including Dragoon, 5 Dark-exclusive jobs including Ranger, and the JP economy from 69 story JP to 204 mastery JP"
        >
          <rect x="16" y="14" width="296" height="106" rx="10" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="24" y="15" width="280" height="4" rx="2" fill="var(--accent-aether)" />
          <text x="28" y="38" className="svg-title" fontSize="10.8">8 SHARED JOBS (BOTH PARTIES)</text>
          <text x="28" y="60" className="svg-label" fontSize="10.5" fontWeight="700">Jobless (4→6 slots on full mastery)</text>
          <text x="28" y="80" className="svg-sub" fontSize="10.2">Warrior · Monk · Thief · Red Mage</text>
          <text x="28" y="99" className="svg-sub" fontSize="10.2">White Mage · Black Mage · Summoner</text>

          <rect x="332" y="14" width="296" height="106" rx="10" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="340" y="15" width="280" height="4" rx="2" fill="var(--accent-light)" />
          <text x="344" y="38" className="svg-title" fontSize="10.8">5 LIGHT-EXCLUSIVE JOBS</text>
          <text x="344" y="60" fill="var(--accent-light)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Dragoon (Ch.2) · Bard (Ch.2)</text>
          <text x="344" y="80" fill="var(--accent-light)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Memorist (Ch.3) · Paladin (Ch.3)</text>
          <text x="344" y="100" className="svg-sub" fontSize="10.2">Seer (Ch.4) · Doublehand &amp; Recollect</text>

          <rect x="648" y="14" width="296" height="106" rx="10" className="svg-node-bg" strokeWidth="1.4" />
          <rect x="656" y="15" width="280" height="4" rx="2" fill="var(--accent-dark)" />
          <text x="660" y="38" className="svg-title" fontSize="10.8">5 DARK-EXCLUSIVE JOBS</text>
          <text x="660" y="60" fill="var(--accent-dark)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Ranger (Ch.2) · Dark Knight (Ch.2)</text>
          <text x="660" y="80" fill="var(--accent-dark)" fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Dancer (Ch.3) · Ninja (Ch.3)</text>
          <text x="660" y="100" className="svg-sub" fontSize="10.2">Magus (Ch.4) · Dual Wield &amp; Gigaflare</text>

          <rect x="16" y="134" width="928" height="50" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-light)" strokeWidth="1.4" />
          <text x="480" y="155" textAnchor="middle" className="svg-label" fontSize="10.8" fontWeight="700">
            JP ECONOMY: 69 Story JP + 30 JP (10 Moogle Coins) = 99 Pre-Postgame JP → Gigantuar Drops Infinite Coins (204 JP = All 12 Jobs Maxed!)
          </text>
          <text x="480" y="174" textAnchor="middle" className="svg-sub" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Spent JP is irreversible · Master core endgame jobs (Monk, Memorist/Ninja, Red Mage, Seer/Magus) BEFORE leveling Gigantuar!
          </text>
        </svg>
      </div>
    </div>
  );
}
