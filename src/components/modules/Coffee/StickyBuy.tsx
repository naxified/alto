import type { Coffee } from "@/types/coffee.types";

/** A slim add bar that rises from the bottom once the main add button has scrolled out of view. */
export function StickyBuy({ coffee, on, opt, label, onAdd }: { coffee: Coffee; on: boolean; opt: string; label: string; onAdd: () => void }) {
  return (
    <div className={`sticky ${on ? "on" : ""}`} aria-hidden={!on}>
      <div className="wrap st-in">
        <div className="th">
          <img src={coffee.img.mist} alt="" />
        </div>
        <div>
          <b>{coffee.name}</b>
          <span>{opt}</span>
        </div>
        <button className="btn btn-ink" onClick={onAdd} tabIndex={on ? 0 : -1}>
          {label}
        </button>
      </div>
    </div>
  );
}
