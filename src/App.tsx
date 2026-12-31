import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { HubView } from './components/views/HubView';
import { NotesView } from './components/views/NotesView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { DIMENSION_GATES, EDITION_META, NAV_TABS } from './data/guideMeta';
import { TRACKABLE_ITEMS } from './data/trackables';
import { useGuideProgress } from './hooks/useGuideProgress';
import { isFirebaseConfigured } from './lib/firebase';
import { computeProgressSnapshot, evaluateDimensionGates } from './lib/progressAndGate';
import type { ActId, NavTabId } from './types/guide';

const JobsFusionsView = lazy(() =>
  import('./components/views/JobsFusionsView').then((m) => ({ default: m.JobsFusionsView })),
);
const CollectiblesView = lazy(() =>
  import('./components/views/CollectiblesView').then((m) => ({ default: m.CollectiblesView })),
);
const CodexView = lazy(() =>
  import('./components/views/CodexView').then((m) => ({ default: m.CodexView })),
);
const AchievementsView = lazy(() =>
  import('./components/views/AchievementsView').then((m) => ({ default: m.AchievementsView })),
);

function ViewFallback() {
  return (
    <div className="ffd-card rounded-2xl p-8 text-center text-sm text-[var(--ink-secondary)]">
      Loading Light &amp; Dark Grimoire module…
    </div>
  );
}

export function App() {
  const {
    state,
    companion,
    user,
    syncStatus,
    syncError,
    conflict,
    allowedIds,
    toggleItem,
    toggleTheme,
    setEditionMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    setActiveTab,
    setActiveActFilter,
    setShowOnlyMissablesAndJobs,
  } = useGuideProgress();
  const firebaseEnabled = isFirebaseConfigured;

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [focusRequest, setFocusRequest] = useState<{ id: string; seq: number } | null>(null);
  const focusSeqRef = useRef(0);

  const { theme, editionMode, guideMode, spoilerSafe } = state.preferences;

  const progress = useMemo(
    () => computeProgressSnapshot(TRACKABLE_ITEMS, state.checked),
    [state.checked],
  );
  const gates = useMemo(
    () => evaluateDimensionGates(state.checked, DIMENSION_GATES),
    [state.checked],
  );

  useEffect(() => {
    if (conflict) {
      setPaletteOpen(false);
      setAuthModalOpen(false);
    }
  }, [conflict]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (conflict) return;
        setAuthModalOpen(false);
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const handleClearFocus = useCallback(() => {
    setFocusRequest(null);
  }, []);

  const handleNavigate = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setActiveTab(tab);
      if (targetId) {
        focusSeqRef.current += 1;
        setFocusRequest({ id: targetId, seq: focusSeqRef.current });
      } else {
        setFocusRequest(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [setActiveTab],
  );

  const handleJumpToAct = useCallback(
    (a: ActId) => {
      setActiveActFilter(a);
      setShowOnlyMissablesAndJobs(false);
      setActiveTab('walkthrough');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveActFilter, setShowOnlyMissablesAndJobs, setActiveTab],
  );

  const syncLabel = !firebaseEnabled
    ? 'Local'
    : user
      ? syncStatus === 'syncing'
        ? 'Syncing…'
        : syncStatus === 'conflict'
          ? 'Conflict'
          : syncStatus === 'error'
            ? 'Sync Error'
            : 'Synced'
      : 'Sign In';

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="ffd-skip-link sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:px-3 focus:py-1.5 focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <header className="ffd-topbar sticky top-0 z-30 border-b border-[var(--border-subtle)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              rel="noopener noreferrer"
              className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-1 font-mono text-[10px] font-semibold text-[var(--ink-secondary)] transition hover:border-[var(--accent-dark)] hover:text-[var(--ink-primary)] sm:inline-block"
            >
              ← FF Hub
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('hub')}
              className="flex min-w-0 items-center gap-2 text-left"
            >
              <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
                <rect width="64" height="64" rx="14" fill="var(--surface-card)" stroke="var(--accent-light)" strokeWidth="2.5" />
                <polygon points="32,8 16,32 32,56" fill="#fbbf24" fillOpacity="0.9" />
                <polygon points="32,8 48,32 32,56" fill="#9333ea" fillOpacity="0.9" />
                <line x1="32" y1="8" x2="32" y2="56" stroke="#ffffff" strokeWidth="1.4" />
              </svg>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-bold leading-tight text-[var(--ink-primary)] sm:text-base">
                  FF Dimensions
                </p>
                <p className="truncate font-mono text-[10px] text-[var(--accent-light)]">
                  {EDITION_META[editionMode].shortLabel} · {progress.percent}% ({progress.completed}/{progress.total})
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (conflict) return;
                setAuthModalOpen(false);
                setPaletteOpen(true);
              }}
              aria-label="Open global search (Ctrl+K)"
              className="btn-secondary flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold"
            >
              <span>Search</span>
              <kbd className="hidden rounded bg-[var(--surface-card)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)] sm:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => setSpoilerSafe(!spoilerSafe)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                spoilerSafe ? 'ffd-badge-aether' : 'ffd-badge-danger'
              }`}
              title="Toggle Spoiler-Safe Mode"
            >
              {spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Open'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="btn-secondary rounded-xl px-2.5 py-1.5 text-xs font-semibold"
            >
              {theme === 'dark' ? '☀ Light' : '☾ Dark'}
            </button>

            <button
              type="button"
              onClick={() => {
                setPaletteOpen(false);
                setAuthModalOpen(true);
              }}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                user ? 'ffd-badge-aether' : 'btn-secondary'
              }`}
            >
              {syncLabel}
            </button>
          </div>
        </div>

      </header>

      <div className="ffd-topbar border-b border-[var(--border-subtle)]">
        <nav
          aria-label="Primary guide sections"
          className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-5"
        >
          {NAV_TABS.map((tab) => {
            const active = companion.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNavigate(tab.id)}
                className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'tab-pill-active'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-3 py-6 sm:px-5">
        {companion.activeTab === 'hub' && (
          <HubView
            progress={progress}
            gates={gates}
            editionMode={editionMode}
            guideMode={guideMode}
            spoilerSafe={spoilerSafe}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetEdition={setEditionMode}
            onSetGuideMode={setGuideMode}
            onNavigate={handleNavigate}
            onJumpToAct={handleJumpToAct}
          />
        )}

        {companion.activeTab === 'walkthrough' && (
          <WalkthroughView
            checked={state.checked}
            onToggle={toggleItem}
            editionMode={editionMode}
            guideMode={guideMode}
            spoilerSafe={spoilerSafe}
            activeActFilter={companion.activeActFilter}
            showOnlyMissablesAndJobs={companion.showOnlyMissablesAndJobs}
            onSetActFilter={setActiveActFilter}
            onSetShowOnlyMissablesAndJobs={setShowOnlyMissablesAndJobs}
            onVisitStop={setLastVisitedStop}
            onSetGuideMode={setGuideMode}
            focusRequest={focusRequest}
            onClearFocus={handleClearFocus}
          />
        )}

        {companion.activeTab === 'jobs-fusions' && (
          <Suspense fallback={<ViewFallback />}>
            <JobsFusionsView
              checked={state.checked}
              onToggle={toggleItem}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'collectibles' && (
          <Suspense fallback={<ViewFallback />}>
            <CollectiblesView
              checked={state.checked}
              onToggle={toggleItem}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'codex' && (
          <Suspense fallback={<ViewFallback />}>
            <CodexView
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'achievements' && (
          <Suspense fallback={<ViewFallback />}>
            <AchievementsView
              checked={state.checked}
              onToggle={toggleItem}
              spoilerSafe={spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          </Suspense>
        )}

        {companion.activeTab === 'notes' && (
          <NotesView
            state={state}
            ownerUid={user?.uid ?? null}
            allowedIds={allowedIds}
            onUpdateNotes={setNotes}
            onReplaceState={replaceState}
            onResetProgress={resetProgress}
            onOpenAuthModal={() => {
              setPaletteOpen(false);
              setAuthModalOpen(true);
            }}
          />
        )}
      </main>

      <footer className="ffd-topbar mt-10 border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4">
          <span>Final Fantasy Dimensions 100% Grimoire — iOS, Android &amp; 2010 FF Legends</span>
          <a
            href="https://appl3tree.github.io/FF-Guides/"
            rel="noopener noreferrer"
            className="font-mono text-[var(--accent-light)] hover:underline"
          >
            Back to Final Fantasy Guides Hub ↗
          </a>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleNavigate}
        editionMode={editionMode}
        spoilerSafe={spoilerSafe}
      />

      <AuthSyncModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
      />

      {conflict && (
        <SyncConflictModal
          conflict={conflict}
          spoilerSafe={spoilerSafe}
          onResolve={resolveConflict}
        />
      )}
    </div>
  );
}
