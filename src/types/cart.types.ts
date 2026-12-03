import type { CoffeeId, Size } from "@/types/coffee.types";

export interface CartLine {
  /** Coffee, size, frequency, grind and plan joined, so the same choice stacks into one line. */
  key: string;
  id: CoffeeId;
  name: string;
  opt: string;
  price: number;
  qty: number;
  /** Size, grind and weeks between deliveries, kept so the API can price the line again at checkout. */
  size?: Size["id"];
  grind?: string;
  sub?: number;
}

export interface AddOptions {
  size?: Size["id"];
  grind?: string;
  qty?: number;
  /** Delivery every n weeks. Empty for a one-time bag. */
  sub?: number;
  /** Membership plan name, when the line is a membership. */
  plan?: string;
  /** Fixed price, used by membership plans. */
  price?: number;
}
