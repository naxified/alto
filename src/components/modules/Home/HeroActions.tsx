"use client";

import { useState } from "react";
import { Icon } from "@/components/shared/Icon";
import { vars } from "@/lib/cssVars";
import { VideoModal } from "./VideoModal";

/** Shop Now, the round arrow and the play button that opens the roastery film. */
export function HeroActions() {
  const [video, setVideo] = useState(false);
  return (
    <>
      <div className="yh-ctas rise" style={vars({ "--d": ".75s" })}>
        <a className="ybtn" href="#range">
          Shop Now
        </a>
        <a className="ycirc" href="#range" aria-label="Shop the range">
          <Icon name="out" />
        </a>
        <button className="yplay" onClick={() => setVideo(true)}>
          <span className="yplay-i">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          </span>
          Watch the Story
        </button>
      </div>
      {video && <VideoModal onClose={() => setVideo(false)} />}
    </>
  );
}
