import { vars } from "@/lib/cssVars";

/**
 * Splits a line into words that rise one after another when the closest [data-in] parent scrolls into view.
 * `from` continues the count when a heading is split across an <em>, so words still play in reading order.
 */
export function Split({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(" ").filter(Boolean);
  return words.map((w, i) => (
    <span key={i}>
      <span className="mx-w">
        <span style={vars({ "--i": from + i })}>{w}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}

/** How many words Split will make from a line, to start the next part's count. */
export const wordCount = (text: string) => text.split(" ").filter(Boolean).length;
