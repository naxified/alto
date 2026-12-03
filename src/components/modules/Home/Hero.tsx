import { Torn } from "@/components/shared/Torn";
import { vars } from "@/lib/cssVars";
import { FloatingBeans } from "./FloatingBeans";
import { HeroActions } from "./HeroActions";
import { HeroFrame } from "./HeroFrame";
import { HeroProof } from "./HeroProof";
import { HeroStage } from "./HeroStage";
import { HeroTrust } from "./HeroTrust";
import { Topo } from "./Topo";

/** Dawn sky, contour lines and the headline. */
export function Hero() {
  return (
    <HeroFrame>
      <div className="yh-sky" aria-hidden="true">
        <div className="yh-dawn" />
        <Topo />
      </div>
      <FloatingBeans />
      <div className="yh-in yw">
        <div className="yh-copy">
          <h1 className="yd yh-h">
            <span className="ln">
              <span style={vars({ "--d": ".15s" })}>Rare Coffee From</span>
            </span>
            <span className="ln">
              <span style={vars({ "--d": ".28s" })}>
                <em>Above the Clouds</em>
              </span>
            </span>
          </h1>
          <p className="yh-p rise" style={vars({ "--d": ".5s" })}>
            Rare single-origin lots from farms above 1,800 meters, where cold nights build a sweeter cherry. Roasted on Tuesday, at your door by Thursday.
          </p>
          <HeroTrust />
          <HeroActions />
        </div>
        <HeroStage />
      </div>
      <HeroProof />
      <Torn edge={0} />
    </HeroFrame>
  );
}
