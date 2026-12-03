export type CoffeeId = "summit" | "hambela" | "narino" | "kirinyaga" | "valley";

export interface Coffee {
  id: CoffeeId;
  name: string;
  kind: string;
  origin: string;
  country: string;
  /** Farm altitude in meters, used for the altitude chips and cards. */
  alt: number;
  altLabel: string;
  price: number;
  roast: "Light" | "Medium";
  notes: string[];
  /** Bag colour and the text colour that sits on it. */
  bg: string;
  fg: string;
  producer: string;
  region: string;
  variety: string;
  process: string;
  harvest: string;
  desc: string;
  rating: number;
  reviews: number;
  /** Bag on its own colour, bag on mist, and the cut-out bag. */
  img: { studio: string; mist: string; cut: string };
}

export interface Size {
  id: "12oz" | "2lb";
  label: string;
  /** Price multiplier against the 12 oz bag. */
  k: number;
}
