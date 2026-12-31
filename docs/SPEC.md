# Technical & Design Specification — Final Fantasy Dimensions (`FFD-Guide`)

## 1. Visual Identity — Split Light & Dark Eclipse Grimoire
- **Atmosphere:** Evokes the split crystal world of *Final Fantasy Dimensions* — contrasting **Warriors of Light (Solar Gold)** against **Warriors of Darkness (Eclipse Amethyst)** over deep twilight obsidian (Dark Mode) and Lux-Lufenia ivory parchment (Light Mode).
- **Strict WCAG AA+ Contrast (`>= 5.3:1` on all buttons, pills, badges & text):**
  - **Dark Mode:** `#0f0c1a` canvas, `#171326` cards, `#211b36` elevated, opaque `#0f0c1a` topbar, Solar Gold (`#fbbf24`), Eclipse Violet (`#c084fc`), Aether Teal (`#2dd4bf`), Crimson (`#fb7185`), primary buttons `#7e22ce → #6b21a8` with `#ffffff` (`7.35:1`–`9.2:1`).
  - **Light Mode:** `#faf7f2` canvas, `#ffffff` cards, `#f0ebe1` elevated, opaque `#faf7f2` topbar, Deep Plum (`#6b21a8`), Solar Ochre (`#92400e`), Aether Pine (`#0f766e`), Crimson (`#9f1239`), primary buttons `#6b21a8 → #581c87` with `#ffffff` (`9.2:1`+).
- **Typography:** Self-hosted `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono` — zero remote font requests.

## 2. Navigation & Core Completionist Features
- **8 Sections:**
  1. `Hub` — Overall 100% progress, Act-by-Act telemetry, Edition Lens (`2012 iOS/Android Global` vs `2010 JP Feature-Phone`), Playstyle Lens (`True 100%` vs `Story + Cutoffs`), Critical Gates (World of Anguish Genji/Masamune, Excalibur double-talk, 10 Finite Moogle Coins, Argy, Bahamut, Gladiators' Hall), and interactive `LightDarkSplitRoadmapSchematic` SVG.
  2. `Walkthrough` — 16 chronological stops across Prologue, Chapter 1, Chapter 2 (Dragoon / Ranger / Bard / Dark Knight), Chapter 3 (Memorist / Dancer / Paladin / Ninja), Chapter 4 (Mysidia / Lufenia / World of Dusk / The Void / World of Nil), and Postgame (Developers' Room & Gladiators' Hall) with inline Boss Dossiers, exact 5th Guest slot breakdown, and `Story + Cutoffs` optional pickup filtering.
  3. `18 Jobs & 49 F-Abilities` — Filterable 18-Job registry (8 Shared, 5 Light-Exclusive including Dragoon, 5 Dark-Exclusive including Ranger), JP Allocation & 6-Slot Jobless Mastery guide, `JobAndJpMatrixSchematic` SVG, and all **49 verified Fusion Abilities** (13 Shared, 18 Light, 18 Dark) with exact Job/JLV pairings.
  4. `Eidolons, Memories & Tails` — All **14 Eidolons** (confirming Argy is NOT missable), **46 Memorist Memories** grouped by Act (235 stat pts), **8 Colored Tails** + Trade Weapons, **9 Adamantite Armors**, and **9 Ω Weapon Vault Weapons + 3 Infinite Chests**.
  5. `Bosses & Gladiators’ Hall` — Major story, Eidolon, Four Generals, Divine Generals, Blades of Nil, Final Boss, and all **3 Postgame Superbosses** (`Adamantoise`, `Gigantuar`, `Ω Weapon` Lv. 1→6) with `GladiatorsHallSuperbossSchematic` SVG.
  6. `100% Mastery Milestones` — 12 definitive in-game 100% Dimensions Mastery trophies (explicitly documenting the absence of Game Center / Google Play achievements on mobile) + 2010 JP vs 2012 iOS/Android comparison.
  7. `Party Journal` — UID-scoped local party telemetry, synced notes, validated 512 KiB JSON Export/Import, and password-manager-safe Firebase Cloud Sync (`/users/{uid}/guides/ff-dimensions`).

## 3. Architecture, Security & Performance Contract
- 4 lazy-loaded data chunks (`jobs-fusions-data`, `collectibles-data`, `achievements-data`, `encyclopedia-reference`) + lazy dynamic `firebase@^13.5.1` (`0` prod vulns, `0 B` cold-load invariant).
- Default **Spoiler-Safe Mode ON** (`[[SPOILER:alias|secret]]` redacting `Elgo` / `Chaos Elgo`, `The Mask`'s identity, `Nil Vata`, `World of Nil`, and endgame twists) with zero spoiler leaks across views or CommandPalette.
- Strictly UID-scoped `loadLocalState`, 10-directive parsed CSP postbuild gate, SHA-pinned CI actions, and hardened `firestore.rules` (`checked.size() <= 200`).
