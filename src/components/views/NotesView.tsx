import { useEffect, useRef, useState } from 'react';
import {
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeCompanionText,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2 } from '../../types/guide';

const ROSTER_STORAGE_KEY = 'ff-guides:party-telemetry:ff-dimensions';
const FORBIDDEN_ROSTER_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function rosterKeyForUid(uid: string | null): string {
  return uid ? `${ROSTER_STORAGE_KEY}:uid:${uid}` : `${ROSTER_STORAGE_KEY}:guest`;
}

interface PartyTelemetry {
  currentChapter: string;
  activeFive: string;
  memoriesFound: string;
  moogleCoinsUsed: string;
  farmingTarget: string;
}

const DEFAULT_TELEMETRY: PartyTelemetry = {
  currentChapter: '',
  activeFive: '',
  memoriesFound: '',
  moogleCoinsUsed: '',
  farmingTarget: '',
};

function sanitizeTelemetry(input: Partial<PartyTelemetry>): PartyTelemetry {
  return {
    currentChapter: typeof input.currentChapter === 'string' ? sanitizeCompanionText(input.currentChapter, 64, 64) : '',
    activeFive: typeof input.activeFive === 'string' ? sanitizeCompanionText(input.activeFive, 96, 96) : '',
    memoriesFound: typeof input.memoriesFound === 'string' ? sanitizeCompanionText(input.memoriesFound, 32, 32) : '',
    moogleCoinsUsed: typeof input.moogleCoinsUsed === 'string' ? sanitizeCompanionText(input.moogleCoinsUsed, 32, 32) : '',
    farmingTarget: typeof input.farmingTarget === 'string' ? sanitizeCompanionText(input.farmingTarget, 96, 96) : '',
  };
}

function formatBackupError(rawError: string): string {
  if (rawError.includes('empty')) return 'The selected backup file is empty.';
  if (rawError.includes('512 KiB')) return 'That backup file is too large to load.';
  if (rawError.includes('belongs to')) {
    return 'This backup file belongs to a different Final Fantasy guide, not Final Fantasy Dimensions.';
  }
  if (/unsupported/i.test(rawError)) {
    return 'This backup file uses an unsupported format.';
  }
  return 'Invalid backup file — please choose a backup file saved from this guide.';
}

function loadTelemetry(uid: string | null): PartyTelemetry {
  try {
    const raw = window.localStorage.getItem(rosterKeyForUid(uid));
    if (!raw) return { ...DEFAULT_TELEMETRY };
    const parsed: unknown = JSON.parse(raw, (key, value) =>
      FORBIDDEN_ROSTER_KEYS.has(key) ? undefined : value,
    );
    if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
      return { ...DEFAULT_TELEMETRY };
    }
    return sanitizeTelemetry(parsed as Partial<PartyTelemetry>);
  } catch {
    return { ...DEFAULT_TELEMETRY };
  }
}

interface NotesViewProps {
  state: GuideStateV2;
  ownerUid: string | null;
  allowedIds: Set<string>;
  onUpdateNotes: (notes: string, expectedUid?: string | null) => void;
  onReplaceState: (next: GuideStateV2, expectedUid?: string | null) => boolean;
  onResetProgress: (expectedUid?: string | null) => void;
  onOpenAuthModal: () => void;
}

export function NotesView({
  state,
  ownerUid,
  allowedIds,
  onUpdateNotes,
  onReplaceState,
  onResetProgress,
  onOpenAuthModal,
}: NotesViewProps) {
  const [telemetry, setTelemetry] = useState<PartyTelemetry>(() => loadTelemetry(ownerUid));
  const [notesDraft, setNotesDraft] = useState(state.notes);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const notesDraftRef = useRef(notesDraft);
  notesDraftRef.current = notesDraft;
  const committedNotesRef = useRef(state.notes);
  committedNotesRef.current = state.notes;
  const onUpdateNotesRef = useRef(onUpdateNotes);
  onUpdateNotesRef.current = onUpdateNotes;
  const ownerUidRef = useRef(ownerUid);
  ownerUidRef.current = ownerUid;
  const lastOwnerUidRef = useRef(ownerUid);

  useEffect(() => {
    setTelemetry(loadTelemetry(ownerUid));
    setConfirmReset(false);
    setStatusMessage(null);
    setErrorMessage(null);
  }, [ownerUid]);

  useEffect(() => {
    setNotesDraft(state.notes);
  }, [state.notes]);

  useEffect(() => {
    if (lastOwnerUidRef.current !== ownerUid) {
      lastOwnerUidRef.current = ownerUid;
      setNotesDraft(state.notes);
      return;
    }
    const timer = window.setTimeout(() => {
      if (notesDraft !== state.notes) onUpdateNotes(notesDraft, ownerUid);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [notesDraft, state.notes, ownerUid, onUpdateNotes]);

  useEffect(() => {
    const capturedOwner = ownerUid;
    return () => {
      if (
        ownerUidRef.current === capturedOwner &&
        notesDraftRef.current !== committedNotesRef.current
      ) {
        onUpdateNotesRef.current(notesDraftRef.current, capturedOwner);
      }
    };
  }, [ownerUid]);

  const updateTelemetry = (patch: Partial<PartyTelemetry>) => {
    setTelemetry((prev) => {
      const next = sanitizeTelemetry({ ...prev, ...patch });
      try {
        window.localStorage.setItem(rosterKeyForUid(ownerUid), JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const handleExport = () => {
    setErrorMessage(null);
    const json = serializeBackupJson(
      { ...state, notes: notesDraft },
      { ...telemetry },
    );
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ffd-grimoire-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusMessage('Saved your Final Fantasy Dimensions backup file.');
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setStatusMessage(null);
    setErrorMessage(null);
    if (file.size > 512 * 1024) {
      setErrorMessage('That backup file is too large to load.');
      return;
    }
    try {
      const importOwnerUid = ownerUid;
      const raw = await file.text();
      if (ownerUidRef.current !== importOwnerUid) return;
      const result = parseBackupJson(raw, allowedIds);
      if (!result.ok) {
        setErrorMessage(formatBackupError(result.error));
        return;
      }
      const applied = onReplaceState(result.state, importOwnerUid);
      if (!applied) return;
      setNotesDraft(result.state.notes);
      if (result.telemetry) {
        const nextTelemetry = sanitizeTelemetry(result.telemetry as Partial<PartyTelemetry>);
        setTelemetry(nextTelemetry);
        try {
          window.localStorage.setItem(rosterKeyForUid(importOwnerUid), JSON.stringify(nextTelemetry));
        } catch {
          // ignore quota errors
        }
      }
      setStatusMessage(
        `Loaded ${Object.keys(result.state.checked).length} saved checklist items.`,
      );
    } catch {
      setErrorMessage('Could not read the selected backup file.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="ffd-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-light)]">
          Party Journal · Party Tracker · Backup File &amp; Cloud Sync
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Party Journal &amp; Backup
        </h1>
      </div>

      <section className="ffd-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Active Party Tracker (Saved on This Device)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Current Chapter / Act</span>
            <input
              type="text"
              maxLength={64}
              value={telemetry.currentChapter}
              onChange={(e) => updateTelemetry({ currentChapter: e.target.value })}
              placeholder="e.g. Ch. 4 World of Dusk"
              className="ffd-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Active 5 Heroes</span>
            <input
              type="text"
              maxLength={96}
              value={telemetry.activeFive}
              onChange={(e) => updateTelemetry({ activeFive: e.target.value })}
              placeholder="Sol, Nacht, Sarah, Alba, Dusk"
              className="ffd-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Memories Found (46)</span>
            <input
              type="text"
              maxLength={32}
              value={telemetry.memoriesFound}
              onChange={(e) => updateTelemetry({ memoriesFound: e.target.value })}
              placeholder="e.g. 38 / 46"
              className="ffd-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Moogle Coins / JP</span>
            <input
              type="text"
              maxLength={32}
              value={telemetry.moogleCoinsUsed}
              onChange={(e) => updateTelemetry({ moogleCoinsUsed: e.target.value })}
              placeholder="e.g. 10/10 Coins (99 JP)"
              className="ffd-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Current Goal</span>
            <input
              type="text"
              maxLength={96}
              value={telemetry.farmingTarget}
              onChange={(e) => updateTelemetry({ farmingTarget: e.target.value })}
              placeholder="e.g. Ω Weapon Vault / Pink Tail"
              className="ffd-input mt-1 w-full rounded-xl px-3 py-2 text-xs"
            />
          </label>
        </div>
      </section>

      <section className="ffd-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Synced Party Journal Notes (Synced to Cloud When Signed In)
          </h2>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {notesDraft.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <textarea
          value={notesDraft}
          onChange={(e) => setNotesDraft(e.target.value.slice(0, MAX_NOTES_LENGTH))}
          onBlur={() => {
            if (notesDraft !== state.notes) onUpdateNotes(notesDraft, ownerUid);
          }}
          rows={6}
          placeholder="Plan irreversible JP allocations per hero, learned F-Abilities, remaining Ω Weapon vault picks, or Colored Tail drops…"
          aria-label="Synced Party Journal Notes"
          className="ffd-input mt-3 w-full rounded-xl p-3 text-sm"
        />
      </section>

      <section className="ffd-card rounded-2xl p-5">
        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
          Backup File, Cloud Sync &amp; Reset
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={handleExport} className="btn-primary rounded-xl px-4 py-2 text-xs font-semibold">
            Save Backup File
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Load Backup File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              void handleImportFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="btn-secondary rounded-xl px-4 py-2 text-xs font-semibold"
          >
            Cloud Sync / Account
          </button>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="ffd-btn-danger-soft rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress(ownerUid);
                  setNotesDraft('');
                  setTelemetry({ ...DEFAULT_TELEMETRY });
                  try {
                    window.localStorage.removeItem(rosterKeyForUid(ownerUid));
                  } catch {
                    // ignore
                  }
                  setConfirmReset(false);
                  setStatusMessage('Progress and party tracker reset cleanly.');
                }}
                className="ffd-btn-danger-solid rounded-xl px-4 py-2 text-xs font-bold"
              >
                Confirm Permanent Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {statusMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-aether)]" role="status">
            {statusMessage}
          </p>
        )}
        {errorMessage && (
          <p className="mt-3 text-xs font-semibold text-[var(--accent-danger)]" role="alert">
            {errorMessage}
          </p>
        )}
      </section>
    </div>
  );
}
