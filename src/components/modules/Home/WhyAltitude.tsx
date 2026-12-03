import Link from "next/link";
import { Icon } from "@/components/shared/Icon";
import { CountUp } from "@/components/shared/CountUp";
import { Sticker } from "@/components/shared/Sticker";
import { MEDIA } from "@/data/media";
import { vars } from "@/lib/cssVars";
import { Split } from "@/components/shared/Split";

const STATS = [
  { b: "1,800 m+", t: "Every coffee grows this high or higher" },
  { b: "2×", t: "What we pay farms vs the Fairtrade minimum" },
  { b: "48 h", t: "From our roaster to your door" },
];

/** Why altitude matters, next to a farmer at harvest. */
export function WhyAltitude() {
  return (
    <section className="ya yw" aria-labelledby="ya-h">
      <figure className="ya-img">
        <div className="ya-ph mx-unveil" data-in data-vp>
          <img className="mx-par" src={MEDIA["farmer-smile"]} alt="A coffee farmer smiling during the harvest" loading="lazy" />
        </div>
        <Sticker id="s2" className="s2" text="Paid twice the Fairtrade minimum · " />
        <figcaption>Harvest season, high in the mountains</figcaption>
      </figure>
      <div className="ya-body">
        <p className="ykick rv">Why Altitude</p>
        <h2 id="ya-h" className="yd ya-h" data-in>
          <Split text="Thin Air Makes" />{" "}
          <em>
            <Split text="Better Coffee" from={3} />
          </em>
        </h2>
        <p className="ya-p rv">
          Above 1,800 meters, cold nights slow the cherry down. More weeks on the branch means more sugar in the bean and a brighter, sweeter cup. So we only
          buy this high, and we pay twice the Fairtrade minimum, every year.
        </p>
        <div className="ya-stats">
          {STATS.map((s, i) => (
            <div key={s.b} className="mx-card" data-in style={vars({ "--i": i })}>
              <b className="yd">
                <CountUp value={s.b} />
              </b>
              <span>{s.t}</span>
            </div>
          ))}
        </div>
        <Link className="ybtn ybtn-dark rv" href="/coffee/summit">
          Shop the Coffee <Icon name="arrow" small />
        </Link>
      </div>
    </section>
  );
}
