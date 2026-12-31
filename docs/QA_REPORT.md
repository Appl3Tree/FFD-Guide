# QA & Verification Report — `FFD-Guide`

## Automated Verification Suite (Post-Final-Edit)
- `npm run typecheck` (`tsc -b`): **PASS** (0 errors)
- `npm run lint` (`eslint .`): **PASS** (0 errors, 0 warnings)
- `npm test` (`vitest run`): **PASS** (4 test files, 7/7 tests passed: `progressAndGate`, `spoilerText`, `storage`, `syncEngine`)
- `npm run audit:all`:
  - `audit:data`: **PASS** — 16 stops, 18 Jobs, 49 F-Abilities, 14 Eidolons, 8 Colored Tails, 24 Bosses, 12 Mastery Milestones (70 canonical trackables).
  - `audit:missables`: **PASS** — World of Anguish permanent cutoff, Dragoon=Light / Ranger=Dark faction split, 204 JP 6-slot Jobless, Argy non-missable, Gladiators' Hall 3 scaling superbosses, well-formed `[[SPOILER:...]]` tokens.
  - `audit:search`: **PASS** — all 12 probes present & all 4 lazy data chunks isolated.
- `npm audit --omit=dev`: **PASS** — 0 production vulnerabilities (`firebase@^13.5.1`).
- `npm run build` + `scripts/postbuild.mjs`: **PASS** — byte-identical `dist/404.html`, exact 10-directive parsed CSP, RFC 1035/1123 `authDomain` guard, zero inline scripts/styles, zero external font/CSS/script links, `133 kB` (`40 kB` gzip) initial app bundle.

## Real Chrome Browser QA (`vite preview` @ `http://127.0.0.1:4199/FFD-Guide/`)
- **Viewports Verified:** Desktop (`1440×900`), Tablet (`768×1024`), Mobile (`390×844`) — Dark & Light themes.
- **Errors:** `0` console errors, `0` uncaught page errors, `0` failed network/asset requests.
- **Overflow:** `0` horizontal overflow on Desktop, Tablet, and Mobile.
- **Cold-Load Bundle Isolation:** `firebaseColdLoaded: false`, `lazyDataColdLoaded: false`.
- **Skip Link:** Verified `sr-only` (`1×1px` until focused).
- **Spoiler-Safe Default Mode:** `0` leaks and `0` raw `[[SPOILER:` tokens across Hub, Walkthrough, Jobs & 49 F-Abilities, Collectibles (Eidolons, Memories, Tails, Ω Vault), Bosses, Mastery Milestones, and CommandPalette (`Chaos Elgo` query = `0` hits when Spoiler-Safe ON).
- **Interactive Flows Verified:** Checkbox toggle + reload persistence (`true`), inline Boss Dossier expansion (`Ramuh` → `7,200 HP`), all 5 cross-tab & sub-tab CommandPalette jumps (`Phantom Rush`, `Pink Tail`, `Ultima Weapon`, `Gigantuar`, `2010 JP Feature-Phone` → all `true`), opaque sticky `.ffd-topbar`, and all 3 bespoke SVGs (`LightDarkSplitRoadmapSchematic`, `JobAndJpMatrixSchematic`, `GladiatorsHallSuperbossSchematic`) visually verified with zero overlaps or clipping.
