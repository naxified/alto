import { Icon } from "@/components/shared/Icon";
import { PROOF } from "@/data/home";

/** Four reasons to trust Alto along the bottom of the hero. */
export function HeroProof() {
  return (
    <ul className="yh-proof yw" aria-label="Why Alto">
      {PROOF.map((p) => (
        <li key={p.title}>
          <Icon name={p.icon} />
          <span>
            <b>{p.title}</b>
            {p.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
