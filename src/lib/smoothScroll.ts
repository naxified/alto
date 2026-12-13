import type Lenis from "lenis";

/** The page's one Lenis instance, so code outside the hook can pause it or jump the page. Null when motion is reduced or before mount. */
let current: Lenis | null = null;

export function setSmoothScroll(lenis: Lenis | null) {
  current = lenis;
}

/** Scrolls the page to the top, through Lenis when it is running so the two never disagree about where the page is. */
export function scrollPageTop() {
  if (current) current.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo({ top: 0 });
}

/** Holds the page still behind an open panel, and lets it move again. */
export function pauseSmoothScroll(paused: boolean) {
  if (!current) return;
  if (paused) current.stop();
  else current.start();
}
