"use client";

import { useEffect } from "react";
import { Icon } from "@/components/shared/Icon";
import { MEDIA } from "@/data/media";

/** The roastery film, played in a dialog. Escape or the scrim closes it. */
export function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="yv" role="dialog" aria-modal="true" aria-label="The Alto story">
      <div className="yv-scrim" onClick={onClose} />
      <div className="yv-box">
        <video src={MEDIA["v-roaster"]} poster={MEDIA["v-roaster-poster"]} controls playsInline autoPlay muted loop />
        <button className="round yv-x" aria-label="Close video" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
    </div>
  );
}
