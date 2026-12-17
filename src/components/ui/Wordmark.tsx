import { WORDMARK_PATH, WORDMARK_VIEWBOX } from "./wordmark-path";

type WordmarkProps = { className?: string; title?: string };

/** Milano Alfa wordmark (emblem intentionally excluded — see docs/ASSET_LICENSES.md). */
export function Wordmark({ className, title = "Milano Alfa" }: WordmarkProps) {
  return (
    <svg viewBox={WORDMARK_VIEWBOX} className={className} role="img" aria-label={title} fill="currentColor">
      <path d={WORDMARK_PATH} />
    </svg>
  );
}
