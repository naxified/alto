/** One pose of a story bag: centre x, centre y, height, rotation, opacity. */
export interface Pose {
  x: number;
  y: number;
  h: number;
  r: number;
  o: number;
}

/** Scroll points where the story changes chapter: hero bag, close-up, fan of four, cards. */
export const CHAPTERS = [0, 0.22, 0.42, 0.62, 0.86];

/** Story beans: x, y (share of stage), drift x, drift y, start rotation, spin, size. */
export const STORY_BEANS: [number, number, number, number, number, number, number][] = [
  [0.14, 0.42, -0.08, -0.3, 20, 260, 54],
  [0.44, 0.34, 0.1, -0.38, -40, -320, 38],
  [0.4, 0.82, 0.06, 0.1, 60, 200, 46],
  [0.12, 0.8, -0.1, 0.12, -10, -240, 34],
  [0.48, 0.58, 0.16, -0.2, 90, 300, 30],
  [0.22, 0.26, -0.04, -0.4, 0, 180, 26],
];

/** Key poses for bag i on a stage of W by H. The first bag leads; the others wait below and fan in. */
export function keyframes(i: number, W: number, H: number, m: boolean): Pose[] {
  const top = m ? 230 : 226;
  const bot = m ? H - 250 : H - 56;
  const fb = m ? H - 80 : H - 70;
  const ah = Math.max(160, bot - top);
  const cy = top + ah / 2;
  const fh = Math.max(140, fb - top);
  const fy = top + fh / 2;
  const fx = (m ? [0.16, 0.39, 0.61, 0.84] : [0.2, 0.4, 0.6, 0.8])[i] * W;
  const fr = (m ? [-8, -3, 3, 8] : [-7, -2, 3, 8])[i];
  const off = { x: fx, y: H + 260, h: (m ? 0.44 : 0.7) * fh, r: fr * 3, o: 0 };
  const fan = { x: fx, y: fy, h: (m ? 0.44 : 0.78) * fh, r: fr, o: 1 };
  if (i > 0) return [off, off, off, fan];
  const k0 = m ? { x: 0.5 * W, y: cy, h: ah * 0.96, r: -9, o: 1 } : { x: 0.3 * W, y: cy, h: ah * 0.94, r: -10, o: 1 };
  const k1 = m ? { x: 0.5 * W, y: cy, h: ah * 0.92, r: 6, o: 1 } : { x: 0.28 * W, y: cy, h: ah * 0.97, r: 6, o: 1 };
  return [k0, k1, k1, fan];
}

/** Cubic ease in and out. */
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Progress of p between a and b, clamped to 0..1. */
export const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
