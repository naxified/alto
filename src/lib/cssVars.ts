import type { CSSProperties } from "react";

/** Inline CSS custom properties, typed so components can set --d, --bg and friends. */
export function vars(v: Record<`--${string}`, string | number>): CSSProperties {
  return v as CSSProperties;
}
