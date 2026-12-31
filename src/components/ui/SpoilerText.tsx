import { useEffect, useMemo, useState } from 'react';
import { parseSpoilerSegments } from '../../lib/spoilerText';

interface SpoilerTextProps {
  text: string;
  spoilerSafe: boolean;
  className?: string;
}

export function SpoilerText({ text, spoilerSafe, className }: SpoilerTextProps) {
  const segments = useMemo(() => parseSpoilerSegments(text), [text]);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [lastRevealedIdx, setLastRevealedIdx] = useState<number | null>(null);

  useEffect(() => {
    setRevealed({});
    setLastRevealedIdx(null);
  }, [text, spoilerSafe]);

  if (!text.includes('[[SPOILER:')) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.spoiler) return <span key={idx}>{seg.text}</span>;
        const isShown = !spoilerSafe || Boolean(revealed[idx]);
        if (isShown) {
          return (
            <span
              key={idx}
              tabIndex={spoilerSafe ? -1 : undefined}
              ref={
                lastRevealedIdx === idx
                  ? (el) => {
                      el?.focus({ preventScroll: true });
                    }
                  : undefined
              }
              className={
                spoilerSafe
                  ? 'rounded px-1 font-semibold text-[var(--accent-light)] underline decoration-dotted'
                  : undefined
              }
            >
              {seg.text}
            </span>
          );
        }
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLastRevealedIdx(idx);
              setRevealed((prev) => ({ ...prev, [idx]: true }));
            }}
            aria-label={`Reveal hidden spoiler: ${seg.alias ?? 'Spoiler'}`}
            title="Click to reveal redacted spoiler"
            className="ffd-badge-dark mx-0.5 inline-flex items-center gap-1 rounded bg-[var(--surface-card)] px-1.5 py-0.5 text-[11px] font-semibold transition hover:brightness-110"
          >
            <span>{seg.alias ?? 'Spoiler'}</span>
            <span className="font-mono text-[10px]">[reveal]</span>
          </button>
        );
      })}
    </span>
  );
}
