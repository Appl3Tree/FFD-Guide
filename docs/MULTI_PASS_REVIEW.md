# Multi-Pass 6-Persona Production Review — `FFD-Guide`

Every review pass was executed independently (`FfdReviewer6P` for Passes 1, 2, 3, 5, 6 and `FfdSecurityReviewer` for Pass 4). Zero Critical findings across all 6 passes; every High, Medium, and Low finding logged below was remediated and re-verified.

## Pass 1 — Senior Full-Stack Developer (`FfdReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | JSON Backup Export/Import omitted UID-scoped `PartyTelemetry` fields from `NotesView`. | `src/lib/storage.ts`, `src/components/views/NotesView.tsx` | Added optional sanitized `telemetry` field on the backup envelope (`serializeBackupJson` / `parseBackupJson`) and restored it to `rosterKeyForUid(importOwnerUid)` on import without altering `GuideStateV2` or `firestore.rules`. |
| **Low** | `Story + Cutoffs` rendered `"Check Off Here (0/0)"` above an empty grid on stops with only optional pickups, plus unreachable `core-act-` branch. | `src/components/views/WalkthroughView.tsx` | Hid the heading/grid when `displayPickups.length === 0` (leaving only the compact hidden-count notice) and removed the unused `core-act-` branch. |

## Pass 2 — Principal UI/UX Designer (`FfdReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **High** | Light-mode `.ffd-badge-aether` (`4.47:1` on topbar) and nested dark-mode `.ffd-badge-dark` spoiler pills (`4.21:1`–`4.43:1`) fell below WCAG AA `4.5:1`. | `src/index.css`, `src/components/ui/SpoilerText.tsx` | Darkened `:root --accent-aether` to `#115e59` (`6.13:1` on topbar), lightened `.dark --accent-dark` to `#d8b4fe`, and added opaque `bg-[var(--surface-card)]` to `SpoilerText` reveal buttons (`> 6.2:1`). |

## Pass 3 — Veteran FFD 100% Completionist & Fact-Checker (`FfdReviewer6P` + Chrome QA)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | 3 of 6 `MEMORY_GROUPS` `countAndPoints` summary strings had ±1–2 arithmetic typos (`29→30`, `59→60`, `47→45` summing to `235` pts). | `src/data/collectiblesData.ts` | Corrected all three subtotals (`30 + 35 + 25 + 40 + 60 + 45 = 235 pts`). |
| **High (Chrome QA)** | Raw `[[SPOILER:...]]` tokens rendered in `boss.hp` (`WalkthroughView`, `CodexView`) and `vg.costOrLimit` / `'Void / Nil Ultimate'` (`CollectiblesView`). | `WalkthroughView.tsx`, `CodexView.tsx`, `CollectiblesView.tsx` | Wrapped all three in `<SpoilerText>` and aliased `'Void / Nil Ultimate'` to `'Void / Endgame Ultimate'` under `spoilerSafe: true`. Verified `0` leaks across all tabs/sub-tabs in real Chrome QA. |

## Pass 4 — Application Security Engineer (`FfdSecurityReviewer`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | `sanitizeGuideState` accepted objects omitting `schemaVersion` or `guideSlug`, bypassing the cloud `syncBlockedRef` incompatible-schema lock. | `src/lib/storage.ts`, `src/hooks/useGuideProgress.ts`, `tests/storage.test.ts` | Required `raw.schemaVersion === 2` unconditionally, added `{ requireGuideSlug: true }` for `fetchCloudState` reads, and added negative unit test assertions. |
| **Medium** | `parseBackupJson` allowed unwrapped flat JSON backups omitting `guideSlug`. | `src/lib/storage.ts` | Required `parsed.guideSlug === 'ff-dimensions'` unconditionally on all backup imports. |
| **Low** | `scripts/postbuild.mjs` did not independently validate `VITE_FIREBASE_AUTH_DOMAIN` against RFC 1035/1123 regex. | `scripts/postbuild.mjs` | Mirrored `VALID_AUTH_DOMAIN_RE` check inside `postbuild.mjs`. |
| **Low** | `confirmReset` and status banners persisted across `ownerUid` auth transitions in `NotesView`, and `replaceState` returned `void`. | `src/components/views/NotesView.tsx`, `src/hooks/useGuideProgress.ts` | Cleared `confirmReset`, `statusMessage`, and `errorMessage` on `ownerUid` change, and made `replaceState` return `boolean` before updating UI banners. |
| **Info** | Added `<meta name="referrer" content="strict-origin-when-cross-origin" />`. | `index.html` | Added strict referrer policy meta tag. |

## Pass 5 — Performance Engineer (`FfdReviewer6P`)
- **0 findings.** All 4 lazy data chunks (`jobs-fusions-data`, `collectibles-data`, `achievements-data`, `encyclopedia-reference`) and `firebase` verified `0 B` cold-load in `dist/` and Chrome network traces.

## Pass 6 — QA & Accessibility Engineer (`FfdReviewer6P`)
| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Medium** | `Ctrl+K` could open `CommandPalette` over `AuthSyncModal` or `SyncConflictModal`, conflicting focus traps and double-dismissing on `Escape`. | `src/App.tsx` | Guarded `Ctrl+K` against active `conflict`, ensured mutual exclusion between `CommandPalette` and `AuthSyncModal`, and auto-closed both when `conflict` triggers. |
| **Low** | Revealing `<SpoilerText>` dropped keyboard focus to `document.body`; `CommandPalette` focus restoration could cancel `scrollTo(0, 0)`. | `SpoilerText.tsx`, `CommandPalette.tsx` | Focused revealed spoiler `<span>` (`tabIndex={-1}`, `{ preventScroll: true }`) and used `{ preventScroll: true }` + `#main-content` focus after CommandPalette navigation. |

---

## Tier 2-10 Independent Review & Remediation (`FFDT210Reviewer` + `FFDT210SecReviewer`)

| Severity | Finding | Location | Remediation & Verification |
| --- | --- | --- | --- |
| **Critical** | `CodexView.tsx` and `searchIndex.ts` referenced nonexistent `TailMonsterDossier` properties (`monsterName`, `weaponReward`, `chapterRegions`, `threats`) instead of `rareEnemy`, `earlyLocation`, `ch4Locations`, `weaknessAndThreats`, `tradeReward`. | `CodexView.tsx`, `searchIndex.ts` | Updated both files to use the exact `TailMonsterDossier` schema; verified `tsc -b`, `vitest`, and live Chromium **Tails & Fangs** + `CommandPalette` deep-linking. |
| **Medium** | `CodexView.tsx` rendered `{zone.actLabel}` directly without `<SpoilerText>`, exposing raw `[[SPOILER:Final Dimension|World of Nil]]` on `zone-40`/`zone-41`. | `CodexView.tsx` | Wrapped `zone.actLabel` in `<SpoilerText>`; verified `zone40ActLabelSpoilerSafe: true` and `0` leaks in Chromium QA. |
| **Medium** | `CodexView` sub-tab switcher declared `role="tablist"`/`role="tab"` without `role="tabpanel"` or arrow-key navigation, diverging from `JobsFusionsView` & `CollectiblesView`. | `CodexView.tsx` | Aligned sub-tab switcher to `role="group"` + `aria-pressed={subTab === id}`, matching the rest of `FFD-Guide`. |
| **Medium (Unit Test)** | Stop 13 `walkthroughData.ts` had unredacted `"Followers of Nil"`, triggering a `World of Nil` token match in spoiler-safe `searchDocs`. | `src/data/walkthroughData.ts` | Wrapped as `[[SPOILER:Void Cultists|Followers of Nil]]`; `encyclopedia.test.ts` search spoiler-safety suite and live `CommandPalette` confirmed `0` hits. |
| **Low** | Missing empty-state cards on `Bosses` and `Tails & Fangs` filters; anachronistic Ch. 4 `Ribbons` note on Ch. 2 `Nereid`; minor `tail-yellow` edition & Moogle Cave collector wording alignment; `#coliseum-guide` `scrollIntoView` block alignment. | `CodexView.tsx`, `encyclopediaData.ts`, `collectiblesData.ts`, `walkthroughData.ts` | Remediated all four items and verified empty-state rendering, deep-link scrolling, and `0 copy candidates` in `audit-player-voice.mjs --check`. |
