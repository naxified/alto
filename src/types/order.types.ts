import type { CoffeeId, Size } from "@/types/coffee.types";

export type OrderStatus = "pending" | "paid" | "roasting" | "shipped" | "delivered" | "cancelled";

export interface OrderLine {
  coffeeName: string;
  sizeLabel: string;
  grind: string;
  everyWeeks: number;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface TimelineStep {
  key: "placed" | "roasting" | "shipped" | "delivered";
  label: string;
  state: "done" | "current" | "upcoming";
}

export interface Order {
  /** AL-XXXXXX */
  number: string;
  email: string;
  fullName: string;
  shipTo: { address1: string; address2: string | null; city: string; state: string; postalCode: string };
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  discount: number;
  discountCode: string | null;
  total: number;
  /** YYYY-MM-DD */
  roastDate: string;
  arrives: { from: string; to: string } | null;
  timeline: TimelineStep[];
  canCancel: boolean;
  createdAt: string;
}

/** A line of the cart the API keeps, named by coffee slug and size code. */
export interface SyncLine {
  coffeeSlug: CoffeeId;
  sizeCode: Size["id"];
  quantity: number;
  grind: string;
  /** 0 for a one-time bag, otherwise weeks between deliveries. */
  everyWeeks: number;
}

export interface ServerCart {
  id: string;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
}
