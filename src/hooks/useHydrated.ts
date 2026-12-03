"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** False during the server render and the first client paint, true once browser-only state can be read. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
