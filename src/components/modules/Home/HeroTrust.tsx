import { vars } from "@/lib/cssVars";

/** Cropped customer photos (Unsplash sample people): zoom, focus x, focus y, aspect ratio. */
const FACES: [string, number, number, number, number][] = [
  ["/images/people/ppl-red-mug.jpg", 2.9, 0.5, 0.42, 0.5625],
  ["/images/people/ppl-brewbar.jpg", 4.6, 0.57, 0.505, 1.5],
  ["/images/people/ppl-terrace.jpg", 5.6, 0.66, 0.37, 0.6665],
  ["/images/people/ppl-table.jpg", 3.3, 0.465, 0.265, 1.5],
];

/** Member rating with a stack of faces, shown above the hero buttons. */
export function HeroTrust() {
  return (
    <div className="yh-trust rise" style={vars({ "--d": ".62s" })}>
      <div className="yh-rate">
        <span className="yh-avs" aria-hidden="true">
          {FACES.map(([src, z, fx, fy, ar]) => (
            <i key={src} style={{ backgroundImage: `url('${src}')`, ...vars({ "--z": z, "--fx": fx, "--fy": fy, "--ar": ar }) }} />
          ))}
          <i className="more">1.2k</i>
        </span>
        <div>
          <span className="yh-stars" role="img" aria-label="Rated 4.9 out of 5">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <p>
            <b>4.9 out of 5</b> from 1,200+ member reviews
          </p>
        </div>
      </div>
    </div>
  );
}
