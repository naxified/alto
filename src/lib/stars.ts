export type StarFill = "on" | "half" | "";

/** Five star fills for a rating: full from .75 up, half from .25 up. */
export function stars(rating: number): StarFill[] {
  return [1, 2, 3, 4, 5].map((i) => (rating >= i - 0.25 ? "on" : rating >= i - 0.75 ? "half" : ""));
}
