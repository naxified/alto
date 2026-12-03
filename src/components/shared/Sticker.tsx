import { Icon } from "@/components/shared/Icon";

/** A round sun sticker with text running around its edge. */
export function Sticker({ id, text, className = "" }: { id: string; text: string; className?: string }) {
  return (
    <span className={`ysk ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id={`skp-${id}`} d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <text>
          <textPath href={`#skp-${id}`}>{text}</textPath>
        </text>
      </svg>
      <b>
        <Icon name="out" />
      </b>
    </span>
  );
}
